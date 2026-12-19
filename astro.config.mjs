import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://zgatri.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !/^https:\/\/zgatri\.com\/services\/(chatgpt|claude|gemini|codex)\/?$/.test(page),
      serialize: (item) => ({ ...item, lastmod: new Date().toISOString() })
    })
  ],
  build: {
    format: 'directory',
    inlineStylesheets: 'always'
  }
});
