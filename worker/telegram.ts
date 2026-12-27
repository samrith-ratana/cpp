export interface TelegramContactJob {
  submissionId: string;
  name: string;
  message: string;
  createdAt: string;
}

export function isTelegramContactJob(
  value: unknown,
): value is TelegramContactJob {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const job = value as Record<string, unknown>;
  if (
    typeof job.submissionId !== "string" ||
    job.submissionId.length === 0 ||
    job.submissionId.length > 128 ||
    typeof job.name !== "string" ||
    job.name.length === 0 ||
    job.name.length > 80 ||
    typeof job.message !== "string" ||
    job.message.trim().length === 0 ||
    job.message.length > 500 ||
    new TextEncoder().encode(job.message).length > 1_500 ||
    typeof job.createdAt !== "string" ||
    Number.isNaN(Date.parse(job.createdAt))
  ) {
    return false;
  }

  return true;
}

interface SendTelegramOptions {
  botToken?: string;
  chatId?: string;
  fetcher?: typeof fetch;
  timeoutMs?: number;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>]/g, (character) => {
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    return "&gt;";
  });
}

export async function sendTelegramMessage(
  job: TelegramContactJob,
  options: SendTelegramOptions = {},
): Promise<void> {
  const botToken = options.botToken ?? process.env.TELEGRAM_BOT_TOKEN;
  const chatId = options.chatId ?? process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) {
    throw new Error("Telegram credentials are not configured");
  }

  const message = [
    "💌 <b>NEW WEDDING BLESSING</b>",
    "",
    `👤 <b>From:</b> ${escapeHtml(job.name)}`,
    `💬 <b>Message:</b>\n${escapeHtml(job.message)}`,
  ].join("\n");

  const response = await (options.fetcher ?? globalThis.fetch)(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
      signal: AbortSignal.timeout(options.timeoutMs ?? 12_000),
    },
  );

  if (!response.ok) {
    throw new Error(`Telegram API returned HTTP ${response.status}`);
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("Telegram API returned invalid JSON");
  }

  if (
    typeof result !== "object" ||
    result === null ||
    !("ok" in result) ||
    result.ok !== true
  ) {
    throw new Error("Telegram API rejected the message");
  }
}
