import type { ImageMetadata } from 'astro';

// Les photos sources vivent dans src/assets/photos. Astro génère à la
// construction les variantes WebP aux bonnes tailles : ne jamais référencer
// une photo par une URL en dur.
const fichiers = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', {
  eager: true,
});

export function photo(nom: string): ImageMetadata {
  const fichier = fichiers[`../assets/photos/${nom}.jpg`];
  if (!fichier) {
    throw new Error(`Photo introuvable : src/assets/photos/${nom}.jpg`);
  }
  return fichier.default;
}
