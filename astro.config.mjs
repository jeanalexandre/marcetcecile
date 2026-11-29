import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL permet de construire le site pour un autre domaine (staging).
// Sans variable, le build cible la production.
const site = process.env.SITE_URL ?? 'https://www.marcetcecile.fr';

export default defineConfig({
  site,
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
