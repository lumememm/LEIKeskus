# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single static web page (`index.html`) deployed to **Cloudflare Pages**. No build step, no framework, no dependencies — the HTML is served as-is. All CSS is inlined in a `<style>` block in `index.html`; assets (currently `logo.svg`) sit alongside it at the repo root and are referenced by relative path.

## Deploying

Deploys go through `wrangler` (run via `npx wrangler`; not installed globally). The Cloudflare Pages project is named **`hello-world`** and serves at `https://hello-world-a9x.pages.dev`.

```bash
# Deploy the current directory to production
npx wrangler pages deploy . --project-name hello-world --branch main --commit-dirty=true
```

Each deploy prints a unique preview URL (e.g. `https://<hash>.hello-world-a9x.pages.dev`) in addition to updating the production URL. `--commit-dirty=true` suppresses the warning wrangler emits when the working tree has uncommitted changes; prefer committing before deploying so the deploy matches a known commit.

Auth is interactive: `npx wrangler login` (opens a browser). In a non-interactive context, wrangler instead requires a `CLOUDFLARE_API_TOKEN` env var.

## Notes for editing

- The logo SVG's wordmark uses the default black fill, so it is invisible on a dark background. It's wrapped in a white `.logo` card for that reason — keep a light backing behind it if the page background stays dark.
- **Use the official brand palette for all web design** (background is white `#FFFFFF`):
  - Green `#509B72`, Mint 3 `#6DBD9A`, Mint 3 middle `#4B9D91`, Light copy 3 `#82C1C6`, Dark copy 3 `#306C77`
  - Ambers: bright `#F6CF46`, middle `#EBBD45`, base `#E9A842`

