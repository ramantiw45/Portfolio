import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ramantiw45.github.io',
  base: '/Portfolio/',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
