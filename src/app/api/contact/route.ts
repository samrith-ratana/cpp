import { metric } from "@vercel/functions";

const maxBodyBytes = 8_192;
const maxNameLength = 80;
const maxNameBytes = 240;
const maxMessageLength = 500;
const maxMessageBytes = 1_500;

type Outcome = "success" | "invalid" | "honeypot" | "configuration_error" | "telegram_error";

function escapeHtml(value: string) {
  return value.replace(/[&<>]/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    return "&gt;";
  });
}

function field(data: Record<string, unknown>, key: string) {
  return typeof data[key] === "string" ? data[key].trim() : "";
}

async function readLimitedBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let byteCount = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    byteCount += value.byteLength;
    if (byteCount > maxBodyBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(byteCount);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: Request) {
  const startedAt = performance.now();
  const respond = (
    status: number,
    success: boolean,
    message: string,
    outcome: Outcome,
  ) => {
    metric("contact.submissions", 1, { outcome });
    metric("contact.request_duration_ms", performance.now() - startedAt, {
      outcome,
    });
    return Response.json({ success, message }, { status });
  };

  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  ) {
    return respond(415, false, "JSON required", "invalid");
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxBodyBytes) {
    return respond(413, false, "Request too large", "invalid");
  }

  let body: string | null;
  try {
    body = await readLimitedBody(request);
  } catch {
    return respond(400, false, "Invalid JSON", "invalid");
  }
  if (body === null) {
    return respond(413, false, "Request too large", "invalid");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return respond(400, false, "Invalid JSON", "invalid");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return respond(400, false, "Invalid JSON", "invalid");
  }

  const data = parsed as Record<string, unknown>;
  const name = field(data, "name");
  const message = field(data, "message");
  const website = field(data, "website");

  if (website !== "") {
    return respond(200, true, "Received", "honeypot");
  }

  const byteLength = (value: string) => new TextEncoder().encode(value).length;
  if (
    name.length > maxNameLength ||
    byteLength(name) > maxNameBytes ||
    message.length === 0 ||
    message.length > maxMessageLength ||
    byteLength(message) > maxMessageBytes
  ) {
    return respond(400, false, "Invalid fields", "invalid");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("Telegram contact notifications are not configured.");
    return respond(
      503,
      false,
      "Contact service is not configured",
      "configuration_error",
    );
  }

  const telegramMessage = [
    "💌 <b>NEW WEDDING BLESSING</b>",
    "",
    `👤 <b>From:</b> ${escapeHtml(name || "Anonymous guest")}`,
    `💬 <b>Message:</b>\n${escapeHtml(message)}`,
  ].join("\n");

  const telegramStartedAt = performance.now();
  let telegramSucceeded = false;
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage,
          parse_mode: "HTML",
        }),
        signal: AbortSignal.timeout(12_000),
        cache: "no-store",
      },
    );

    if (response.status === 200) {
      const result: unknown = await response.json();
      telegramSucceeded =
        typeof result === "object" &&
        result !== null &&
        "ok" in result &&
        result.ok === true;
    }
  } catch {
    console.error("Telegram contact notification request failed.");
  }
  metric("contact.telegram_duration_ms", performance.now() - telegramStartedAt, {
    outcome: telegramSucceeded ? "success" : "error",
  });

  if (!telegramSucceeded) {
    return respond(
      502,
      false,
      "Failed to send Telegram message",
      "telegram_error",
    );
  }

  return respond(200, true, "Request sent successfully", "success");
}
