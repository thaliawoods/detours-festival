// contenus des pages : vrais quand on les a (site actuel, programme 2026), sinon provisoires
import type { Page } from "./blocs";
import { edition, formulaireUrl } from "./site";

const contactSujets = ["Le festival", "Soumettre un film", "Hors les murs", "Séances scolaires", "Presse", "Partenariat", "Autre"];

export const pages: Record<string, Page> = {
  // ---------- festival ----------
  "/festival": {
    surtitre: `${edition.numero}e édition`,
    titre: "Le festival",
    chapo: `${edition.dates}, cinq jours de courts métrages au ${edition.salle} à ${edition.lieu}. Des films du monde entier, des concerts, des foodtrucks et une nuit sous les étoiles.`,
    couleur: "anis",
    blocs: [
      {
        type: "imageTexte",
        image: "/photos/plein-air-chateau.jpg",
        alt: "Séance en plein air dans le parc du château",
        titre: "Trente ans de détours",
        paragraphes: [
          "Depuis trente ans, une bande de bénévoles passionné·es de format court parcourt plus de 1 000 films par an pour composer une programmation exigeante et joyeuse.",
          "Chaque soir, la buvette ouvre à 19h, un groupe joue, les foodtrucks s'installent, puis on file en salle à 20h30. Le vendredi, on finit la soirée en plein air dans le parc du château.",
        ],
      },
      { type: "chiffres" },
    ],
  },
  "/festival/programme": {
    surtitre: edition.dates,
    titre: "Le programme",
    chapo: "Dix séances en cinq jours. Le programme 2027 sera dévoilé au printemps : en attendant, voici celui de la 29e édition pour vous mettre l'eau à la bouche.",
    couleur: "anis",
    blocs: [
      { type: "programme" },
      {
        type: "galerie",
        titre: "La sélection 2026",
        images: [
          { src: "/insta/film-jaime-le-vin.jpg", alt: "J'aime le vin et les câlins", legende: "J'aime le vin et les câlins" },
          { src: "/insta/film-coupe-au-bol.jpg", alt: "Coupe au bol", legende: "Coupe au bol" },
          { src: "/insta/film-le-piment.jpg", alt: "Le piment", legende: "Le piment" },
          { src: "/insta/film-pourquoi-parlez-vous.jpg", alt: "Pourquoi parlez-vous si bas ?", legende: "Pourquoi parlez-vous si bas ?" },
          { src: "/insta/film-le-derapage.jpg", alt: "Le dérapage", legende: "Le dérapage" },
          { src: "/insta/film-maitresse-maillot.jpg", alt: "La maîtresse en maillot de bain", legende: "La maîtresse en maillot de bain" },
          { src: "/insta/film-malo-velo.jpg", alt: "Malo fait du vélo", legende: "Malo fait du vélo" },
          { src: "/insta/film-ex-of-tomorrow.jpg", alt: "Ex of tomorrow", legende: "Ex of tomorrow" },
          { src: "/insta/film-bombes-a-eau.jpg", alt: "Les bombes à eau de Madeleine", legende: "Les bombes à eau de Madeleine" },
          { src: "/insta/film-comme-un-homme.jpg", alt: "Comme un homme", legende: "Comme un homme" },
          { src: "/insta/film-generation-plastique.jpg", alt: "Génération plastique", legende: "Génération plastique" },
        ],
      },
      {
        type: "cartes",
        titre: "Les séances",
        cartes: [
          { etiquette: "Mardi · 20h30", image: "/insta/seance-elles-en-court.jpg", titre: "Elles, en court", texte: "Six films, six femmes de caractère qui avancent, s'opposent et trouvent des ressources pour rebondir." },
          { etiquette: "Mercredi · 20h30", image: "/insta/seance-enfants-couches.jpg", titre: "Les enfants sont couchés", texte: "Une séance pour les grands, quand les petits dorment. Humour noir et sujets qui piquent." },
          { etiquette: "Jeudi · 20h30", image: "/insta/seance-cesar.jpg", titre: "On rejoue les César", texte: "Quatre films déjà nommés aux César ou aux Oscars. À vous de choisir votre César !" },
          { etiquette: "Vendredi · 20h30", image: "/insta/seance-amour-humour.jpg", titre: "Amour/Humour", texte: "Des histoires d'amour, des éclats de rire, et parfois les deux à la fois." },
          { etiquette: "Vendredi · 22h30", image: "/insta/seance-plein-air.jpg", titre: "Plein air", texte: "Gratuit, dans le parc du château : le meilleur de l'édition précédente. Repli au cinéma s'il fait frais." },
          { etiquette: "Samedi · 11h30", image: "/insta/seance-courtissimo.jpg", titre: "Courtissimo !", texte: "Des films ultra-courts, pour toute la famille. 5 € pour tout le monde." },
          { etiquette: "Samedi · 14h00", image: "/insta/seance-animation.jpg", titre: "Cinéma d'animation", texte: "Pâte à modeler, dessin, papier découpé : l'animation dans tous ses états. Public averti." },
          { etiquette: "Samedi · 15h00", image: "/insta/seance-premiers-courts.jpg", titre: "Premiers courts", texte: "Les premiers films de jeunes réalisateur·ices, souvent sortis d'école." },
          { etiquette: "Samedi · 18h00", image: "/insta/seance-florilege-monde.jpg", titre: "Florilège du monde", texte: "Un tour du monde en courts métrages, en version originale sous-titrée." },
          { etiquette: "Samedi · 21h00", image: "/insta/seance-florilege-francophone.jpg", titre: "Florilège francophone", texte: "Le meilleur du court francophone pour clôturer le festival." },
        ],
      },
    ],
  },
  "/festival/pass": {
    surtitre: "Pass et tarifs",
    titre: "Venir au festival",
    chapo: "Tous les chemins mènent à Détours… ou presque ! Prenez une place à l'unité sur place, ou un pass pour tout voir.",
    couleur: "anis",
    blocs: [
      { type: "tarifs" },
      {
        type: "appel",
        titre: "Réserver un pass",
        texte: "Les pass se réservent en ligne, les places à l'unité s'achètent à l'entrée du cinéma.",
        bouton: { label: "Réserver sur HelloAsso", href: "https://www.helloasso.com", externe: true },
      },
      {
        type: "liste",
        titre: "Accès",
        items: [
          { titre: "En bus", texte: "Ligne 33 depuis les stations de métro Argoulet ou Borderouge (ligne A). Arrêt à deux pas du cinéma." },
          { titre: "En voiture", texte: "Rocade, sortie 14, puis direction Saint-Geniès-Bellevue. Parking gratuit à côté du cinéma." },
          { titre: "À vélo", texte: "Abris à vélos devant le cinéma. Le retour de nuit est éclairé jusqu'au village." },
        ],
      },
    ],
  },
  "/festival/foodtrucks-animations": {
    surtitre: "Côté saveurs",
    titre: "Foodtrucks & animations",
    chapo: "Avant chaque séance, le parvis du Ventura devient un petit village : buvette, concerts et foodtrucks dès 19h.",
    couleur: "anis",
    blocs: [
      {
        type: "cartes",
        titre: "Les soirées musique (2026)",
        cartes: [
          { etiquette: "Mardi", titre: "Nell Mess", texte: "Concert d'ouverture, avec le foodtruck Safran l'oiseau bleu." },
          { etiquette: "Mercredi", titre: "DJ A Milli", texte: "Un set pour lancer la soirée." },
          { etiquette: "Jeudi", titre: "Lin' Drum", texte: "Percussions et bonne humeur." },
          { etiquette: "Vendredi", titre: "Karib Turtles", texte: "Rythmes des Caraïbes avant la nuit en plein air." },
          { etiquette: "Samedi", titre: "JazzCam", texte: "Jazz pour la clôture, avec le foodtruck La Réunion des saveurs." },
        ],
      },
      {
        type: "imageTexte",
        image: "/photos/village.jpg",
        alt: "Le village du festival",
        titre: "Le village du festival",
        paragraphes: [
          "Fauteuils, guirlandes, tables colorées : nos plasticien·nes bénévoles transforment chaque année le parvis en salon à ciel ouvert.",
          "C'est là qu'on discute des films, qu'on croise les réalisateur·ices invité·es et qu'on refait le palmarès.",
        ],
        couleur: "rose",
      },
    ],
  },

  // ---------- compétition ----------
  "/competition": {
    surtitre: "Appel à films",
    titre: "Compétition",
    chapo: "Vous avez réalisé un court métrage ? Chaque année, nos bénévoles en regardent plus de 1 000 pour composer la programmation du festival.",
    couleur: "rose",
    blocs: [
      {
        type: "appel",
        titre: "Les inscriptions sont ouvertes",
        texte: "Fiction, animation ou expérimental, 25 minutes maximum. Inscriptions du 1er août 2026 au 28 février 2027, via notre formulaire en ligne.",
        bouton: { label: "Soumettre un film", href: formulaireUrl, externe: true },
      },
    ],
  },
  "/competition/reglement": {
    surtitre: "Compétition",
    titre: "Règlement",
    chapo: "Règlement du festival Détours en Cinécourt, 30e édition. Inscriptions du 1er août 2026 au 28 février 2027.",
    couleur: "rose",
    blocs: [
      {
        type: "liste",
        titre: "Informations",
        items: [
          { titre: "Inscription", texte: "Les courts métrages doivent être envoyés à l'association Détours en Cinécourt pour la sélection, du 1er août 2026 au 28 février 2027." },
          { titre: "Sélection", texte: "Les films sont visionnés, revus et triés du 1er septembre 2026 au 28 février 2027. Les films sélectionnés sont projetés pendant le festival." },
          { titre: "Formulaire", texte: "Remplissez le formulaire d'inscription, avec le lien du court métrage. Aucune autre forme de média n'est acceptée. Pour les transferts de films, seuls les liens WeTransfer sont acceptés." },
        ],
      },
      {
        type: "liste",
        titre: "Sélection",
        items: [
          { titre: "1. Objectif", texte: "Détours en Cinécourt a pour objectif de mettre en lumière des courts métrages de qualité. L'association a pour but de diffuser des courts métrages en milieu périurbain et rural." },
          { titre: "2. Dates", texte: "Le festival a lieu la première semaine de juin 2027 à Saint-Geniès-Bellevue (31180, France)." },
          { titre: "3. Films acceptés", texte: "L'inscription est ouverte à tout court métrage de fiction, d'animation ou expérimental (pas de documentaire)." },
          { titre: "4. Durée", texte: "La durée maximale d'un court métrage est de 25 minutes." },
          { titre: "5. Sélections précédentes", texte: "Détours se réserve le droit de projeter les films reçus lors des sélections des années précédentes." },
          { titre: "6. Résultats", texte: "La liste des films sélectionnés sera disponible début mai 2027 sur notre site internet." },
          { titre: "7. Films sélectionnés", texte: "Les réalisateur·ices des films sélectionnés s'engagent à envoyer au festival, dès réception du mail de sélection, une image HD du film et le fichier du film dans un format adéquat." },
          { titre: "8. Invité·es", texte: "Détours aspire à promouvoir de nouveaux réalisateur·ices et peut leur proposer de participer au festival. L'hébergement pourra être pris en charge et une participation aux frais de transport proposée, sans que l'ensemble des frais puisse nécessairement être couvert. Détours peut aussi inviter des professionnel·les ayant travaillé sur le film (montage, production, image)." },
        ],
      },
      {
        type: "liste",
        titre: "Droits",
        items: [
          { titre: "9. Extraits", texte: "Les participant·es cèdent à l'association, sans contrepartie, le droit de reproduire des images et des extraits de moins de 2 minutes des films sélectionnés, pour les publications du festival, la presse, la télévision et le web." },
          { titre: "10. Engagement", texte: "Les participant·es au concours doivent se conformer au présent règlement." },
        ],
      },
      {
        type: "liste",
        titre: "Annulation",
        items: [
          { titre: "11. Imprévus", texte: "Les organisateur·ices se réservent le droit d'écourter, de reporter, de modifier, de prolonger, d'arrêter ou d'annuler le festival, sans préavis, pour une cause indépendante de leur volonté, sans que leur responsabilité puisse être engagée. Un avis serait alors communiqué par tous moyens." },
        ],
      },
      {
        type: "appel",
        titre: "Prêt·e ?",
        texte: "Le formulaire vous demandera les informations du film et son lien de visionnage.",
        bouton: { label: "Soumettre un film", href: formulaireUrl, externe: true },
      },
    ],
  },
  "/competition/jury": {
    surtitre: "Compétition",
    titre: "Le jury",
    chapo: `Le jury de la ${edition.numero}e édition sera annoncé au printemps. Professionnel·les du cinéma et amoureux·ses du court métrage, ils et elles remettront le prix du jury.`,
    couleur: "rose",
    blocs: [
      {
        type: "cartes",
        titre: "Composition (à annoncer)",
        cartes: [
          { etiquette: "Présidence", titre: "Un·e cinéaste", texte: "Réalisateur·ice de courts et de longs métrages." },
          { etiquette: "Jury", titre: "Un·e comédien·ne", texte: "Vu·e au cinéma et sur les planches." },
          { etiquette: "Jury", titre: "Un·e programmateur·ice", texte: "D'un festival ou d'une salle partenaire." },
          { etiquette: "Jury", titre: "Un·e technicien·ne", texte: "Montage, image ou son." },
          { etiquette: "Jury", titre: "Un·e spectateur·ice", texte: "Tiré·e au sort parmi les détenteur·ices du Pass Le Grand Détours." },
        ],
      },
      {
        type: "texte",
        titre: "Et le prix du public ?",
        paragraphes: ["À chaque séance, vous votez pour votre film préféré avec votre bulletin. Le film le mieux noté sur l'ensemble du festival reçoit le prix du public."],
      },
    ],
  },

  // ---------- hors les murs ----------
  "/hors-les-murs": {
    surtitre: "Toute l'année",
    titre: "Hors les murs",
    chapo: "Moteur… action ! Offrez à votre public les meilleurs courts métrages. Il vous suffit de fournir une salle et… chut, la séance va démarrer.",
    couleur: "bleu",
    blocs: [
      {
        type: "imageTexte",
        image: "/photos/table-ronde.jpg",
        alt: "Rencontre avec le public",
        titre: "Une séance clé en main",
        paragraphes: [
          "Communes, médiathèques, associations, comités d'entreprise : Détours vient chez vous avec une séance de courts métrages.",
          "On s'occupe de tout : le choix des films, les droits de diffusion, l'image et le son. Projet soutenu par la Région et le Pays Tolosan.",
        ],
        couleur: "bleu",
      },
    ],
  },
  "/hors-les-murs/catalogue": {
    surtitre: "Hors les murs",
    titre: "Le catalogue",
    chapo: "Choisissez une de nos séances thématiques ou contactez-nous pour en composer une sur mesure.",
    couleur: "bleu",
    blocs: [
      {
        type: "cartes",
        cartes: [
          { etiquette: "Thématique", titre: "Environnement", texte: "Des films pour regarder la planète autrement, et en débattre." },
          { etiquette: "Thématique", titre: "Biodiversité", texte: "Insectes, forêts, océans : le vivant en courts métrages." },
          { etiquette: "Thématique", titre: "Les droits de l'enfant", texte: "Une séance construite avec l'Unicef, pour petits et grands." },
          { etiquette: "Thématique", titre: "Polar", texte: "Suspense, enquêtes et fausses pistes. Frissons garantis." },
          { etiquette: "Thématique", titre: "Voir avec les oreilles", texte: "Une séance où le son raconte autant que l'image." },
          { etiquette: "Thématique", titre: "Mots de mémoire", texte: "La guerre de 14-18 racontée par le court métrage." },
          { etiquette: "Sur mesure", titre: "Votre séance", texte: "Un thème, un public, une durée : on compose la séance avec vous.", href: "/hors-les-murs/contact" },
        ],
      },
    ],
  },
  "/hors-les-murs/prix": {
    surtitre: "Hors les murs",
    titre: "Les prix",
    chapo: "Tarifs indicatifs pour une séance d'environ 1h30, droits de diffusion et matériel compris. Devis sur demande.",
    couleur: "bleu",
    blocs: [
      {
        type: "cartes",
        cartes: [
          { etiquette: "Séance thématique", titre: "À partir de 250 €", texte: "Une séance du catalogue, avec projection et présentation par un·e bénévole." },
          { etiquette: "Séance sur mesure", titre: "Sur devis", texte: "Programmation construite avec vous, selon votre thème et votre public." },
          { etiquette: "Avec intervenant·e", titre: "+ 80 €", texte: "Un·e spécialiste du thème pour animer le débat après les films." },
        ],
      },
    ],
  },
  "/hors-les-murs/contact": {
    surtitre: "Hors les murs",
    titre: "Organiser une séance",
    chapo: "Dites-nous qui vous êtes, la date et le public visés : on revient vers vous rapidement.",
    couleur: "bleu",
    blocs: [{ type: "contact", titre: "Votre demande", texte: "Réponse sous une semaine.", sujets: ["Séance thématique", "Séance sur mesure", "Autre"] }],
  },

  // ---------- scolaires ----------
  "/scolaires": {
    surtitre: "Le cinéma dès l'école",
    titre: "Scolaires",
    chapo: "Depuis plus de 25 ans, Détours se déplace dans les écoles et les collèges. Plus de 14 000 élèves ont déjà découvert le court métrage avec nous.",
    couleur: "lilas",
    blocs: [
      {
        type: "imageTexte",
        image: "/photos/film-animation.jpg",
        alt: "Image d'un film d'animation",
        titre: "Une séance, un débat",
        paragraphes: [
          "Chaque séance tourne autour d'un thème. Un·e intervenant·e spécialiste du sujet accompagne les élèves, encourage les questions et lance le débat.",
          "Deux programmes : élémentaire (cycles 2 et 3) et collège (6e et 5e).",
        ],
        couleur: "lilas",
      },
    ],
  },
  "/scolaires/theme": {
    surtitre: "Scolaires · 2026",
    titre: "Vivre ensemble",
    chapo: "Dès le plus jeune âge, les enfants découvrent la diversité des autres, leurs besoins, leurs émotions et leurs façons d'être. Apprendre le vivre-ensemble est essentiel pour construire une société harmonieuse.",
    couleur: "lilas",
    blocs: [
      {
        type: "cartes",
        titre: "Les films de la séance",
        cartes: [
          { etiquette: "Norvège · 17'", titre: "Théodore s'attire des ennuis", texte: "Pour échapper à un garçon qui les persécute, deux enfants se réfugient chez un peintre fou capable de donner vie aux dessins." },
          { etiquette: "France · 9'", titre: "La légende du colibri", texte: "Dans la forêt amazonienne en feu, un petit colibri s'efforce de combattre l'incendie." },
          { etiquette: "Canada · 5'", titre: "L'orange", texte: "Des écoliers découvrent que l'un d'entre eux ne mange pas à sa faim." },
          { etiquette: "France · 11'", titre: "Cœur fondant", texte: "Pour partager son cœur fondant avec son ami, Annie la taupe traverse une forêt hantée par un géant barbu." },
          { etiquette: "Belgique · 4'", titre: "Une maison à partager", texte: "Seul dans sa grande maison, René-Claude décide qu'il est temps de la partager." },
          { etiquette: "Hongrie · 4'", titre: "Léo et Fred", texte: "Léo ne sait pas lire et fait semblant d'avoir reçu une mauvaise nouvelle pour le cacher." },
        ],
      },
    ],
  },
  "/scolaires/prix": {
    surtitre: "Scolaires",
    titre: "Tarifs",
    chapo: "Des tarifs pensés pour les budgets des écoles. Tarifs provisoires.",
    couleur: "lilas",
    blocs: [
      {
        type: "cartes",
        cartes: [
          { etiquette: "Par élève", titre: "3 €", texte: "Séance d'environ 1h avec débat, dans votre établissement ou au cinéma Le Ventura." },
          { etiquette: "Accompagnateur·ices", titre: "Gratuit", texte: "Pour les enseignant·es et les parents accompagnateurs." },
          { etiquette: "Minimum", titre: "2 classes", texte: "Pour une séance dans votre établissement." },
        ],
      },
    ],
  },
  "/scolaires/contact": {
    surtitre: "Scolaires",
    titre: "Réserver une séance",
    chapo: "Indiquez votre établissement, le niveau et le nombre de classes. Nous vous recontactons pour fixer la date.",
    couleur: "lilas",
    blocs: [{ type: "contact", titre: "Votre réservation", texte: "Les séances ont lieu de mars à mai.", sujets: ["Élémentaire (cycles 2 et 3)", "Collège (6e et 5e)", "Autre"] }],
  },

  // ---------- association ----------
  "/association": {
    surtitre: "Depuis 30 ans",
    titre: "L'association",
    chapo: "Une association de bénévoles qui œuvre pour la promotion du court métrage, portée par le Foyer Rural de Saint-Geniès-Bellevue.",
    couleur: "noir",
    blocs: [{ type: "chiffres" }],
  },
  "/association/qui-sommes-nous": {
    surtitre: "L'association",
    titre: "Qui sommes-nous",
    chapo: "Passionné·es de cinéma, et tout particulièrement du format court. Notre but n'est pas de faire des bénéfices pour rouler en limousine : c'est de vous faire découvrir des films.",
    couleur: "noir",
    blocs: [
      {
        type: "liste",
        titre: "Nos valeurs",
        items: [
          { titre: "Découvrir", texte: "Montrer des films qu'on ne voit nulle part ailleurs, venus du monde entier." },
          { titre: "Partager", texte: "Des tarifs accessibles, une séance gratuite en plein air, des débats après les films." },
          { titre: "Transmettre", texte: "Faire aimer le cinéma aux enfants, dès l'école." },
          { titre: "Faire ensemble", texte: "Tout est fait par des bénévoles : sélection, décor, buvette, technique." },
        ],
      },
      { type: "chiffres" },
    ],
  },
  "/association/histoire": {
    surtitre: "L'association",
    titre: "L'histoire",
    chapo: "Trente ans de courts métrages à Saint-Geniès-Bellevue. Dates provisoires, à compléter par l'équipe.",
    couleur: "noir",
    blocs: [
      {
        type: "liste",
        items: [
          { titre: "Fin des années 1990", texte: "Quelques passionné·es du Foyer Rural lancent une première soirée de courts métrages au village." },
          { titre: "Années 2000", texte: "La soirée devient un festival sur plusieurs jours, et s'ouvre aux films étrangers." },
          { titre: "Années 2010", texte: "Lancement des séances scolaires puis de Détours Hors les murs, soutenu par la Région et le Pays Tolosan." },
          { titre: "2026", texte: "29e édition au cinéma Le Ventura, avec dix séances et une nuit en plein air." },
          { titre: "2027", texte: `${edition.numero}e édition, ${edition.dates.toLowerCase()}.` },
        ],
      },
    ],
  },
  "/association/equipe": {
    surtitre: "L'association",
    titre: "L'équipe",
    chapo: "Une vingtaine de bénévoles font vivre le festival toute l'année.",
    couleur: "noir",
    blocs: [
      {
        type: "cartes",
        cartes: [
          { etiquette: "Coordination", titre: "Coordination du projet", texte: "Fait tourner la machine, du premier visionnage à la clôture." },
          { etiquette: "Programmation", titre: "Comité de sélection", texte: "Regarde, note et débat de plus de 1 000 films par an." },
          { etiquette: "Scolaires", titre: "Séances scolaires et médiathèques", texte: "Construit les séances avec les écoles." },
          { etiquette: "Communication", titre: "Communication et presse", texte: "Affiches, réseaux sociaux, relations presse." },
          { etiquette: "Finances", titre: "Administration et finances", texte: "Budgets, subventions, partenariats." },
          { etiquette: "Décor", titre: "Plasticien·nes et décorateur·ices", texte: "Transforment le cinéma et le parvis chaque année." },
          { etiquette: "Technique", titre: "Direction technique", texte: "Projection, son, lumière, plein air." },
        ],
      },
    ],
  },
  "/association/faq": {
    surtitre: "L'association",
    titre: "Questions fréquentes",
    chapo: "Vous ne trouvez pas votre réponse ? Écrivez-nous.",
    couleur: "noir",
    blocs: [
      {
        type: "faq",
        questions: [
          { q: "Où ont lieu les séances ?", r: `Au ${edition.salle}, à ${edition.lieu}, près de Toulouse. La séance plein air du vendredi a lieu dans le parc du château.` },
          { q: "Faut-il réserver ?", r: "Les pass se réservent en ligne. Les places à l'unité s'achètent sur place, dans la limite des places disponibles." },
          { q: "Les séances sont-elles pour les enfants ?", r: "La séance Courtissimo du samedi matin est faite pour toute la famille. Les autres séances s'adressent plutôt aux adultes et aux ados." },
          { q: "Que se passe-t-il s'il pleut pour le plein air ?", r: "La séance est rapatriée dans la salle du cinéma." },
          { q: "Comment devenir bénévole ?", r: "Écrivez-nous via la page contact : on cherche toujours des bras pour la buvette, le décor, l'accueil… et des yeux pour la sélection !" },
          { q: "Comment soumettre mon film ?", r: "Via le formulaire en ligne de la rubrique Compétition, du 1er août au 28 février. Fiction, animation ou expérimental, 25 minutes maximum." },
        ],
      },
    ],
  },
  "/association/editions-passees": {
    surtitre: "L'association",
    titre: "Éditions passées",
    chapo: "Retour en images sur les éditions précédentes.",
    couleur: "noir",
    blocs: [
      {
        type: "galerie",
        images: [
          { src: "/insta/salle-pleine.jpg", alt: "La salle du Ventura pleine", legende: "Une belle soirée de cinéma" },
          { src: "/insta/public-plein-air.jpg", alt: "Le public en plein air", legende: "Le village du festival" },
          { src: "/insta/concert.jpg", alt: "Un concert avant la séance", legende: "Concert avant séance" },
          { src: "/insta/salle-ecran.jpg", alt: "L'écran du Ventura", legende: "En salle" },
          { src: "/insta/stand.jpg", alt: "Le stand du festival", legende: "L'accueil" },
          { src: "/insta/buvette.jpg", alt: "La buvette", legende: "La buvette" },
          { src: "/photos/village.jpg", alt: "Le village du festival", legende: "Le village, 2026" },
          { src: "/photos/table-ronde.jpg", alt: "Table ronde", legende: "La table ronde, 2026" },
          { src: "/photos/plein-air-chateau.jpg", alt: "Le parc du château la nuit", legende: "Plein air au château" },
        ],
      },
      {
        type: "cartes",
        titre: "Quelques films marquants",
        cartes: [
          { etiquette: "France · 2023", titre: "Code Rose", texte: "Projeté lors d'une édition précédente." },
          { etiquette: "Algérie · 2023", titre: "Boussa", texte: "Projeté lors d'une édition précédente." },
          { etiquette: "France · 2022", titre: "Tondex", texte: "Projeté lors d'une édition précédente." },
        ],
      },
    ],
  },
  "/association/contact": {
    surtitre: "L'association",
    titre: "Contact, presse & partenaires",
    chapo: "Une question, une demande presse, une envie de nous soutenir ? Écrivez-nous.",
    couleur: "noir",
    blocs: [
      { type: "contact", titre: "Nous écrire", texte: "Réponse sous quelques jours (on est bénévoles !).", sujets: contactSujets },
      {
        type: "cartes",
        titre: "Ils nous soutiennent",
        cartes: [
          { titre: "Région Occitanie", texte: "Soutien à Détours Hors les murs." },
          { titre: "Pays Tolosan", texte: "Soutien à Détours Hors les murs." },
          { titre: "Communauté de communes des Coteaux Bellevue", texte: "Partenaire du festival." },
          { titre: "Foyer Rural de Saint-Geniès-Bellevue", texte: "Association porteuse du festival." },
        ],
      },
    ],
  },

  // ---------- légal ----------
  "/mentions-legales": {
    surtitre: "Informations",
    titre: "Mentions légales",
    chapo: "Texte provisoire, à faire valider par l'association.",
    couleur: "noir",
    blocs: [
      { type: "texte", titre: "Éditeur", paragraphes: ["Foyer Rural de Saint-Geniès-Bellevue, association loi 1901, organisatrice du festival Détours en Cinécourt."] },
      { type: "texte", titre: "Hébergement", paragraphes: ["À compléter selon l'hébergeur choisi."] },
      { type: "texte", titre: "Propriété intellectuelle", paragraphes: ["Les logos, textes et photos sont la propriété de l'association. Les images des films restent la propriété de leurs auteur·ices."] },
    ],
  },
  "/cgv": {
    surtitre: "Informations",
    titre: "Conditions générales de vente",
    chapo: "Texte provisoire, à faire valider par l'association.",
    couleur: "noir",
    blocs: [
      { type: "texte", titre: "Billetterie", paragraphes: ["Les pass sont vendus via HelloAsso. Les places à l'unité sont vendues sur place le jour de la séance."] },
      { type: "texte", titre: "Remboursement", paragraphes: ["Les pass ne sont pas remboursables, sauf annulation du festival par l'association."] },
    ],
  },
  "/rgpd": {
    surtitre: "Informations",
    titre: "Données personnelles",
    chapo: "Texte provisoire, à faire valider par l'association.",
    couleur: "noir",
    blocs: [
      { type: "texte", titre: "Ce que nous collectons", paragraphes: ["Les informations envoyées via les formulaires (nom, e-mail, message) servent uniquement à vous répondre."] },
      { type: "texte", titre: "Vos droits", paragraphes: ["Vous pouvez demander l'accès, la correction ou la suppression de vos données en nous écrivant via la page contact."] },
    ],
  },
};
