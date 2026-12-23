// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare(),
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
  },
  env: {
    schema: {
      // Public Turnstile site key — safe client-side. The secret key stays
      // on the Cloudflare Workers env binding (cloudflare:workers), not
      // here, since astro:env's "secret" context doesn't resolve through
      // the same per-request binding mechanism we rely on for D1/Turnstile.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public' }),
    },
  },
});
