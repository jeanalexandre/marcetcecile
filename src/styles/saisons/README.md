# Thèmes saisonniers

Aucune saison n'est définie pour l'instant. Ce dossier et le calendrier
`src/config/saisons.ts` sont prêts à en recevoir.

## Ajouter une saison

1. Créer `src/styles/saisons/<id>.css` (par exemple `noel.css`). Le fichier est
   chargé automatiquement, il n'y a rien à importer.
2. Ajouter une ligne dans `src/config/saisons.ts` :
   `{ id: 'noel', debut: '12-01', fin: '01-06' }`.

Pour prévisualiser une saison hors période : ajouter `?saison=noel` à l'URL.

## Ce qu'un fichier de saison peut faire

Toutes les règles sont préfixées par `html[data-saison="<id>"]`.

**Changer les couleurs** en surchargeant les variables de `global.css` :

```css
html[data-saison="octobre-rose"] {
  --accent: #ff7eb6;
  --sur-accent: #3b0a22;
}
```

**Ajouter un décor animé** sur le calque plein écran `.decor`. Il contient trois
couches vides, `.decor__couche--1` à `--3`, fixes, non cliquables et ignorées des
lecteurs d'écran :

```css
html[data-saison="noel"] .decor__couche--1 {
  inset: -10% 0 0;
  background-image: radial-gradient(circle, #fff 0 2px, transparent 3px);
  background-size: 120px 120px;
  animation: neige 12s linear infinite;
}
@keyframes neige {
  to { transform: translateY(120px); }
}
```

**Décorer un emplacement précis** : `[data-decor="hero"]` (haut de la page
d'accueil) et `[data-decor="pied"]` (au-dessus du pied de page). Ce sont des
blocs vides en position absolue, à remplir avec un `background-image`.

## Règles

- Pas de JavaScript : CSS et SVG uniquement.
- Les animations sont coupées automatiquement quand le visiteur a activé
  « réduire les animations » (règle globale dans `global.css`).
- Le décor ne doit jamais décaler la mise en page ni recouvrir un bouton.
- Vérifier le contraste du texte après tout changement de couleur.
