# swe.notnick.io

Flashcards for **COMP6003 Software Engineering Practice**, written from the slides of the first 12 lectures (the Kubernetes lecture is left out). The design follows [notnick.io](https://notnick.io).

## Getting started

**Prerequisites:** Node.js 22.12+ and Yarn.

```bash
yarn install
yarn dev
```

Open [http://localhost:3000/flashcards](http://localhost:3000/flashcards).

## Feedback

The speech-bubble button in the nav opens a feedback form. Messages go to `/api/feedback`, which posts them to a Discord webhook. Put the webhook URL in `.env` (copy `.env.example`), and set `DISCORD_WEBHOOK_URL` on the host too:

```bash
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/…
```

The URL only lives on the server, since anyone who has it can post to the channel.

## Adding or editing cards

Cards live in `lib/flashcards/`, one file per week, and the deck order is set in `lib/flashcards/index.ts`. Card text supports `**bold**`, `` `code` ``, fenced code blocks, and `- ` / `1. ` lists.

Each card also has three `wrong` answers for multiple choice. Make each one a believable answer to that card's question (a common mix-up, a swapped pair, a near miss), and keep it about as long as `back` and the same shape, so the right answer doesn't stand out.

Progress ("Got it" / "Still learning") is stored in the browser's localStorage under the card's id (`<lecture-slug>/<index>`), so adding cards to the end of a lecture keeps everyone's progress, while reordering a lecture's cards shifts it.

## Stack

- [Next.js](https://nextjs.org/) (pages router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
