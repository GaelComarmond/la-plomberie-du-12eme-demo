# La plomberie du 12ème — demonstration website

A non-official Next.js concept website with a four-step quote workflow, optional photo uploads and Resend email delivery.

## Local setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

## Required environment variables

- `RESEND_API_KEY`
- `QUOTE_FROM_EMAIL`
- `QUOTE_TO_EMAIL`

The demo is blocked from search-engine indexing in `app/robots.ts` and metadata.
