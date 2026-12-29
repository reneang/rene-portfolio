import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keep CSS and JS in files, so the Content-Security-Policy needs no 'unsafe-inline'.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
