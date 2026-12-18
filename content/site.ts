// faux contenus de la maquette : à remplacer par le cms plus tard

export type Lien = { label: string; href: string; externe?: boolean };
export type Rubrique = Lien & { couleur: Couleur; enfants: Lien[] };
export type Couleur = "bleu" | "anis" | "lilas" | "noir" | "rose";

export const formulaireUrl = "https://formulaire.submit-cinecourt.com";

// arborescence demandée par l'asso (20/11/2026)
export const rubriques: Rubrique[] = [
  {
    label: "Festival",
    href: "/festival",
    couleur: "anis",
    enfants: [
      { label: "Programme", href: "/festival/programme" },
      { label: "Pass", href: "/festival/pass" },
      { label: "Foodtrucks & animations", href: "/festival/foodtrucks-animations" },
    ],
  },
  {
    label: "Compétition",
    href: "/competition",
    couleur: "rose",
    enfants: [
      { label: "Règlement", href: "/competition/reglement" },
      { label: "Soumettre un court", href: formulaireUrl, externe: true },
      { label: "Jury", href: "/competition/jury" },
    ],
  },
  {
    label: "Hors les murs",
    href: "/hors-les-murs",
    couleur: "bleu",
    enfants: [
      { label: "Catalogue", href: "/hors-les-murs/catalogue" },
      { label: "Prix", href: "/hors-les-murs/prix" },
      { label: "Contact", href: "/hors-les-murs/contact" },
    ],
  },
  {
    label: "Scolaires",
    href: "/scolaires",
    couleur: "lilas",
    enfants: [
      { label: "Thème", href: "/scolaires/theme" },
      { label: "Prix", href: "/scolaires/prix" },
      { label: "Contact", href: "/scolaires/contact" },
    ],
  },
  {
    label: "Association",
    href: "/association",
    couleur: "noir",
    enfants: [
      { label: "Qui sommes-nous", href: "/association/qui-sommes-nous" },
      { label: "L'histoire", href: "/association/histoire" },
      { label: "L'équipe", href: "/association/equipe" },
      { label: "FAQ", href: "/association/faq" },
      { label: "Éditions passées", href: "/association/editions-passees" },
      { label: "Contact, presse & partenaires", href: "/association/contact" },
    ],
  },
];

export const liensLegaux: Lien[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "CGV", href: "/cgv" },
  { label: "RGPD", href: "/rgpd" },
];

// l'édition en cours : seule partie qui change chaque année
export const edition = {
  numero: 30,
  annee: 2027,
  dates: "Du 1er au 5 juin 2027", // annoncé sur cinecourt-bellevue.com
  lieu: "Saint-Geniès-Bellevue",
  salle: "Cinéma Le Ventura",
  affiche: "/edition/affiche-2026.jpg", // affiche 2027 pas encore sortie
};

export const bandeau = [
  `${edition.numero}e édition`,
  edition.dates,
  edition.salle,
  edition.lieu,
  "Festival international du court métrage",
];

// sources : site actuel (« depuis 30 ans », « plus de 1000 films », « plus de 14 000 élèves »)
export const chiffres = [
  { valeur: "30", texte: "ans de passion pour le court métrage" },
  { valeur: "1 000+", texte: "films visionnés chaque année par les bénévoles" },
  { valeur: "14 000+", texte: "élèves accueillis en séances scolaires" },
  { valeur: "10", texte: "séances en 5 jours de festival" },
];

export const tarifs = [
  { label: "Adultes", prix: "7 €" },
  { label: "-14 ans / étudiant·es", prix: "5 €" },
  { label: "Séance Courtissimo", prix: "5 €", detail: "pour tout le monde" },
  { label: "Pass Le Grand Détours", prix: "45 €", detail: "toutes les séances de la semaine" },
  { label: "Pass Détours Express", prix: "25 €", detail: "toutes les séances du samedi" },
  { label: "Séance plein air", prix: "Gratuit", detail: "dans le parc du château" },
];
