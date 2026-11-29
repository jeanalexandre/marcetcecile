// Calendrier des thèmes saisonniers.
//
// Une saison active pose l'attribut data-saison="<id>" sur <html>.
// Le style correspondant vit dans src/styles/saisons/<id>.css.
// Voir src/styles/saisons/README.md pour ajouter une saison.
//
// Les dates sont au format « MM-JJ », bornes incluses. Une période peut
// chevaucher le changement d'année (ex. debut '12-01', fin '01-06').

export interface Saison {
  id: string;
  debut: string;
  fin: string;
}

export const saisons: Saison[] = [
  // { id: 'noel', debut: '12-01', fin: '01-06' },
];
