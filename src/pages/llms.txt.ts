import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { navigation, site } from '../config/site';

// llms.txt : présentation du site en Markdown, à l'intention des assistants IA
// (https://llmstxt.org). Tout vient de la configuration et des fiches marques.
export const GET: APIRoute = async ({ site: origine }) => {
  const url = (chemin: string) => new URL(chemin, origine).href;
  const marques = (await getCollection('marques')).sort((a, b) => a.data.ordre - b.data.ordre);
  const { adresse, horaires } = site;

  const lignes = [
    `# ${site.nom}, ${site.metier.toLowerCase()} à ${site.ville}`,
    '',
    `> ${site.description}`,
    '',
    `- Adresse : ${adresse.rue}, ${adresse.codePostal} ${adresse.ville}, France`,
    `- Téléphone : ${site.telephone.affichage}`,
    `- E-mail : ${site.email}`,
    `- Horaires : ${horaires.jours.toLowerCase()}, ${horaires.plages.join(' et ')}. ${horaires.fermeture}`,
    '',
    '## Pages',
    '',
    `- [Accueil](${url('/')})`,
    ...navigation.map((page) => `- [${page.libelle}](${url(page.href)})`),
    `- [Prendre rendez-vous](${url('/rendezvous/')})`,
    '',
    '## Marques',
    '',
    ...marques.map(
      (marque) => `- [${marque.data.nom}](${url(`/marques/${marque.id}/`)}) : ${marque.data.origine}. ${marque.data.accroche}`,
    ),
    '',
    '## Ailleurs',
    '',
    `- [Itinéraire sur Google Maps](${site.liens.googleMaps})`,
    `- [Instagram](${site.liens.instagram})`,
    `- [Facebook](${site.liens.facebook})`,
  ];

  return new Response(lignes.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
