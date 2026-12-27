# Ratana & Rotha Wedding Invitation

A responsive Khmer and English wedding invitation website built with Next.js, React, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the invitation.

## Checks

```bash
npm test
npm run lint
npm run build
npx tsc --noEmit
npx tsc --noEmit -p worker/tsconfig.json
```

## Telegram contact daemon

Contact blessings are published to the `telegram-contact` Vercel Queue topic and delivered by the `telegram-sender` daemon in `iad1`. The daemon uses the project's `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` production environment variables. Keep both values server-side.

The daemon starts with a production deployment. Preview deployments do not start it. On a Hobby team, one 1 GiB instance uses 1 GB-hour of the 420 GB-hour monthly quota for each hour it runs, so an always-on instance can reach that quota before the month ends.

## Invitation content

- The wedding date, Google Maps link, photo source, and optional map embed query are in `src/app/wedding-data.ts`.
- The current gallery art is an illustration placeholder at `public/assets/couple-placeholder.svg`. Replace it and update the gallery captions when the couple's photographs are available.
- The schedule is intentionally hidden until ceremony events and times are confirmed.
- Set `venueMapQuery` when a confirmed venue name or map coordinates are available to enable the embedded map preview.
