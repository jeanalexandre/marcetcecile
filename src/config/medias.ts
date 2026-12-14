// Parutions consacrées à la boutique, de la plus récente à la plus ancienne.
// Titres et dates repris tels quels des publications : ne pas les reformuler.

export interface Parution {
  media: string;
  /** Rubrique, émission ou numéro. */
  precision?: string;
  genre: 'Presse' | 'Presse professionnelle' | 'Radio' | 'Vidéo';
  /** Titre exact de la parution. Absent pour une série : voir `sujet`. */
  titre?: string;
  /** Description, quand il n'y a pas un titre unique à citer. */
  sujet?: string;
  /** Date affichée, telle que publiée. Absente pour une série en cours. */
  date?: string;
  /** Format ISO, pour la balise <time>. */
  dateIso?: string;
  /** Adresse externe, ou page du site (commence alors par « / »). */
  lien?: string;
  libelleLien?: string;
  note?: string;
}

export const parutions: Parution[] = [
  {
    media: 'Le Petit Reportage',
    genre: 'Vidéo',
    sujet: 'Une mini-série sur la boutique et les marques, avec des mini-jeux où nos artisans reconnaissent une paire à l’aveugle.',
    lien: 'https://www.facebook.com/reel/1435676745143686',
    libelleLien: 'Voir un épisode',
    note: 'Série sur Facebook',
  },
  {
    media: 'Made in Nord',
    genre: 'Vidéo',
    sujet: 'Reportage sur nos lunettes fabriquées à Cambrai.',
    lien: 'https://www.facebook.com/reel/1380248407269797',
    libelleLien: 'Voir le reportage',
    note: 'Sur Facebook',
  },
  {
    media: 'Opticien-Lunetier',
    precision: 'n° 797',
    genre: 'Presse professionnelle',
    titre: 'L’optique à quatre mains',
    date: 'octobre 2026',
    dateIso: '2026-10',
    // Page du site qui affiche la double page numérisée
    lien: '/presse/opticien-lunetier/',
    libelleLien: 'Lire l’article',
    note: 'Portrait sur deux pages',
  },
  {
    media: 'ICI Nord',
    precision: 'L’éco d’ici',
    genre: 'Radio',
    titre: 'À Cambrai, des montures de lunettes faites à partir de résidus du brassage de la bière',
    date: '10 février 2026',
    dateIso: '2026-02-10',
    lien: 'https://podcast.fr/episode/a-cambrai-des-montures-de-lunettes-faites-a-partir-de-residus-du-brassage-de-la-biere/',
    libelleLien: 'Écouter la chronique',
    note: '2 min 18',
  },
  {
    media: 'La Voix du Nord',
    genre: 'Presse',
    titre: 'Des lunettes locales à base de résidus de bière, c’est nouveau chez Marc & Cécile à Cambrai',
    date: '13 janvier 2026',
    dateIso: '2026-01-13',
    lien: 'https://www.lavoixdunord.fr/1664387/article/2026-01-13/commerce-des-lunettes-locales-et-responsables-chez-marc-cecile-cambrai-c-est',
    libelleLien: 'Lire l’article',
  },
  {
    media: 'La Voix du Nord',
    genre: 'Presse',
    titre: 'Commerce : Marc & Cécile, une vision artistique et moderne des lunettes, ouvre à Cambrai',
    date: '22 mai 2025',
    dateIso: '2025-05-22',
    lien: 'https://www.lavoixdunord.fr/1588218/article/2025-05-22/commerce-marc-cecile-une-vision-artistique-et-moderne-de-la-lunette-ouvre',
    libelleLien: 'Lire l’article',
  },
];

// Vidéos Facebook intégrées au site (chargées au clic). Ce sont des reels,
// au format vertical. Seul l'identifiant change d'une vidéo à l'autre.
function reel(id: string) {
  const lien = `https://www.facebook.com/reel/${id}`;
  return {
    lien,
    integration: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(`${lien}/`)}&show_text=false&width=267&height=476`,
  };
}

export const videos = {
  /** Le Petit Reportage : mini-jeu à l'aveugle (section réseaux de l'accueil). */
  jeu: reel('1435676745143686'),
  /** Le Petit Reportage : le sur-mesure et la fabrication (page sur mesure).
   *  Facebook refuse son intégration : seul le lien est utilisé. */
  surMesure: reel('1632314034893164'),
};
