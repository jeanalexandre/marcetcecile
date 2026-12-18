import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL permet de construire le site pour un autre domaine (staging).
// Sans variable, le build cible la production.
const site = process.env.SITE_URL ?? 'https://www.marcetcecile.fr';

// Pages en noindex : elles n'ont rien à faire dans le sitemap.
const horsSitemap = ['/confidentialite/', '/mentions-legales/', '/presse/'];

function git(...args) {
  try {
    return execFileSync('git', ['--literal-pathspecs', ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

// <lastmod> vient de la date du dernier commit des fichiers de la page. Il faut
// l'historique complet : sans git (image Docker du staging) ou sur un clone
// superficiel, toutes les dates seraient fausses, donc on n'en met aucune.
const historiqueComplet = git('rev-parse', '--is-shallow-repository') === 'false';

/** Fichiers sources d'une page, d'après son adresse. */
function sourcesDe(chemin) {
  const nom = chemin.replace(/^\/|\/$/g, '');
  if (nom === '') return ['src/pages/index.astro'];
  if (nom === 'marques') return ['src/pages/marques/index.astro', 'src/content/marques'];
  const marque = nom.match(/^marques\/(.+)$/);
  if (marque) return [`src/content/marques/${marque[1]}.md`, 'src/pages/marques/[slug].astro'];
  return [`src/pages/${nom}.astro`, `src/pages/${nom}/index.astro`].filter((fichier) => existsSync(fichier));
}

function derniereModification(chemin) {
  if (!historiqueComplet) return undefined;
  const sources = sourcesDe(chemin);
  if (sources.length === 0) return undefined;
  return git('log', '-1', '--format=%cI', '--', ...sources) || undefined;
}

export default defineConfig({
  site,
  base: '/',
  trailingSlash: 'always',
  // Astro 7 retire par défaut les espaces entre balises, à la manière de JSX.
  // Les gabarits comptent sur l'espace conservé entre deux éléments en ligne.
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !horsSitemap.some((chemin) => new URL(page).pathname.startsWith(chemin)),
      serialize: (page) => {
        const lastmod = derniereModification(new URL(page.url).pathname);
        return lastmod ? { ...page, lastmod } : page;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Sans cible, la minification (Lightning CSS) vise les tout derniers
      // navigateurs et retire des préfixes encore utiles (-webkit-mask…).
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
