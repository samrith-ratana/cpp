import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { POST } from "./route.ts";

const originalFetch = globalThis.fetch;
const originalToken = process.env.TELEGRAM_BOT_TOKEN;
const originalChatId = process.env.TELEGRAM_CHAT_ID;

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalToken === undefined) delete process.env.TELEGRAM_BOT_TOKEN;
  else process.env.TELEGRAM_BOT_TOKEN = originalToken;
  if (originalChatId === undefined) delete process.env.TELEGRAM_CHAT_ID;
  else process.env.TELEGRAM_CHAT_ID = originalChatId;
});

function request(payload, contentType = "application/json") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": contentType },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

async function withTelegramFetch(handler, run) {
  process.env.TELEGRAM_BOT_TOKEN = "test-token";
  process.env.TELEGRAM_CHAT_ID = "test-chat";
  globalThis.fetch = handler;
  return run();
}

test("accepts an 80-character Khmer name allowed by the form", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request({ name: "ក".repeat(80), message: "សូមស្វាគមន៍" })),
  );

  assert.equal(response.status, 200);
  assert.equal(calls, 1);
});

test("accepts a 500-character Khmer message allowed by the form", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request({ name: "Guest", message: "ក".repeat(500) })),
  );

  assert.equal(response.status, 200);
  assert.equal(calls, 1);
});

test("rejects an 81-character name", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request({ name: "A".repeat(81), message: "Blessings" })),
  );

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects a 501-character message", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request({ name: "Guest", message: "B".repeat(501) })),
  );

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects blank messages and does not contact Telegram", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request({ message: "   " })),
  );

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects malformed JSON without contacting Telegram", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request("{", "application/json")),
  );

  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});

test("rejects a body over the byte limit without contacting Telegram", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request("x".repeat(8_193))),
  );

  assert.equal(response.status, 413);
  assert.equal(calls, 0);
});

test("returns 502 when Telegram rejects the send", async () => {
  const response = await withTelegramFetch(
    async () => Response.json({ ok: false }, { status: 200 }),
    () => POST(request({ name: "Guest", message: "Hello" })),
  );

  assert.equal(response.status, 502);
});

test("treats the honeypot as received without contacting Telegram", async () => {
  let calls = 0;
  const response = await withTelegramFetch(
    async () => {
      calls += 1;
      return Response.json({ ok: true });
    },
    () => POST(request({ website: "filled by bot", message: "Hello" })),
  );

  assert.equal(response.status, 200);
  assert.equal(calls, 0);
});
