import { setTimeout as sleep } from "node:timers/promises";
import { PollingQueueClient } from "@vercel/queue";
import { isTelegramContactJob, sendTelegramMessage } from "./telegram.ts";

const queue = new PollingQueueClient({ region: "iad1", deploymentId: null });
const shutdown = new AbortController();

process.once("SIGTERM", () => shutdown.abort());
process.once("SIGINT", () => shutdown.abort());

async function main() {
  const missingConfiguration = ["TELEGRAM_BOT_TOKEN", "TELEGRAM_CHAT_ID"].filter(
    (key) => !process.env[key]?.trim(),
  );
  if (missingConfiguration.length > 0) {
    console.error(
      JSON.stringify({
        event: "daemon_configuration_error",
        missingEnvironmentVariables: missingConfiguration,
      }),
    );
    process.exitCode = 1;
    return;
  }

  console.log(
    JSON.stringify({ event: "daemon_started", region: process.env.VERCEL_REGION ?? "local" }),
  );

  let idleMs = 1_000;

  while (!shutdown.signal.aborted) {
    try {
      const result = await queue.receive<unknown>(
        "telegram-contact",
        "telegram-sender",
        async (job, metadata) => {
          if (!isTelegramContactJob(job)) {
            console.error(
              JSON.stringify({
                event: "invalid_contact_job",
                messageId: metadata.messageId,
              }),
            );
            return;
          }

          await sendTelegramMessage(job);
          console.log(
            JSON.stringify({
              event: "telegram_delivery_succeeded",
              messageId: metadata.messageId,
            }),
          );
        },
        { limit: 1, visibilityTimeoutSeconds: 60 },
      );

      if (result.ok) {
        idleMs = 1_000;
        continue;
      }
    } catch (error) {
      console.error(
        JSON.stringify({
          event: "telegram_delivery_retrying",
          errorName: error instanceof Error ? error.name : "UnknownError",
        }),
      );
    }

    if (shutdown.signal.aborted) break;
    await sleep(idleMs, undefined, { signal: shutdown.signal }).catch(() => {});
    idleMs = Math.min(idleMs * 2, 30_000);
  }

  console.log(JSON.stringify({ event: "daemon_stopped" }));
}

await main();
