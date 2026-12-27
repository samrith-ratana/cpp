import assert from "node:assert/strict";
import test from "node:test";
import {
  isTelegramContactJob,
  sendTelegramMessage,
} from "./telegram.ts";

const job = {
  submissionId: "submission-1",
  name: "Guest <Sam> & Family",
  message: "Congratulations & best wishes <3",
  createdAt: "2026-12-27T00:00:00.000Z",
};

test("validates and sends a Telegram contact job with escaped HTML", async () => {
  let sentUrl = "";
  let sentBody = "";

  await sendTelegramMessage(job, {
    botToken: "test-token",
    chatId: "test-chat",
    fetcher: async (url, init) => {
      sentUrl = String(url);
      sentBody = String(init?.body);
      return Response.json({ ok: true, result: { message_id: 1 } });
    },
  });

  assert.equal(isTelegramContactJob(job), true);
  assert.match(sentUrl, /\/sendMessage$/);
  assert.match(sentBody, /Guest &lt;Sam&gt; &amp; Family/);
  assert.match(sentBody, /Congratulations &amp; best wishes &lt;3/);
});

test("rejects malformed Telegram jobs", () => {
  assert.equal(isTelegramContactJob({ ...job, message: "  " }), false);
  assert.equal(isTelegramContactJob({ ...job, message: "x".repeat(501) }), false);
});

test("throws on Telegram API rejection so the queue retries the job", async () => {
  await assert.rejects(
    sendTelegramMessage(job, {
      botToken: "test-token",
      chatId: "test-chat",
      fetcher: async () => Response.json({ ok: false }, { status: 200 }),
    }),
    /Telegram API rejected the message/,
  );
});

test("throws on an HTTP error so the queue retries the job", async () => {
  await assert.rejects(
    sendTelegramMessage(job, {
      botToken: "test-token",
      chatId: "test-chat",
      fetcher: async () => Response.json({ ok: false }, { status: 429 }),
    }),
    /HTTP 429/,
  );
});

test("does not make a request without Telegram credentials", async () => {
  let called = false;

  await assert.rejects(
    sendTelegramMessage(job, {
      botToken: "",
      chatId: "test-chat",
      fetcher: async () => {
        called = true;
        return Response.json({ ok: true });
      },
    }),
    /credentials are not configured/,
  );

  assert.equal(called, false);
});
