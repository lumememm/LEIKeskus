# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A **pnpm-workspace monorepo** of Leikeskus websites, one Astro app per domain, all built on a shared [AstroWind](https://github.com/arthelokyo/astrowind) theme (Astro v6 + Tailwind CSS v4). Each site has slightly different content but the same look and components.

```
apps/
  leikeskus-ee/        leikeskus.ee — Estonian site (only site scaffolded so far)
packages/
  theme/               @leikeskus/theme — shared AstroWind UI + integration
```

To add a site (e.g. `leikeskus.fi`): copy `apps/leikeskus-ee`, change `package.json` name, `src/config.yaml` (site URL + `i18n.language`), and `src/navigation.ts`, then translate `src/pages` / `src/data`.

## Commands

Run from the repo root (pnpm workspace). Node ≥ 22.12 required.

```bash
pnpm install            # install all workspace deps
pnpm dev:ee             # dev server for leikeskus.ee (localhost:4321)
pnpm build:ee           # build leikeskus.ee -> apps/leikeskus-ee/dist
pnpm preview:ee         # preview the built site
pnpm deploy:ee          # build + deploy leikeskus.ee to Cloudflare Pages
pnpm -r build           # build every app
```

Per-app commands also work via filter, e.g. `pnpm --filter @leikeskus/leikeskus-ee astro check`.

## Architecture — the theme/app split (read before editing imports)

The hard part of this repo is how one AstroWind theme is shared across apps. AstroWind is a *template* (not a published package), so it was split deliberately:

- **`packages/theme/src`** holds the shared UI: `components/`, `layouts/`, `utils/`, `assets/` (incl. the brand `images/logo.svg`), `content.config.ts` (collection schemas), and `assets/styles/tailwind.css`. All its internal imports use AstroWind's original `~/...` alias.
- **`packages/theme/vendor/integration`** is AstroWind's integration. It loads each app's `src/config.yaml` and exposes it as the `astrowind:config` virtual module.
- **`apps/<site>`** holds only what differs per site: `astro.config.ts`, `src/config.yaml`, `src/navigation.ts`, `src/pages/`, `src/data/` (content), `public/`.

Each app's `astro.config.ts` wires two aliases that make this work:
- `~` → `packages/theme/src` — so every theme file's `~/...` import resolves into the theme.
- `astrowind:navigation` → the app's `src/navigation.ts` — the theme layouts (`PageLayout`, `LandingLayout`) import `astrowind:navigation` instead of a hardcoded file, so navigation is per-site. (This is the one place AstroWind's stock `~/navigation` import was changed.)

Config (`astrowind:config`) and content (`src/data/post`, resolved relative to the app root) are naturally per-site and need no aliasing. `tsconfig.json` mirrors the `~` and `astrowind:navigation` paths so the editor/`astro check` agree with the build.

`.npmrc` sets `shamefully-hoist=true` because AstroWind and several Astro integrations assume a flat, npm-style `node_modules` and import transitive deps directly. Don't remove it without re-testing the build.

## Branding

- **Brand palette is in `packages/theme/src/components/CustomStyles.astro`** as `--aw-color-*` CSS variables (light + dark). Primary/secondary/accent use the Leikeskus teal/green palette; dark mode brightens them. This is shared across all sites.
- The brand colors themselves: Green `#509B72`, Mint 3 `#6DBD9A`, Mint 3 middle `#4B9D91`, Dark copy 3 `#306C77`, Light copy 3 `#82C1C6`, Ambers `#F6CF46`/`#EBBD45`/`#E9A842`. Background white `#FFFFFF`.
- **Logo** is inlined as SVG in `packages/theme/src/components/Logo.astro`. The wordmark group uses `fill="currentColor"` (so it follows light/dark text color) while the corner squares keep their teal fills.

## Deploying (Cloudflare Pages)

Each site is its own Cloudflare Pages project, deployed via `npx wrangler` (not installed globally). `leikeskus.ee` → project **`leikeskus-ee`**, served at `https://leikeskus-ee.pages.dev`.

```bash
pnpm deploy:ee   # convenience: build + wrangler pages deploy
```

Auth is interactive (`npx wrangler login`); non-interactive runs need `CLOUDFLARE_API_TOKEN`. To serve the real domain, add `leikeskus.ee` as a custom domain on the `leikeskus-ee` Pages project (Cloudflare dashboard → the project → Custom domains) and point DNS at Cloudflare.
