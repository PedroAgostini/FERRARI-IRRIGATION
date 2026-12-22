import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/* Pages build as name.html and .htaccess serves them at /name, so no URL ever shows .html or a trailing slash. */
const hidden = ['/water-arc', '/redirect', '/404'];

export default defineConfig({
  site: 'https://ferrari.escolats.com.br',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !hidden.some((path) => new URL(page).pathname.startsWith(path)) })],
  vite: { plugins: [tailwindcss()] },
});
