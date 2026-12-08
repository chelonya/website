import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vue from '@astrojs/vue';

export default defineConfig({
  site: 'https://www.asvpa.org',
  // Only use base path in production - always end with /
  trailingSlash: 'ignore',
  integrations: [vue()],
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
