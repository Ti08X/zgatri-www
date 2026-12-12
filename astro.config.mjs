import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zgatri.com',
  output: 'static',
  build: {
    format: 'directory'
  }
});
