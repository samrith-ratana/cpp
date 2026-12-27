import assert from "node:assert/strict";
import test from "node:test";
import { createContactPostHandler } from "../../../lib/contact-handler.ts";
import { isTelegramDeliveryConfigured } from "../../../lib/contact-queue.ts";

function request(payload, contentType = "application/json") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": contentType },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

function createHandler(publish = async () => {}) {
  return createContactPostHandler(publish);
}

test("requires both Telegram credentials before queueing", () => {
  assert.equal(isTelegramDeliveryConfigured({}), false);
  assert.equal(
    isTelegramDeliveryConfigured({ TELEGRAM_BOT_TOKEN: "token" }),
    false,
  );
  assert.equal(
    isTelegramDeliveryConfigured({ TELEGRAM_CHAT_ID: "chat" }),
    false,
  );
  assert.equal(
    isTelegramDeliveryConfigured({
      TELEGRAM_BOT_TOKEN: "token",
      TELEGRAM_CHAT_ID: "chat",
    }),
    true,
  );
  assert.equal(
    isTelegramDeliveryConfigured({
      TELEGRAM_BOT_TOKEN: " ",
      TELEGRAM_CHAT_ID: "chat",
    }),
    false,
  );
});

test("accepts the full Khmer field limits and queues a contact message", async () => {
  const jobs = [];
  const response = await createHandler(async (job) => jobs.push(job))(
    request({ name: "ក".repeat(80), message: "ខ".repeat(500) }),
  );

  assert.equal(response.status, 202);
  assert.equal(jobs.length, 1);
  assert.equal(jobs[0].name, "ក".repeat(80));
  assert.equal(jobs[0].message, "ខ".repeat(500));
  assert.match(jobs[0].submissionId, /^[0-9a-f-]{36}$/i);
});

test("rejects an 81-character name without queueing", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request({ name: "A".repeat(81), message: "Blessings" }));

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects a 501-character message without queueing", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request({ name: "Guest", message: "B".repeat(501) }));

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects a blank message without queueing", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request({ message: "   " }));

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects malformed JSON without queueing", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request("{"));

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects a non-JSON request without queueing", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request("message", "text/plain"));

  assert.equal(response.status, 415);
  assert.equal(calls, 0);
});

test("rejects an oversized body without queueing", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request("x".repeat(8_193)));

  assert.equal(response.status, 413);
  assert.equal(calls, 0);
});

test("does not queue a honeypot submission", async () => {
  let calls = 0;
  const response = await createHandler(async () => {
    calls += 1;
  })(request({ website: "filled by bot", message: "Hello" }));

  assert.equal(response.status, 200);
  assert.equal(calls, 0);
});

test("returns an unavailable response if queue publishing fails", async () => {
  const response = await createHandler(async () => {
    throw new Error("queue unavailable");
  })(request({ name: "Guest", message: "Hello" }));

  assert.equal(response.status, 503);
  assert.equal((await response.json()).success, false);
});
