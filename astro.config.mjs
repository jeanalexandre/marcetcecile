import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL permet de construire le site pour un autre domaine (staging).
// Sans variable, le build cible la production.
const site = process.env.SITE_URL ?? 'https://www.marcetcecile.fr';

// Pages en noindex : elles n'ont rien à faire dans le sitemap.
const horsSitemap = ['/confidentialite/', '/mentions-legales/', '/presse/'];

export default defineConfig({
  site,
  base: '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !horsSitemap.some((chemin) => new URL(page).pathname.startsWith(chemin)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
