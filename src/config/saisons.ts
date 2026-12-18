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

// Quand deux périodes se chevauchent, la première de la liste l'emporte :
// Halloween passe donc avant Octobre rose pour la dernière semaine d'octobre.
export const saisons: Saison[] = [
  { id: 'noel', debut: '12-01', fin: '01-02' },
  { id: 'saint-valentin', debut: '02-07', fin: '02-14' },
  { id: 'saint-patrick', debut: '03-15', fin: '03-17' },
  // Pâques change de date chaque année. 2027 : dimanche 28 mars, lundi 29 mars.
  { id: 'paques', debut: '03-20', fin: '03-29' },
  { id: 'halloween', debut: '10-25', fin: '10-31' },
  { id: 'octobre-rose', debut: '10-01', fin: '10-31' },
];
