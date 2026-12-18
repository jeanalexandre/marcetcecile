// Les cinq étapes de la fabrication sur mesure.
// Affichées en résumé sur l'accueil et en détail sur /surmesure/.

export const etapes = [
  {
    court: 'Rencontre',
    titre: 'Rencontre et étude du besoin',
    texte:
      "Un premier échange autour de votre besoin, de vos goûts et de vos préférences. Nous prenons vos mesures et définissons le style de la monture.",
    photo: 'etude-besoin',
    alt: 'Dessin d’une monture sur papier, entouré de prototypes en acétate',
  },
  {
    court: 'Prototype 3D',
    titre: 'Prototype 3D',
    texte:
      'Nous créons et imprimons un prototype en 3D pour valider avec vous la forme et la taille de la monture.',
    photo: 'printer',
    alt: 'Prototype de monture sortant de l’imprimante 3D',
  },
  {
    court: 'Couleurs',
    titre: 'Choix des couleurs',
    texte:
      'Vous choisissez parmi un large éventail de couleurs et de finitions pour la face et les branches de votre future paire de lunettes.',
    photo: 'acetate',
    alt: 'Plaques d’acétate de différentes couleurs présentées à la main',
  },
  {
    court: 'Fabrication',
    titre: 'Fabrication artisanale',
    texte:
      'Découpe, polissage, assemblage et contrôle qualité : tout est réalisé par nos soins, dans notre atelier.',
    photo: 'craft',
    alt: 'Mains travaillant une monture sur une machine de l’atelier',
  },
  {
    court: 'Réglages',
    titre: 'Réglages et réception',
    texte:
      'Derniers ajustements et contrôle final pour un confort optimal. Vous repartez avec une paire unique, à votre taille.',
    photo: 'reglage',
    alt: 'Essayage et réglage d’une paire de lunettes en boutique',
  },
] as const;
