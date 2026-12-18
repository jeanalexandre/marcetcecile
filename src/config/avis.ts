// Avis Google choisis par la boutique. Les mots sont ceux des clients ; seules
// l'orthographe et la ponctuation ont été corrigées, avec l'accord de la boutique.
//
// Le numéro sert à placer un avis sur une page :
//   <Avis idTitre="…" selection={[1, 7]} />
// ou, dans une fiche marque, la ligne « avis: 5 » de l'en-tête.
//
// Chaque avis n'apparaît que sur une page, pour éviter le contenu dupliqué.
// L'auteur est affiché sous la forme « Prénom N. ».

export interface AvisClient {
  auteur: string;
  /** Un élément par paragraphe. */
  texte: string[];
}

export const avisClients: Record<number, AvisClient> = {
  // Accueil
  1: {
    auteur: 'Thierry F.',
    texte: [
      'C’est avec un réel plaisir que je me suis rendu chez ces artisans lunetiers.',
      'Un très large choix de modèles et de marques, mais ce qui fait vraiment la différence, ce sont les lunettes sur mesure made in France, conçues et fabriquées sur place à Cambrai par Cécile.',
      'Un vrai savoir-faire artisanal !',
      'Merci à vous deux pour votre accueil chaleureux, vos conseils personnalisés et la qualité de la monture. Je recommande sans hésiter !',
    ],
  },
  // Accueil
  2: {
    auteur: 'Jéromine P.',
    texte: [
      'Très joli magasin en centre-ville de Cambrai avec un choix de montures exceptionnel ! Il y a une très belle sélection de marques modernes et colorées, parfait pour les personnes qui cherchent des lunettes qu’on ne voit nulle part ailleurs. Nous avons eu un énorme coup de cœur pour les montures C.CILE fabriquées directement sur place ! Ce sont des artisans lunetiers passionnés avec un vrai savoir-faire et d’excellents conseils. Je les recommande à 100 % et si je pouvais refaire mes lunettes chaque année, j’y retournerais sans hésiter ! Merci à tous les 2 pour l’accueil et pour le café 😉',
    ],
  },
  // Accueil
  3: {
    auteur: 'Nathalie G.',
    texte: [
      'Une expérience unique chez Marc et Cécile à Cambrai !',
      'L’accueil est chaleureux, les conseils sont personnalisés, et surtout : ils fabriquent eux-mêmes leurs lunettes. Un véritable savoir-faire artisanal, avec des montures créatives, originales et de grande qualité.',
      'On est loin des opticiens classiques : ici, chaque paire est pensée avec passion et précision.',
      'Le service est rapide, professionnel et toujours avec le sourire.',
      'Je recommande à 100 % pour ceux qui recherchent de l’authenticité, du style et une vraie expertise locale.',
    ],
  },
  // La boutique
  4: {
    auteur: 'Charles L.',
    texte: [
      'Une adresse exceptionnelle à Cambrai ! Marc et Cécile offrent une expérience rare dans le monde de l’optique : des montures de créateurs sélectionnées avec goût, un atelier sur mesure où chaque détail compte, et surtout un savoir-faire artisanal authentique et rare !!!',
      'Leur accueil est chaleureux, leurs conseils sont personnalisés, et on sent une vraie passion du métier derrière chaque paire de lunettes.',
      'Si vous cherchez bien plus qu’un simple achat, mais une création unique adaptée à votre visage et à votre style, c’est ici qu’il faut aller.',
      'Un grand bravo pour ce concept unique et cette exigence de qualité !',
    ],
  },
  // Fiche Theo
  5: {
    auteur: 'Pierre',
    texte: [
      'Marc & Cécile, une adresse où le service fait la différence : accueil chaleureux, conseils précis et personnalisés. Cécile crée aussi ses propres montures sur place, avec un soin évident. On y trouve des marques exclusives, introuvables ailleurs sur Cambrai comme cette paire de Theo qui m’a fait craquer. Une boutique sincère, où l’on se sent bien accompagné.',
      '🥶🥶🥶🥶',
    ],
  },
  // Lunettes de vue
  6: {
    auteur: 'Marie R.',
    texte: [
      'Un immense merci à Marc et Cécile !',
      'Des opticiens créateurs passionnés, très à l’écoute et d’un grand professionnalisme. J’ai craqué pour une superbe monture créée par Cécile, et Marc a pris le temps de refaire un examen de vue pour adapter parfaitement ma correction.',
      'Accueil chaleureux, conseils précieux et vraie attention portée au client.',
      'Je recommande les yeux fermés !',
    ],
  },
  // Page sur mesure
  7: {
    auteur: 'Emeline L.',
    texte: [
      'Très belle découverte sur Cambrai.',
      'Cécile m’a créé une paire de lunettes sur mesure, unique et originale. J’adore !',
      'Merci à tous les deux pour votre accueil, vos conseils, votre bonne humeur et pour le geste commercial de votre installation.',
      'Je recommande vivement Marc et Cécile.',
      '🙏',
    ],
  },
  // Lunettes de vue
  8: {
    auteur: 'Pascale T.',
    texte: [
      'Un grand merci à Marc et Cécile pour son accueil chaleureux, son contrôle de vue ultra précis avec du matériel de pointe, ses montures originales et écoresponsables made in France, et une prise en charge globale impeccable, y compris côté tarif. Je recommande vivement !',
    ],
  },
  // Fiche Kuboraum
  9: {
    auteur: 'Doron H.',
    texte: [
      'Une superbe expérience du début à la fin ! ✨',
      'J’ai passé un excellent moment à découvrir et essayer différentes montures de créateurs, notamment la marque Kuboraum. J’ai vraiment pris plaisir à chercher LA paire, sans jamais me sentir pressée !',
      'Marc a été au top tout au long de mon choix, à l’écoute, de très bons conseils et toujours disponible pour répondre à mes questions.',
      'Et gros coup de cœur également pour Cécile, qui crée ses propres modèles et réalise aussi des lunettes personnalisées. C’est génial de découvrir autant de créativité et de savoir-faire !!',
      'Un accueil chaleureux, de vrais conseils, de belles découvertes et surtout une équipe qui prend le temps de vous écouter.',
      'Je recommande vraiment cette adresse, allez-y les yeux fermés (enfin, façon de parler 😭) ✨',
    ],
  },
  // Lunettes de vue
  10: {
    auteur: 'Laurence V.',
    texte: [
      'Accueil simple et chaleureux, une vision immédiate de nos demandes, un avis objectif quand on essaye les montures, du choix, des couleurs, des formes…',
      'Fabrication directe à Cambrai, mise à niveau des verres progressifs exceptionnelle. Je recommande vivement.',
    ],
  },
};
