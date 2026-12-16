// Fonds de carte et documents redessinés, repris de l'appli Mes BEX (décembre 2026).
// Coordonnées dans le cadre du fond (largeur × hauteur).
window.FONDS = window.FONDS || {};
window.DOCUMENTS = window.DOCUMENTS || {};
window.FONDS["asie-orientale"] = {
 "id": "asie-orientale",
 "largeur": 600,
 "hauteur": 520,
 "couleur": "mer",
 "formes": [
  {
   "nature": "terre",
   "nom": "Continent asiatique",
   "d": "M0,0 L414,0 L414,29 L412,60 L410,90 L408,114 L395,120 L382,110 L380,86 L366,70 L360,58 L346,62 L335,56 L300,58 L272,69 L280,85 L288,92 L330,87 L318,96 L305,102 L306,138 L326,158 L320,166 L324,174 L314,195 L300,218 L276,236 L260,248 L240,256 L230,261 L214,262 L196,272 L180,282 L168,276 L156,270 L140,279 L156,310 L162,334 L170,380 L144,397 L118,419 L104,407 L96,395 L80,380 L66,362 L59,373 L50,396 L67,439 L86,452 L100,479 L112,501 L104,506 L86,492 L75,483 L64,455 L41,426 L43,402 L31,328 L0,334 Z"
  },
  {
   "nature": "terre",
   "nom": "Sumatra",
   "d": "M0,452 L4,452 L44,474 L72,494 L100,512 L106,520 L0,520 Z"
  },
  {
   "nature": "terre",
   "nom": "Bornéo",
   "d": "M170,520 L174,500 L216,471 L246,454 L264,437 L288,460 L276,506 L270,520 Z"
  },
  {
   "nature": "terre",
   "nom": "Philippines (Luçon)",
   "d": "M305,305 L318,300 L325,330 L320,350 L330,365 L318,372 L305,345 L300,320 Z"
  },
  {
   "nature": "terre",
   "nom": "Philippines (Mindanao)",
   "d": "M330,412 L360,405 L372,425 L360,448 L335,440 Z"
  },
  {
   "nature": "terre",
   "nom": "Taïwan",
   "d": "M318,228 L324,240 L314,265 L304,250 L308,236 Z"
  },
  {
   "nature": "terre",
   "nom": "Hainan",
   "d": "M165,290 L190,288 L192,300 L175,309 Z"
  },
  {
   "nature": "terre",
   "nom": "Honshu",
   "d": "M432,126 L456,128 L486,124 L520,118 L536,110 L550,105 L556,80 L560,45 L546,40 L528,78 L504,90 L470,104 L440,114 Z"
  },
  {
   "nature": "terre",
   "nom": "Kyushu",
   "d": "M420,130 L440,128 L444,150 L430,162 L416,150 Z"
  },
  {
   "nature": "terre",
   "nom": "Shikoku",
   "d": "M450,128 L482,126 L478,140 L456,140 Z"
  },
  {
   "nature": "terre",
   "nom": "Hokkaido",
   "d": "M548,38 L570,25 L600,10 L600,0 L560,0 L550,15 Z"
  },
  {
   "nature": "riviere",
   "nom": "Yangzi",
   "d": "M60,190 C100,170 138,178 180,175 S232,166 260,160 S300,150 318,156"
  },
  {
   "nature": "riviere",
   "nom": "Xi Jiang",
   "d": "M150,232 C175,236 195,240 214,247"
  }
 ],
 "etiquettes": [
  {
   "genre": "mer",
   "x": 168,
   "y": 446,
   "texte": "Mer de Chine méridionale"
  },
  {
   "genre": "mer",
   "x": 440,
   "y": 300,
   "texte": "Océan Pacifique"
  },
  {
   "genre": "mer",
   "x": 345,
   "y": 215,
   "texte": "Mer de Chine orientale"
  },
  {
   "genre": "mer",
   "x": 6,
   "y": 400,
   "texte": "Océan Indien"
  },
  {
   "genre": "pays",
   "x": 150,
   "y": 130,
   "texte": "CHINE"
  },
  {
   "genre": "pays",
   "x": 488,
   "y": 100,
   "texte": "JAPON"
  },
  {
   "genre": "pays",
   "x": 96,
   "y": 330,
   "texte": "VIETNAM"
  },
  {
   "genre": "pays",
   "x": 186,
   "y": 500,
   "texte": "INDONÉSIE"
  }
 ]
};
window.DOCUMENTS["asie-facade"] = {
 "id": "asie-facade",
 "fond": "asie-orientale",
 "titre": "La façade maritime d'Asie orientale",
 "source": "D'après Géoconfluences, avril 2021 · carte redessinée",
 "couleur_ports": "bleu",
 "echelle_ports": 3.4,
 "elements": [
  {
   "type": "surface",
   "style": "arriere-pays",
   "d": "M262,64 L300,60 L330,88 L304,104 L304,138 L322,158 L318,168 L320,176 L312,195 L298,216 L274,234 L258,246 L238,254 L214,258 L192,262 L176,236 L188,200 L176,150 L200,108 L232,80 Z"
  },
  {
   "type": "trait",
   "style": "voie-navigable",
   "d": "M60,190 C100,170 138,178 180,175 S232,166 260,160 S300,150 318,156"
  },
  {
   "type": "trait",
   "style": "voie-navigable",
   "d": "M150,232 C175,236 195,240 214,247"
  },
  {
   "type": "texte",
   "x": 66,
   "y": 206,
   "texte": "Yangzijiang"
  },
  {
   "type": "repere",
   "id": "yangzijiang",
   "nom": "Yangzijiang",
   "x": 190,
   "y": 172,
   "rayon": 30,
   "ligne": [
    [
     60,
     190
    ],
    [
     100,
     176
    ],
    [
     138,
     178
    ],
    [
     180,
     175
    ],
    [
     232,
     166
    ],
    [
     260,
     160
    ],
    [
     300,
     152
    ],
    [
     318,
     156
    ]
   ]
  },
  {
   "type": "trait",
   "style": "axe-routier",
   "d": "M300,100 L230,74"
  },
  {
   "type": "trait",
   "style": "axe-routier",
   "d": "M312,160 L232,196"
  },
  {
   "type": "trait",
   "style": "axe-routier",
   "d": "M216,250 L160,252"
  },
  {
   "type": "trait",
   "style": "axe-routier",
   "d": "M404,108 L396,48"
  },
  {
   "type": "trait",
   "style": "axe-routier",
   "d": "M70,462 L56,420"
  },
  {
   "type": "surface",
   "style": "piraterie",
   "d": "M34,478 a28,18 0 1,0 56,0 a28,18 0 1,0 -56,0 Z"
  },
  {
   "type": "surface",
   "style": "piraterie",
   "d": "M236,392 a36,26 0 1,0 72,0 a36,26 0 1,0 -72,0 Z"
  },
  {
   "type": "trait",
   "style": "route-mondiale",
   "d": "M0,440 C30,455 70,482 104,509 C122,514 138,488 150,455 S180,392 196,360 S232,296 252,272 S278,248 290,236 S312,206 330,192 S348,172 365,168 S430,172 460,168 S545,148 600,140"
  },
  {
   "type": "trait",
   "style": "route-mondiale",
   "d": "M330,192 C350,160 380,140 404,126"
  },
  {
   "type": "texte",
   "categorie": "passage",
   "classe": "d-nom-passage",
   "x": 4,
   "y": 438,
   "texte": "Détroit de Malacca"
  },
  {
   "type": "passage",
   "d": "M47,476 L63,456 M54,481 L70,461"
  },
  {
   "type": "cadre",
   "x": 140,
   "y": 130,
   "texte": "CHINE"
  },
  {
   "type": "cadre",
   "x": 340,
   "y": 34,
   "texte": "CORÉE DU SUD"
  },
  {
   "type": "cadre",
   "x": 480,
   "y": 100,
   "texte": "JAPON"
  },
  {
   "type": "cadre",
   "x": 328,
   "y": 252,
   "texte": "TAÏWAN"
  },
  {
   "type": "port",
   "id": "shanghai",
   "nom": "Shanghai",
   "x": 318,
   "y": 159,
   "evp": 43,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "singapour",
   "nom": "Singapour",
   "x": 106,
   "y": 503,
   "evp": 37,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "ningbo",
   "nom": "Ningbo",
   "x": 322,
   "y": 180,
   "evp": 27,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "shenzhen",
   "nom": "Shenzhen",
   "x": 242,
   "y": 256,
   "evp": 26,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "guangzhou",
   "nom": "Guangzhou",
   "x": 214,
   "y": 247,
   "evp": 23,
   "cote": "g"
  },
  {
   "type": "port",
   "id": "busan",
   "nom": "Busan",
   "x": 408,
   "y": 116,
   "evp": 22,
   "cote": "b"
  },
  {
   "type": "port",
   "id": "qingdao",
   "nom": "Qingdao",
   "x": 305,
   "y": 102,
   "evp": 21,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "hong-kong",
   "nom": "Hong Kong",
   "x": 232,
   "y": 272,
   "evp": 18,
   "cote": "b"
  },
  {
   "type": "port",
   "id": "tianjin",
   "nom": "Tianjin",
   "x": 274,
   "y": 70,
   "evp": 17,
   "cote": "g"
  },
  {
   "type": "port",
   "id": "port-kelang",
   "nom": "Port Kelang",
   "x": 70,
   "y": 466,
   "evp": 13,
   "cote": "h"
  },
  {
   "type": "port",
   "id": "xiamen",
   "nom": "Xiamen",
   "x": 278,
   "y": 234,
   "evp": 11,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "kaohsiung",
   "nom": "Kaohsiung",
   "x": 310,
   "y": 262,
   "evp": 10,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "dalian",
   "nom": "Dalian",
   "x": 346,
   "y": 64,
   "evp": 9,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "tanjung-pelepas",
   "nom": "Tanjung Pelepas",
   "etiquette": "T. Pelepas",
   "x": 96,
   "y": 498,
   "evp": 9,
   "cote": "g"
  },
  {
   "type": "port",
   "id": "laem-chabang",
   "nom": "Laem Chabang",
   "x": 66,
   "y": 368,
   "evp": 8,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "ho-chi-minh",
   "nom": "Hô Chi Minh-Ville",
   "x": 128,
   "y": 408,
   "evp": 7,
   "cote": "d"
  },
  {
   "type": "port",
   "id": "yokohama",
   "nom": "Tokyo-Yokohama",
   "x": 536,
   "y": 108,
   "evp": 7,
   "cote": "b"
  }
 ],
 "legende": {
  "note": "1. EVP (équivalent vingt pieds) : le volume d'un conteneur de 6,1 mètres.",
  "parties": [
   {
    "titre": "1. Une façade maritime dynamique",
    "items": [
     {
      "id": "trafic",
      "symbole": "ports",
      "valeurs": [
       43,
       23,
       15,
       9
      ],
      "texte": "Trafic des ports (conteneurs par an, en millions d'EVP¹)"
     },
     {
      "id": "route",
      "symbole": "route-mondiale",
      "texte": "Principale route maritime mondiale"
     },
     {
      "id": "passage",
      "symbole": "passage",
      "texte": "Passage stratégique"
     },
     {
      "id": "puissance",
      "symbole": "cadre",
      "texte": "Puissance maritime"
     },
     {
      "id": "piraterie",
      "symbole": "piraterie",
      "texte": "Zone de piraterie"
     }
    ]
   },
   {
    "titre": "2. Un vaste arrière-pays",
    "items": [
     {
      "id": "arriere-pays",
      "symbole": "arriere-pays",
      "texte": "Principal arrière-pays (hinterland)"
     },
     {
      "id": "voie-navigable",
      "symbole": "voie-navigable",
      "texte": "Voie navigable majeure"
     },
     {
      "id": "axe-routier",
      "symbole": "axe-routier",
      "texte": "Grands axes routiers"
     }
    ]
   }
  ]
 }
};
