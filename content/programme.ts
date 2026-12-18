// programme 2026 (29e édition), repris du pdf, sert d'exemple

export type Creneau = { heure: string; titre: string; detail?: string };
export type Jour = { jour: string; date: string; creneaux: Creneau[] };

export const programme: Jour[] = [
  {
    jour: "Mardi",
    date: "02 juin",
    creneaux: [
      { heure: "19h00", titre: "Ouverture buvette", detail: "Concert Nell Mess · foodtruck Safran l'oiseau bleu" },
      { heure: "20h30", titre: "Séance Elles, en court" },
    ],
  },
  {
    jour: "Mercredi",
    date: "03 juin",
    creneaux: [
      { heure: "19h00", titre: "Ouverture buvette", detail: "DJ A Milli" },
      { heure: "20h30", titre: "Séance Les enfants sont couchés" },
    ],
  },
  {
    jour: "Jeudi",
    date: "04 juin",
    creneaux: [
      { heure: "19h00", titre: "Ouverture buvette", detail: "Concert Lin' Drum" },
      { heure: "20h30", titre: "Séance On rejoue les César" },
    ],
  },
  {
    jour: "Vendredi",
    date: "05 juin",
    creneaux: [
      { heure: "19h00", titre: "Ouverture buvette", detail: "Concert Karib Turtles" },
      { heure: "20h30", titre: "Séance Amour/Humour" },
      { heure: "22h30", titre: "Séance plein air (gratuite)", detail: "Dans le parc du château" },
    ],
  },
  {
    jour: "Samedi",
    date: "06 juin",
    creneaux: [
      { heure: "11h30", titre: "Séance Courtissimo !" },
      { heure: "14h00", titre: "Séance Cinéma d'animation" },
      { heure: "15h00", titre: "Séance Premiers courts" },
      { heure: "16h30", titre: "Table ronde", detail: "Avec les professionnel·les invité·es" },
      { heure: "18h00", titre: "Séance Florilège du monde" },
      { heure: "21h00", titre: "Séance Florilège francophone" },
    ],
  },
];
