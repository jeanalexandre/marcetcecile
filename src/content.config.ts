import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Une fiche par marque, dans src/content/marques/<slug>.md.
// Le nom du fichier donne l'adresse de la page : /marques/<slug>/.
const marques = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/marques' }),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      ordre: z.number(),
      accroche: z.string(),
      logo: image(),
      photos: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      /** Vrai tant que le texte de la fiche est un texte d'exemple. */
      provisoire: z.boolean().default(false),
    }),
});

export const collections = { marques };
