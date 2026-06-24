import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig } from 'astro/config';

import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import type { AstroIntegration } from 'astro';

// Shared theme: integration + markdown plugins live in @leikeskus/theme
import astrowind from '@leikeskus/theme/integration';
import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from '@leikeskus/theme/utils/frontmatter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The shared theme source — `~` resolves here so every AstroWind component,
// layout and util keeps its original `~/...` imports.
const THEME_SRC = path.resolve(__dirname, '../../packages/theme/src');

const hasExternalScripts = false;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  output: 'static',

  integrations: [
    sitemap(),
    mdx(),
    icon({
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      CSS: true,
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  image: {
    domains: ['cdn.pixabay.com'],
  },

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [responsiveTablesRehypePlugin],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        // Shared theme namespace (components, layouts, utils, assets).
        '~': THEME_SRC,
        // Per-site navigation — each app supplies its own menu/footer.
        'astrowind:navigation': path.resolve(__dirname, './src/navigation.ts'),
      },
    },
    // Fontsource ships a CSS side-effect import (used in CustomStyles.astro).
    // Without this, dev SSR externalizes it and Node throws "Unknown file
    // extension .css". Bundling it through Vite fixes the dev server.
    ssr: {
      noExternal: [/@fontsource-variable\//],
    },
  },
});
