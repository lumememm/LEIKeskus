declare module 'astrowind:config' {
  import type { SiteConfig, I18NConfig, MetaDataConfig, AppBlogConfig, UIConfig, AnalyticsConfig } from './config';

  export const SITE: SiteConfig;
  export const I18N: I18NConfig;
  export const METADATA: MetaDataConfig;
  export const APP_BLOG: AppBlogConfig;
  export const UI: UIConfig;
  export const ANALYTICS: AnalyticsConfig;
}

// Per-site navigation. Each app aliases `astrowind:navigation` to its own
// src/navigation.ts (see the app's astro.config.ts), so the shared theme
// layouts stay site-agnostic.
declare module 'astrowind:navigation' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const headerData: Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const footerData: Record<string, any>;
}
