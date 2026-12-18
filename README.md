# marcetcecile.fr

Site vitrine de Marc & Cécile, opticien artisan lunetier à Cambrai.
Site statique construit avec [Astro](https://astro.build).

## Commandes

| Commande                | Effet                                                          |
| ----------------------- | -------------------------------------------------------------- |
| `npm install`           | Installe les dépendances                                       |
| `npm run dev`           | Serveur local sur `http://localhost:4321`                      |
| `npm run dev:staging`   | Idem, avec le bandeau de démonstration                         |
| `npm run build`         | Build de production dans `dist/`                               |
| `npm run build:staging` | Build de démonstration (contenu provisoire accepté, non indexé) |
| `npm run preview`       | Sert le contenu de `dist/`                                     |

## Organisation

```
src/
  config/site.ts      Adresse, horaires, téléphone, liens, navigation : source unique
  config/etapes.ts    Les cinq étapes du sur-mesure
  config/saisons.ts   Calendrier des thèmes saisonniers (vide)
  content/marques/    Une fiche Markdown par marque → /marques/<nom-du-fichier>/
  assets/photos/      Photos sources. Astro génère les variantes WebP au build
  components/         Blocs réutilisés (en-tête, pied de page, étapes, avis…)
  layouts/Layout.astro  Gabarit commun : balises SEO, données structurées
  pages/              Une page par fichier
  styles/global.css   Couleurs, typographie, composants partagés
  styles/saisons/     Thèmes saisonniers (voir le README du dossier)
public/               Fichiers servis tels quels : favicons, formes de la marque
deploy/staging/       Image Docker du site de démonstration
```

## Contenu provisoire

Un bloc entouré de `<Provisoire>` contient un texte d'exemple, en attente du
contenu réel. Une fiche marque avec `provisoire: true` est traitée de la même
façon.

- En démonstration, le bloc est entouré de pointillés et étiqueté.
- **En production, le build échoue** tant qu'il reste un bloc provisoire, et le
  message d'erreur indique la page et le contenu attendu.

Pour lister ce qui reste à fournir : `grep -rn "Provisoire\|provisoire: true" src`.

## Déploiement

### Production

Chaque push sur `main` déclenche `.github/workflows/deploy.yml`, qui construit
le site et le publie sur GitHub Pages (`https://www.marcetcecile.fr`).

### Démonstration (staging)

Le staging tourne sur Coolify à partir de `deploy/staging/Dockerfile`. L'image
construit le site avec `PUBLIC_STAGING=true` et le sert avec nginx, qui ajoute
l'en-tête `X-Robots-Tag: noindex, nofollow` à toutes les réponses.

Réglages de l'application Coolify :

| Réglage             | Valeur                                              |
| ------------------- | --------------------------------------------------- |
| Source              | ce dépôt, branche `refonte/enseigne`                |
| Build pack          | Dockerfile                                          |
| Dockerfile location | `/deploy/staging/Dockerfile`                        |
| Base directory      | `/`                                                 |
| Port exposé         | `80`                                                |
| Domaine             | `https://marcetcecile.staging.jajalab.fr`           |
| Build argument      | `SITE_URL=https://marcetcecile.staging.jajalab.fr`  |

Côté DNS : un enregistrement `A` pour `marcetcecile.staging.jajalab.fr` (ou un
joker `*.staging.jajalab.fr`) vers l'adresse IP du serveur.

Deux variables pilotent le build :

- `SITE_URL` : domaine utilisé pour les URL canoniques, le sitemap et les
  balises de partage. Sans elle, le build cible `https://www.marcetcecile.fr`.
- `PUBLIC_STAGING=true` : accepte le contenu provisoire, affiche le bandeau de
  démonstration et ajoute `noindex` à toutes les pages.

## Mettre à jour le contenu

- **Horaires, téléphone, adresse, note Google** : `src/config/site.ts`.
- **Ajouter une marque** : créer `src/content/marques/<nom>.md` sur le modèle
  des fiches existantes, déposer le logo dans `src/assets/marques/` et les
  photos dans `src/assets/photos/`.
- **Ajouter une photo** : la déposer en JPEG dans `src/assets/photos/`, puis
  l'appeler avec `photo('nom-du-fichier')`. Ne pas la redimensionner à la main.
- **Thème saisonnier** : voir `src/styles/saisons/README.md`.
