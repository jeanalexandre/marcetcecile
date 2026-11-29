import type { APIRoute } from 'astro';
import { estStaging } from '../config/site';

// En production : tout est explorable et le sitemap est déclaré.
// Sur le staging : rien n'est déclaré. L'indexation y est bloquée par la balise
// meta robots et l'en-tête X-Robots-Tag, que les robots doivent pouvoir lire.
export const GET: APIRoute = ({ site }) => {
  const lignes = ['User-agent: *', 'Allow: /'];
  if (!estStaging && site) {
    lignes.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  }
  return new Response(lignes.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
