import type { Couleur } from "./site";

// les briques dont sont faites les pages (un cms pourra fournir les mêmes)
export type Bloc =
  | { type: "texte"; titre?: string; paragraphes: string[] }
  | { type: "imageTexte"; image: string; alt: string; titre: string; paragraphes: string[]; couleur?: Couleur; inverse?: boolean }
  | { type: "cartes"; titre?: string; cartes: { etiquette?: string; titre: string; texte: string; href?: string; image?: string }[] }
  | { type: "liste"; titre?: string; items: { titre: string; texte: string }[] }
  | { type: "faq"; titre?: string; questions: { q: string; r: string }[] }
  | { type: "programme" }
  | { type: "tarifs" }
  | { type: "chiffres" }
  | { type: "galerie"; titre?: string; images: { src: string; alt: string; legende?: string }[] }
  | { type: "contact"; titre: string; texte: string; sujets: string[] }
  | { type: "appel"; titre: string; texte: string; bouton: { label: string; href: string; externe?: boolean } };

export type Page = {
  surtitre: string;
  titre: string;
  chapo: string;
  couleur: Couleur;
  blocs: Bloc[];
};
