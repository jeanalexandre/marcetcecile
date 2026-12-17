// Informations de la boutique : source unique pour l'en-tête, le pied de page,
// les données structurées et les pages. Modifier ici, pas dans les pages.

export const site = {
  nom: 'Marc & Cécile',
  metier: 'Opticien artisan lunetier',
  ville: 'Cambrai',
  description:
    'Opticien indépendant et artisan lunetier à Cambrai : montures de créateurs, examen de vue et lunettes fabriquées sur mesure dans notre atelier.',

  adresse: {
    rue: '23 avenue de la Victoire',
    codePostal: '59400',
    ville: 'Cambrai',
    pays: 'FR',
    latitude: 50.174061,
    longitude: 3.231253,
  },

  telephone: { affichage: '09 61 00 29 10', lien: '+33961002910' },
  email: 'contact@marcetcecile.fr',

  horaires: {
    jours: 'Du mardi au samedi',
    plages: ['10h00 – 12h30', '13h30 – 19h00'],
    fermeture: 'Fermé le dimanche, le lundi et les jours fériés.',
    // Format schema.org
    structure: [
      { jours: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ouverture: '10:00', fermeture: '12:30' },
      { jours: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ouverture: '13:30', fermeture: '19:00' },
    ],
  },

  liens: {
    calendly: 'https://calendly.com/marcetcecile',
    googleMaps: 'https://maps.app.goo.gl/ADMNBrK8LL8rerjSA',
    carteIntegree:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2555.3088747085694!2d3.2312529765528955!3d50.17406100722598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2bb25846bdc77%3A0x2160eb5f42a18130!2sMARC%26CECILE%20-%20OPTICIENS!5e0!3m2!1sfr!2sfr!4v1762286124829!5m2!1sfr!2sfr',
    facebook: 'https://www.facebook.com/p/Marc-et-C%C3%A9cile-61575878759493/',
    instagram: 'https://www.instagram.com/marc_et_cecile/',
    // Ouvre une conversation WhatsApp : l'application sur mobile, WhatsApp Web sur ordinateur.
    // Le numéro est celui de la boutique, au format international sans « + » ni espaces.
    whatsapp: 'https://wa.me/33688294177',
  },

  // Note et nombre d'avis relevés sur la fiche d'établissement Google.
  // À mettre à jour à la main : la date est affichée à côté de la note.
  avisGoogle: { note: '5,0', nombre: 137, releve: 'novembre 2026' },

  // Niveau de prix annoncé aux moteurs de recherche (données structurées), de
  // « € » à « €€€€ ». Choix de la boutique : créateurs et sur-mesure, mais aussi
  // des montures 100 % Santé et à tarif accessible. Doit concorder avec la
  // fiche d'établissement Google.
  gammeDePrix: '€€',
} as const;

export const navigation = [
  { href: '/lunettes-de-vue/', libelle: 'Lunettes de vue' },
  { href: '/solaires/', libelle: 'Solaires' },
  { href: '/surmesure/', libelle: 'Sur mesure' },
  { href: '/marques/', libelle: 'Marques' },
  { href: '/la-boutique/', libelle: 'La boutique' },
] as const;

/** Vrai quand le build est destiné au site de démonstration (staging). */
export const estStaging = import.meta.env.PUBLIC_STAGING === 'true';
