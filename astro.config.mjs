// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://foglio-pratico.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    // Il plugin Tailwind dichiara i tipi di Vite nella propria copia: il cast evita il conflitto fra le due versioni.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
