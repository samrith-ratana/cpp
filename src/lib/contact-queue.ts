import { QueueClient } from "@vercel/queue";
import type { ContactMessageJob } from "./contact-handler";

const queue = new QueueClient({ region: "iad1", deploymentId: null });

export function isTelegramDeliveryConfigured(
  environment: Record<string, string | undefined> = process.env,
) {
  return Boolean(
    environment.TELEGRAM_BOT_TOKEN?.trim() &&
      environment.TELEGRAM_CHAT_ID?.trim(),
  );
}

export async function publishContactMessage(job: ContactMessageJob) {
  if (!isTelegramDeliveryConfigured()) {
    throw new Error("Telegram delivery is not configured");
  }

  await queue.send("telegram-contact", job, {
    idempotencyKey: job.submissionId,
  });
}
