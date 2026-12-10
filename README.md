# Umera Shaikh — portfolio

A small, static multi-page portfolio. No frameworks, packages or build dependencies.

## Routes

`/`, `/projects`, `/experience`, `/skills`, `/education`, `/contact`.

Each path has its own HTML document in `dist/`. Cloudflare Workers serves extensionless paths and uses a custom 404 for unknown URLs. Shared CSS is in `dist/styles.css`; contact submission is handled by `dist/contact.js`.

## Cloudflare deployment

The ready-to-serve site is checked into `dist/`. The existing Cloudflare build command (`mkdir -p dist && cp index.html dist/`) remains compatible: the root index is an identical copy of the homepage. When editing the homepage, keep both copies in sync. No change to the existing deploy command (`npx wrangler deploy --assets ./dist --name portfolio`) is necessary. The Wrangler config explicitly sets clean URLs.

For local testing use `npx wrangler dev` (requires Node and Wrangler).

Contact uses the existing Web3Forms public form access key; verify delivery with a real test from the deployed contact page.
