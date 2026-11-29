# Thèmes saisonniers

Le calendrier est dans `src/config/saisons.ts`.

| Saison           | Fichier              | Période                    | Accent    |
| ---------------- | -------------------- | -------------------------- | --------- |
| Noël             | `noel.css`           | 1er décembre → 2 janvier   | inchangé  |
| Saint-Valentin   | `saint-valentin.css` | 7 → 14 février             | rose      |
| Saint-Patrick    | `saint-patrick.css`  | 15 → 17 mars               | vert      |
| Pâques           | `paques.css`         | à redéfinir chaque année   | jaune     |
| Octobre rose     | `octobre-rose.css`   | 1er → 24 octobre           | rose      |
| Halloween        | `halloween.css`      | 25 → 31 octobre            | orange    |

`noel.css` est le modèle le plus simple à lire. Les autres fichiers intègrent
leurs motifs en SVG (les longues lignes `url("data:image/svg+xml,…")`) : pour
changer un dessin, mieux vaut le refaire dans un éditeur SVG et remplacer la
ligne entière.

## Ajouter une saison

1. Créer `src/styles/saisons/<id>.css` (par exemple `noel.css`). Il n'y a rien
   à importer : chaque saison devient un fichier CSS séparé, et seul celui de
   la saison active est téléchargé par le visiteur.
2. Ajouter une ligne dans `src/config/saisons.ts` :
   `{ id: 'noel', debut: '12-01', fin: '01-06' }`.

Piloter la saison à la main, par l'adresse de la page :

- `?saison=noel` force une saison, même hors période ;
- `?saison=aucune` coupe toutes les saisons ;
- `?saison=auto` revient au calendrier.

Le choix est mémorisé pour la visite en cours (l'onglet) : on peut naviguer de
page en page sans le répéter.

## Ce qu'un fichier de saison peut faire

Toutes les règles sont préfixées par `html[data-saison="<id>"]`.

**Changer les couleurs** en surchargeant les variables de `global.css` :

```css
html[data-saison="octobre-rose"] {
  --accent: #ff7eb6;
  --sur-accent: #3b0a22;
}
```

**Ajouter un décor flottant** sur le calque plein écran `.decor`. Il contient
trois couches vides, `.decor__couche--1` à `--3`, fixes, non cliquables et
ignorées des lecteurs d'écran. Une couche reçoit un motif répété et une des
trois animations fournies par `global.css` : `decor-descend`, `decor-monte` ou
`decor-traverse`. Avec `both`, elle traverse l'écran **une seule fois** au
chargement de la page puis reste hors champ :

```css
html[data-saison="noel"] .decor__couche--1 {
  background-image: radial-gradient(circle, #fff 0 2px, transparent 3px);
  background-size: 120px 120px;
  animation: decor-descend 14s linear both;
}
```

Ajouter `, decor-balance 7s ease-in-out infinite alternate` pour un léger
balancement.

**Poser une banderole** au bas de chaque bandeau de titre et sur le bord
supérieur du pied de page, avec trois variables :

```css
html[data-saison="noel"] {
  --banderole: url("guirlande.svg") center bottom / 3rem 1.5rem repeat-x;
  --banderole-hauteur: 1.5rem;
  --banderole-decalage: 0px; /* fait descendre la banderole du pied de page */
}
```

La banderole peut être un simple fond (le liseré d'Octobre rose) ou une scène
dessinée (les cinq autres saisons). Une scène est un SVG de
60 unités de haut, affiché une seule fois, centré, et réduit pour tenir en
entier sur un petit écran. Un second fond peut prolonger le sol sur toute la
largeur (le lit de neige de Noël). Le bandeau et la dernière section de la page
s'allongent d'eux-mêmes de la hauteur de la banderole.

**Décorer le haut de la page d'accueil** : `[data-decor="hero"]` est un bloc
vide en position absolue, derrière le texte, à remplir avec un
`background-image`.

## Règles

- Pas de JavaScript : CSS et SVG uniquement.
- Quand le visiteur a activé « réduire les animations », le décor flottant est
  retiré et les autres animations sont coupées (règle globale dans
  `global.css`). Les banderoles et les couleurs restent.
- Le décor ne doit jamais décaler la mise en page ni recouvrir un bouton.
- Vérifier le contraste du texte après tout changement de couleur.
