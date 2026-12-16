// BEX 4 de 4e — Je réalise un croquis de synthèse — exercice modèle : l'Asie orientale.
// Source : Google Doc « BEX4_Je_realise_un_croquis_de_synthese_4e » (Drive du professeur).
// Les notes entre « » reprennent les pensées à voix haute du Doc, mot pour mot.
// Les notes sans guillemets sont des repères ajoutés pour l'outil.
//
// Chaque étape ne donne que ce qui CHANGE : l'outil cumule les étapes précédentes,
// donc reculer ou sauter donne toujours le même écran.

window.MODELAGES = window.MODELAGES || {};
window.MODELAGES["bex4-4e"] = {
  titre: "BEX 4 — Je réalise un croquis de synthèse",
  niveau: "4e · G1 Littoraux et mers",
  devise: "Représenter, c'est choisir : ce qu'un croquis retient est commandé par la question posée, jamais par ce qui tient sur la feuille.",
  exercice: "Exercice modèle — L'Asie orientale",

  methode: {
    moyen: "Quinze Flamants Partent Hiverner en Tunisie",
    lettres: [
      { l: "Q", nom: "Question", texte: "Je relis la question. Je garde seulement ce qui y répond." },
      { l: "F", nom: "Figuré", texte: "Je choisis un figuré pour chaque élément : un point pour un lieu, une ligne ou une flèche pour un trajet, une surface pour une zone." },
      { l: "P", nom: "Placer", texte: "Je place chaque élément sur le fond de carte et j'écris le nom des lieux." },
      { l: "H", nom: "Hiérarchiser", texte: "Plus un élément compte, plus son figuré est gros." },
      { l: "T", nom: "Titre", texte: "J'écris un titre qui répond à la question." },
    ],
  },

  // Les **…** sont les mots-clés soulignés au Stabilo.
  question: "**Pourquoi** la façade maritime d'Asie orientale est-elle **au cœur des échanges maritimes mondiaux** ?",

  consignes: [
    "Dans la légende, dessine un figuré pour chaque élément. Plus l'élément compte, plus son figuré est gros.",
    "Place chaque élément sur le fond de carte et écris le nom des lieux de la légende.",
    "Écris un titre qui répond à la question.",
  ],

  vocabulaire: [
    ["façade maritime", "littoral où se suivent de grands ports ouverts sur le monde"],
    ["conteneur", "grande boîte en métal qui transporte les marchandises sur les navires"],
    ["EVP", "unité qui compte les conteneurs (1 EVP = un conteneur de 6 mètres)"],
    ["passage stratégique", "passage étroit entre deux terres, très fréquenté par les navires"],
    ["arrière-pays", "territoire à l'intérieur des terres relié au port"],
    ["piraterie", "attaque de navires en mer pour voler ou prendre des otages"],
  ],

  fond: "asie-orientale",
  document: "asie-facade",
  source: "Carte, d'après Géoconfluences, avril 2021, reproduite dans un manuel de 4e.",

  // Le tri (Q) : les lignes de la légende du document.
  garde: ["trafic", "route", "passage"],
  laisse: ["piraterie", "arriere-pays", "voie-navigable", "axe-routier", "puissance"],

  // Les figurés de mon croquis (coordonnées du fond, 600 × 520).
  croquis: [
    { id: "shanghai", type: "port", nom: "Shanghai", x: 318, y: 159, cote: "d", taille: "grand" },
    { id: "singapour", type: "port", nom: "Singapour", x: 106, y: 503, cote: "g", taille: "grand" },
    { id: "ningbo", type: "port", nom: "Ningbo", x: 322, y: 180, cote: "d", taille: "moyen" },
    { id: "qingdao", type: "port", nom: "Qingdao", x: 305, y: 102, cote: "d", taille: "moyen" },
    { id: "busan", type: "port", nom: "Busan", x: 408, y: 116, cote: "b", taille: "moyen" },
    { id: "guangzhou", type: "port", nom: "Guangzhou", x: 214, y: 247, cote: "g", taille: "moyen" },
    { id: "shenzhen", type: "port", nom: "Shenzhen", x: 242, y: 256, cote: "d", taille: "moyen" },
    { id: "route", type: "route",
      d: "M8,444 C30,455 70,482 104,509 C122,514 138,488 150,455 S180,392 196,360 S232,296 252,272 S278,248 290,236 S312,206 330,192 S348,172 365,168 S430,172 460,168 S545,148 592,141" },
    { id: "malacca", type: "passage", nom: "Détroit de Malacca", d: "M47,476 L63,456 M54,481 L70,461", nomX: 36, nomY: 446 },
  ],

  // La légende de mon croquis (corrigé du Doc).
  maLegende: [
    { id: "port", symbole: "port", texte: "Port à conteneurs" },
    { id: "port-grand", symbole: "port-grand", texte: "Très grand port à conteneurs" },
    { id: "port-moyen", symbole: "port", texte: "Grand port à conteneurs" },
    { id: "route", symbole: "route", texte: "Principale route maritime mondiale" },
    { id: "route-double", symbole: "route-double", texte: "Principale route maritime mondiale" },
    { id: "passage", symbole: "passage", texte: "Passage stratégique" },
  ],

  titres: {
    faible: "Carte de l'Asie orientale",
    bon: "L'Asie orientale, au cœur des échanges mondiaux : de très grands ports sur la principale route maritime",
  },

  criteres: [
    ["Sélection", "Le croquis montre seulement des éléments qui répondent à la question."],
    ["Figurés", "Chaque élément a un figuré adapté (point, ligne, surface), le même sur le croquis et dans la légende."],
    ["Placement", "Chaque figuré est au bon endroit et les lieux sont nommés."],
    ["Hiérarchie", "Les éléments qui comptent le plus ont les figurés les plus gros."],
    ["Titre", "Le titre répond à la question."],
  ],

  // ------------------------------------------------------------------ Le déroulé
  // Clés d'état (cumulées d'une étape à l'autre) :
  //   ecran : "ouverture" | "carte" | "atoi"
  //   lettre : Q F P H T            questionSeule : la question seule au centre
  //   souligne : mots-clés au Stabilo
  //   doc : "plein" | "fantome" | "aucun"      legDoc / legMoi : panneaux de légende
  //   vocab : bandeau de vocabulaire           projecteur : [x, y, rayon] ou null
  //   pulse : ids qui pulsent                  tri : "aucun" | "garde" | "laisse"
  //   portsCaches : masquer les petits ports du document
  //   maLegende : ids visibles                 croquis : ids posés
  //   noms : noms écrits                       titre : null | "faible" | "barre" | "bon"
  //   focusTrafic : met en valeur la ligne « trafic » de la légende du document
  //   rappelQuestion : la question clignote doucement pour y revenir
  etapes: [
    { set: { ecran: "ouverture" },
      note: "Présenter la BEX 4 et les 5 étapes. Je fais le croquis devant vous, vous regardez et vous écoutez. Ensuite, c'est à vous." },

    { set: { ecran: "carte", lettre: "Q", questionSeule: true, doc: "aucun" },
      note: "Étape 1 (Q) : je relis la question et je trie." },
    { set: { souligne: true },
      note: "« La question demande pourquoi l'Asie orientale est au cœur des échanges mondiaux. »" },
    { set: { questionSeule: false, doc: "plein", legDoc: true, vocab: true },
      note: "« Je cherche donc ce qui relie cette région au reste du monde : les ports et la route maritime. »" },
    { set: { vocab: false, projecteur: [272, 400, 80], pulse: ["piraterie"] },
      note: "« Le document montre aussi la piraterie, l'arrière-pays, les routes et les fleuves. Ils sont vrais, mais ils ne répondent pas à cette question… »" },
    { set: { projecteur: null, pulse: [], tri: "garde" },
      note: "Je garde : les très grands ports à conteneurs, la principale route maritime mondiale, le détroit de Malacca." },
    { set: { tri: "laisse" },
      note: "« …je les laisse de côté. »" },

    { set: { lettre: "F", legMoi: true, maLegende: ["port"], projecteur: [318, 159, 46] },
      note: "Consigne 1 — Étapes 2 et 4 (F et H). « Un port est un lieu : je prends un point, ici un carré bleu. »" },
    { set: { projecteur: null, maLegende: ["port", "route"] },
      note: "« La route est un trajet : je prends une ligne… »" },
    { set: { maLegende: ["port", "route-double"] },
      note: "« …avec une flèche à chaque bout, car les navires vont dans les deux sens. »" },
    { set: { maLegende: ["port", "route-double", "passage"], projecteur: [60, 470, 52] },
      note: "« Le détroit est un passage étroit : je prends deux traits rouges qui le barrent. »" },

    { set: { lettre: "H", projecteur: null, pulse: ["shanghai", "singapour"], focusTrafic: true },
      note: "« Je compare les carrés du document avec la légende. Shanghai et Singapour ont les plus gros carrés : ils reçoivent mon plus gros carré. »" },
    { set: { pulse: ["ningbo", "shenzhen", "guangzhou", "busan", "qingdao"], maLegende: ["port-grand", "port-moyen", "route-double", "passage"] },
      note: "« Ningbo, Shenzhen, Guangzhou, Busan et Qingdao ont un carré proche de 23 : ils reçoivent un carré moyen. »" },
    { set: { pulse: [], portsCaches: true, focusTrafic: false },
      note: "« Les plus petits ports ne changent pas la réponse : je ne les garde pas. »" },

    { set: { lettre: "P", doc: "fantome", legDoc: false, croquis: ["shanghai", "singapour"] },
      note: "Consigne 2 — Étape 3 (P). « Je place chaque port en suivant la côte du document : Shanghai au débouché du grand fleuve, Singapour à la pointe sud de la péninsule. »" },
    { set: { croquis: ["shanghai", "singapour", "ningbo", "qingdao", "busan", "guangzhou", "shenzhen"] },
      note: "Les grands ports : chacun sur la côte, au même endroit que dans le document." },
    { set: { croquis: ["shanghai", "singapour", "ningbo", "qingdao", "busan", "guangzhou", "shenzhen", "route"] },
      note: "« Je trace la route sur la mer, au plus près des ports, jamais sur la terre. »" },
    { set: { croquis: ["shanghai", "singapour", "ningbo", "qingdao", "busan", "guangzhou", "shenzhen", "route", "malacca"] },
      note: "Le détroit de Malacca : deux traits rouges qui barrent le passage." },
    { set: { noms: true, doc: "aucun" },
      note: "« J'écris le nom des ports et du détroit à côté de leur figuré, à l'horizontale. »" },

    { set: { lettre: "T", titre: "faible" },
      note: "Consigne 3 — Étape 5 (T). « \"Carte de l'Asie orientale\" dit seulement où l'on est. »" },
    { set: { titre: "barre", rappelQuestion: true },
      note: "« La question demande pourquoi : mon titre doit donner la raison… »" },
    { set: { titre: "bon", rappelQuestion: false },
      note: "« …les très grands ports reliés à la grande route maritime. »" },

    { set: { ecran: "atoi" },
      note: "À vous : même document, même question. Critères : sélection, figurés, placement, hiérarchie, titre." },
  ],
};
