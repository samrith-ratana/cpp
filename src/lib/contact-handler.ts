import { metric } from "@vercel/functions";

const maxBodyBytes = 8_192;
const maxNameLength = 80;
const maxNameBytes = 240;
const maxMessageLength = 500;
const maxMessageBytes = 1_500;

type Outcome = "success" | "invalid" | "honeypot" | "queue_error";

export interface ContactMessageJob {
  submissionId: string;
  name: string;
  message: string;
  createdAt: string;
}

export type PublishContactMessage = (job: ContactMessageJob) => Promise<void>;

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

export function createContactPostHandler(publish: PublishContactMessage) {
  return async function POST(request: Request) {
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

    const job: ContactMessageJob = {
      submissionId: crypto.randomUUID(),
      name: name || "Anonymous guest",
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      await publish(job);
    } catch (error) {
      console.error("Contact message could not be queued.", {
        errorName: error instanceof Error ? error.name : "UnknownError",
      });
      return respond(
        503,
        false,
        "Contact service is temporarily unavailable",
        "queue_error",
      );
    }

    return respond(202, true, "Message received and queued", "success");
  };
}
