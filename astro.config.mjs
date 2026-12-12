import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.zgatri.com',
  output: 'static',
  build: {
    format: 'directory'
  }
});
