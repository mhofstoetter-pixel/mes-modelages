// Mes modelages — le lecteur.
// Une seule action en classe : avancer (ou reculer). L'écran affiché se calcule
// à partir du numéro d'étape seul : reculer ou sauter redonne toujours le même écran.

(function () {
  "use strict";

  const app = document.getElementById("app");
  const voile = document.getElementById("voile");
  const params = new URLSearchParams(location.search);
  const idModelage = params.get("m");
  const M = idModelage && window.MODELAGES && window.MODELAGES[idModelage];

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const surligne = (s) => esc(s).split("**").map((p, i) => (i % 2 ? `<span class="cle">${p}</span>` : p)).join("");

  // ------------------------------------------------------------------ Sommaire
  if (!M) {
    const liens = Object.entries(window.MODELAGES || {})
      .map(([id, m]) => `<a href="?m=${encodeURIComponent(id)}"><b>${esc(m.titre)}</b><span>${esc(m.niveau)} · ${esc(m.exercice)}</span></a>${m.fichePdf ? `<p class="lien-fiche"><a href="${esc(m.fichePdf)}">Fiche élève en PDF</a> · <a href="?m=${encodeURIComponent(id)}&fiche">version imprimable</a>${m.fichePdfAide ? ` · <a href="${esc(m.fichePdfAide)}">Fiche avec aide (figurés dessinés)</a>` : ""}</p>` : ""}`)
      .join("");
    app.innerHTML = `<div class="sommaire">
      <h1>Mes modelages</h1>
      <p>Choisis le modelage à projeter.</p>
      ${liens}
      <div class="aide-touches">
        <kbd>→</kbd> <kbd>Espace</kbd> ou clic : étape suivante · <kbd>←</kbd> : étape précédente · <kbd>Début</kbd> : recommencer<br>
        <kbd>F</kbd> : plein écran · <kbd>N</kbd> : mes notes dans une autre fenêtre · <kbd>B</kbd> : écran noir · <kbd>W</kbd> : écran blanc
      </div>
    </div>`;
    return;
  }

  const FOND = window.FONDS[M.fond];
  const DOC = window.DOCUMENTS[M.document];
  const W = FOND.largeur, H = FOND.hauteur;

  // ------------------------------------------------------------------ État par étape
  const DEFAUT = {
    ecran: "ouverture", lettre: null, questionSeule: false, souligne: false,
    doc: "aucun", legDoc: false, legMoi: false, vocab: false,
    projecteur: null, pulse: [], tri: "aucun", portsCaches: false,
    maLegende: [], croquis: [], noms: false, titre: null,
    focusTrafic: false, rappelQuestion: false, repere: null, atoi: 0,
  };
  const ETATS = [];
  M.etapes.reduce((acc, e) => {
    const s = Object.assign({}, acc, e.set);
    // Les lettres déjà traitées (l'ordre du modelage peut différer de Q·F·P·H·T).
    s.faites = acc.lettre && acc.lettre !== s.lettre ? [...acc.faites, acc.lettre] : acc.faites;
    ETATS.push(s);
    return s;
  }, Object.assign({ faites: [] }, DEFAUT));
  const N = ETATS.length;

  // ------------------------------------------------------------------ Dessin de la carte
  const portsGardes = new Set(M.croquis.filter((c) => c.type === "port").map((c) => c.id));
  const categorie = (el) => {
    if (el.categorie) return el.categorie;
    if (el.type === "port") return "trafic";
    if (el.type === "passage") return "passage";
    if (el.type === "cadre") return "puissance";
    if (el.type === "texte") return "voie-navigable";
    if (el.style === "route-mondiale") return "route";
    return el.style;
  };
  const classesTri = (cat) =>
    (M.laisse.includes(cat) ? " masquable" : "") + (M.garde.includes(cat) ? " gardable" : "");

  function etiquette(x, y, demi, cote, texte, cls, ecart) {
    const e = ecart || 3;
    if (cote === "g") return `<text class="${cls}" x="${x - demi - e}" y="${y + 4}" text-anchor="end">${esc(texte)}</text>`;
    if (cote === "b") return `<text class="${cls}" x="${x}" y="${y + demi + 11 + e}" text-anchor="middle">${esc(texte)}</text>`;
    if (cote === "h") return `<text class="${cls}" x="${x}" y="${y - demi - e - 1}" text-anchor="middle">${esc(texte)}</text>`;
    return `<text class="${cls}" x="${x + demi + e}" y="${y + 4}">${esc(texte)}</text>`;
  }

  function dessinFond() {
    const cadres = new Set(DOC.elements.filter((e) => e.type === "cadre").map((e) => e.texte.toUpperCase()));
    let s = `<rect width="${W}" height="${H}" fill="var(--mer)"/>`;
    for (const f of FOND.formes) s += `<path class="f-${f.nature}" d="${f.d}"/>`;
    for (const t of FOND.etiquettes) {
      const doublon = t.genre === "pays" && cadres.has(t.texte.toUpperCase()) ? " doublon" : "";
      s += `<text class="f-eti ${t.genre}${doublon}" x="${t.x}" y="${t.y}">${esc(t.texte)}</text>`;
    }
    return s;
  }

  function dessinDocument() {
    const k = DOC.echelle_ports || 3.4;
    let s = `<g class="doc">`;
    for (const el of DOC.elements) {
      const cat = categorie(el);
      const c = classesTri(cat);
      if (el.type === "surface" || el.type === "trait") {
        s += `<path class="d-${el.style}${c}" data-cat="${cat}" d="${el.d}"/>`;
      } else if (el.type === "passage") {
        s += `<path class="d-passage${c}" data-cat="passage" d="${el.d}"/>`;
      } else if (el.type === "texte") {
        s += `<text class="d-texte${el.classe ? " " + el.classe : ""}${c}" data-cat="${cat}" x="${el.x}" y="${el.y}">${esc(el.texte)}</text>`;
      } else if (el.type === "cadre") {
        const w = el.texte.length * 8.2 + 12;
        s += `<g class="d-cadre${c}" data-cat="puissance"><rect x="${el.x - 6}" y="${el.y - 13}" width="${w}" height="19" rx="2"/><text x="${el.x}" y="${el.y + 1}">${esc(el.texte)}</text></g>`;
      } else if (el.type === "port") {
        const cote = Math.sqrt(el.evp) * k, d = cote / 2;
        const petit = portsGardes.has(el.id) ? "" : " petit";
        s += `<g class="d-port${c}${petit}" data-cat="trafic"><rect data-id="${el.id}" x="${el.x - d}" y="${el.y - d}" width="${cote}" height="${cote}"/>${etiquette(el.x, el.y, d, el.cote, el.etiquette || el.nom, "", 2)}</g>`;
      }
    }
    return s + `</g>`;
  }

  function dessinCroquis() {
    let s = `<g class="croquis">`;
    for (const c of M.croquis) {
      if (c.type === "port") {
        const cote = c.taille === "grand" ? 24 : 14, d = cote / 2;
        s += `<g class="c-port" data-croquis="${c.id}"><rect x="${c.x - d}" y="${c.y - d}" width="${cote}" height="${cote}"/>${etiquette(c.x, c.y, d, c.cote, c.nom, "c-nom " + c.taille, 4)}</g>`;
      } else if (c.type === "route") {
        s += `<g class="c-route" data-croquis="${c.id}"><path class="c-trait" pathLength="1" d="${c.d}"/><path class="fleches" d="${c.d}" marker-start="url(#fleche)" marker-end="url(#fleche)"/></g>`;
      } else if (c.type === "passage") {
        s += `<g class="c-passage" data-croquis="${c.id}"><path class="c-trait" pathLength="1" d="${c.d}"/><text class="c-nom" x="${c.nomX}" y="${c.nomY}">${esc(c.nom)}</text></g>`;
      }
    }
    return s + `</g>`;
  }

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <pattern id="hachure-jaune" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="7" height="7" fill="#fbe7a1"/><line x1="0" y1="0" x2="0" y2="7" stroke="#e0b326" stroke-width="2.4"/></pattern>
    <pattern id="hachure-rouge" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <rect width="6" height="6" fill="rgba(231,76,60,.18)"/><line x1="0" y1="0" x2="0" y2="6" stroke="#c0392b" stroke-width="1.6"/></pattern>
    <filter id="lueur" x="-50%" y="-50%" width="200%" height="200%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="e"/>
      <feFlood flood-color="#ffe94d"/><feComposite in2="e" operator="in" result="halo"/>
      <feMerge><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <marker id="fleche" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse" markerUnits="strokeWidth">
      <path d="M0,0 L10,5 L0,10 Z" fill="#0f2a4a"/></marker>
  </defs></svg>`;

  // ------------------------------------------------------------------ Légendes
  function symbole(type, item) {
    const box = (inner) => `<svg viewBox="0 0 40 24">${inner}</svg>`;
    switch (type) {
      case "port": return box(`<rect x="13" y="5" width="14" height="14" fill="var(--bleu)"/>`);
      case "port-grand": return box(`<rect x="8" y="0" width="24" height="24" fill="var(--bleu)"/>`);
      case "route-mondiale":
      case "route": return box(`<line x1="2" y1="12" x2="38" y2="12" stroke="var(--marine)" stroke-width="4" stroke-linecap="round"/>`);
      case "route-double": return box(`<line x1="7" y1="12" x2="33" y2="12" stroke="var(--marine)" stroke-width="4"/><path d="M0,12 L9,6 L9,18 Z M40,12 L31,6 L31,18 Z" fill="var(--marine)"/>`);
      case "passage": return box(`<path d="M14,21 L22,3 M20,23 L28,5" stroke="var(--rouge)" stroke-width="3.5" stroke-linecap="round"/>`);
      case "cadre": return box(`<rect x="4" y="5" width="32" height="14" rx="2" fill="#fff" stroke="var(--encre)" stroke-width="1.5"/>`);
      case "piraterie": return box(`<ellipse cx="20" cy="12" rx="16" ry="9" fill="url(#hachure-rouge)" stroke="#c0392b" stroke-width="1.2"/>`);
      case "arriere-pays": return box(`<rect x="3" y="3" width="34" height="18" fill="url(#hachure-jaune)" stroke="#d4a017"/>`);
      case "voie-navigable": return box(`<path d="M2,15 C12,6 26,18 38,9" fill="none" stroke="#2a7cc7" stroke-width="4" stroke-linecap="round"/>`);
      case "axe-routier": return box(`<line x1="2" y1="12" x2="38" y2="12" stroke="#7a3b2e" stroke-width="2.6" stroke-dasharray="7 4"/>`);
      case "ports": {
        const k = DOC.echelle_ports || 3.4;
        return `<span class="valeurs">${item.valeurs.map((v) => { const c = Math.sqrt(v) * k * 0.9; return `<span><i style="width:${c}px;height:${c}px"></i>${v}</span>`; }).join("")}</span>`;
      }
    }
    return "";
  }

  function legendeDocument() {
    let s = `<section class="legende leg-doc" hidden><h3>Légende du document</h3>`;
    for (const p of DOC.legende.parties) {
      const toutLaisse = p.items.every((it) => M.laisse.includes(it.id));
      s += `<h4${toutLaisse ? ' class="laisse"' : ""}>${esc(p.titre)}</h4><ul>`;
      for (const it of p.items) {
        const g = M.garde.includes(it.id) ? "garde" : M.laisse.includes(it.id) ? "laisse" : "";
        const marque = g === "garde" ? "Je garde" : g === "laisse" ? "Je laisse" : "";
        s += `<li class="${g}" data-id="${it.id}">${symbole(it.symbole, it)}<span>${esc(it.texte)}</span><span class="marque">${marque}</span></li>`;
      }
      s += `</ul>`;
    }
    return s + `</section>`;
  }

  function maLegende() {
    return `<section class="legende leg-moi" hidden><h3>Ma légende</h3><ul>${M.maLegende
      .map((it) => `<li data-leg="${it.id}">${symbole(it.symbole)}<span>${esc(it.texte)}</span></li>`)
      .join("")}</ul></section>`;
  }

  // ------------------------------------------------------------------ La fiche élève à imprimer (?fiche)
  if (params.has("fiche")) {
    document.body.classList.add("mode-fiche");
    const aide = params.has("aide") && M.aide;
    const demarche = M.demarche.map((d) => (aide && aide.demarche[d.l] ? { ...d, texte: aide.demarche[d.l] } : d));
    const criteres = M.criteres.map(([c, t]) => [c, (aide && aide.criteres[c]) || t]);
    // Figurés en contour noir, sans couleur : l'élève les colorie.
    const contour = (type) => {
      const b = (i) => `<svg viewBox="0 0 40 24" fill="none" stroke="#111" stroke-width="1.2" stroke-linejoin="round">${i}</svg>`;
      if (type === "port-grand") return b(`<rect x="8.5" y=".6" width="23" height="22.8"/>`);
      if (type === "port") return b(`<rect x="13" y="5" width="14" height="14"/>`);
      if (type === "route-double") return b(`<path d="M1,12 L10,3 L10,8 L30,8 L30,3 L39,12 L30,21 L30,16 L10,16 L10,21 Z"/>`);
      if (type === "passage") return b(`<path d="M9,22 L16,2 L22,2 L15,22 Z M19,22 L26,2 L32,2 L25,22 Z"/>`);
      return "";
    };
    const lignesLeg = aide
      ? aide.legende.map((id) => contour(M.maLegende.find((it) => it.id === id).symbole))
      : Array.from({ length: M.lignesLegende || 4 }, () => "");
    document.title = `Fiche — ${M.exercice}`;
    const ligne = '<span class="f-pointilles"></span>';
    const svg = (contenu) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${contenu}</svg>`;
    const entete = (sousTitre) => `<header class="f-tete">
        <div><div class="f-niveau">${esc(M.niveau)}</div><h1>${esc(M.titre)}</h1><div class="f-ex">${esc(sousTitre)}</div></div>
        <div class="f-nom">Nom : ${ligne}<br>Classe : ${ligne}</div>
      </header>
      <div class="f-question"><b>Question :</b> ${esc(M.question.replace(/\*\*/g, ""))}</div>`;
    app.innerHTML = `${DEFS}
    <div class="f-barre"><button onclick="print()">Imprimer ou enregistrer en PDF</button></div>
    <div class="fiche">
      <section class="page">
        ${entete(M.exercice + " — le document")}
        <div class="f-doc">
          <figure class="f-carte cadres">${svg(dessinFond() + dessinDocument())}<figcaption>${esc(M.source)}</figcaption></figure>
          ${legendeDocument().replace(" hidden", "")}
        </div>
        <div class="f-vocab"><b>Vocabulaire :</b> ${M.vocabulaire.map(([m, d]) => `<b>${esc(m)}</b> = ${esc(d)}`).join(" · ")}</div>
        <h2>Ma démarche, étape par étape</h2>
        <ol class="f-demarche">${demarche.map((d) => `<li><span class="f-case"></span><b class="f-l">${d.l}</b><div><span class="f-dnom">${esc(d.nom)}</span><p>${surligne(d.texte)}</p></div></li>`).join("")}</ol>
      </section>
      <section class="page">
        ${entete(M.exercice + " — mon croquis")}
        <figure class="f-fond">${svg(dessinFond())}</figure>
        <div class="f-bas">
          <div class="f-legende-vide"><h3>Ma légende</h3>${lignesLeg.map((sym) => `<div class="f-ligne-leg"><span class="f-symb${sym ? " f-symb-aide" : ""}">${sym}</span>${ligne}</div>`).join("")}</div>
          <div class="f-criteres"><h3>Je vérifie mon croquis</h3><ul>${criteres.map(([c, t]) => `<li><span class="f-case"></span><span><b>${esc(c)}</b> : ${esc(t)}</span></li>`).join("")}</ul></div>
        </div>
        <div class="f-titre"><b>Titre :</b> ${ligne}</div><div class="f-titre-suite"></div>
      </section>
    </div>`;
    return;
  }

  // ------------------------------------------------------------------ Les écrans
  const lettres = M.methode.lettres;
  const svgCarte = (avecCroquis) =>
    `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${dessinFond()}${dessinDocument()}${avecCroquis ? dessinCroquis() : ""}</svg>`;

  app.innerHTML = `${DEFS}
  <section class="ecran ouverture" data-ecran="ouverture">
    <div class="niveau">${esc(M.niveau)}</div>
    <h1>${esc(M.titre)}</h1>
    <p class="devise">${esc(M.devise)}</p>
    <div class="methode">${lettres.map((l) => `<div><b>${l.l}</b><h3>${esc(l.nom)}</h3><p>${esc(l.texte)}</p></div>`).join("")}</div>
    <div class="moyen">« ${M.methode.moyen.split(" ").map((m) => `<span>${esc(m)}</span>`).join(" ")} »</div>
  </section>

  <section class="ecran ecran-carte" data-ecran="carte">
    <header class="barre"><span class="bex">${esc(M.exercice)}</span>
      <ol class="qfpht">${(M.ordre || lettres.map((l) => l.l)).map((x) => lettres.find((l) => l.l === x)).map((l) => `<li data-l="${l.l}"><b>${l.l}</b>${esc(l.nom)}</li>`).join("")}</ol>
    </header>
    <div class="question"><span class="etiq">Question :</span>${surligne(M.question)}</div>
    <div class="repere"><b class="repere-l"></b><span class="repere-t"></span></div>
    <main class="scene">
      <div class="carte-col">
        <div class="carte-cadre"><div class="carte" id="carte">${svgCarte(true)}<div class="projecteur"></div></div></div>
        <div class="source">${esc(M.source)}</div>
        <div class="titre-croquis"><span class="lab">Titre :</span><span class="pointilles">……………………………………………………</span><span class="faible">${esc(M.titres.faible)}</span><span class="bon">${esc(M.titres.bon)}</span></div>
      </div>
      <aside class="panneau">${legendeDocument()}${maLegende()}</aside>
    </main>
    <footer class="vocab">${M.vocabulaire.map(([m, d]) => `<span><b>${esc(m)}</b> = ${esc(d)}</span>`).join("")}</footer>
  </section>

  <section class="ecran atoi" data-ecran="atoi">
    <header class="barre"><span class="bex">${esc(M.exercice)}</span></header>
    <div class="question"><span class="etiq">Question :</span>${surligne(M.question)}</div>
    <main class="scene">
      <div class="carte-col">
        <div class="carte-cadre"><div class="carte">${svgCarte(false)}</div></div>
        <div class="source">${esc(M.source)}</div>
      </div>
      <aside class="panneau">
        <h2>À toi !</h2>
        <p class="sous">Même document, même question. Je suis les étapes dans l'ordre.</p>
        <ol class="demarche">${M.demarche.map((d) => `<li data-l="${d.l}"><div class="d-tete"><b>${d.l}</b><span class="d-nom">${esc(d.nom)}</span></div><p>${surligne(d.texte)}</p></li>`).join("")}</ol>
      </aside>
    </main>
  </section>
  <div class="compteur"></div>`;

  // Légende du document de l'écran « À toi » : visible, sans tri.
  const atoiPanneau = app.querySelector(".atoi .panneau");
  atoiPanneau.insertAdjacentHTML("beforeend", legendeDocument().replace(" hidden", ""));
  atoiPanneau.lastElementChild.style.marginTop = "1.2rem";

  const ecranCarte = app.querySelector(".ecran-carte");
  const carte = document.getElementById("carte");
  const projecteur = carte.querySelector(".projecteur");
  const legDoc = ecranCarte.querySelector(".leg-doc");
  const legMoi = ecranCarte.querySelector(".leg-moi");
  const vocab = ecranCarte.querySelector(".vocab");
  const titreCroquis = ecranCarte.querySelector(".titre-croquis");
  const compteur = app.querySelector(".compteur");
  const repere = ecranCarte.querySelector(".repere");
  const demarche = [...app.querySelectorAll(".demarche li")];

  // ------------------------------------------------------------------ Affichage d'une étape
  let etape = 0;
  let precedent = null;

  function placerProjecteur(p) {
    if (!p) { projecteur.classList.remove("allume"); return; }
    const larg = carte.clientWidth || 1;
    projecteur.style.setProperty("--px", (p[0] / W) * 100 + "%");
    projecteur.style.setProperty("--py", (p[1] / H) * 100 + "%");
    projecteur.style.setProperty("--pr", (p[2] / W) * larg + "px");
    projecteur.classList.add("allume");
  }

  function afficher(i, avance) {
    etape = Math.max(0, Math.min(N - 1, i));
    const s = ETATS[etape];

    for (const e of app.querySelectorAll(".ecran")) e.classList.toggle("actif", e.dataset.ecran === s.ecran);

    const c = ecranCarte.classList;
    c.toggle("souligne", s.souligne);
    c.toggle("question-seule", s.questionSeule);
    c.toggle("ports-caches", s.portsCaches);
    c.toggle("noms", s.noms);
    c.toggle("focus-trafic", s.focusTrafic);
    c.toggle("rappel", s.rappelQuestion);
    c.toggle("cadres", s.doc === "plein" && s.tri !== "laisse");
    for (const v of ["plein", "fantome", "aucun"]) c.toggle("doc-" + v, s.doc === v);
    for (const v of ["aucun", "garde", "laisse"]) c.toggle("tri-" + v, s.tri === v);
    for (const v of ["faible", "barre", "bon"]) c.toggle("t-" + v, s.titre === v);

    ecranCarte.querySelectorAll(".qfpht li").forEach((li) => {
      li.classList.toggle("courant", li.dataset.l === s.lettre);
      li.classList.toggle("fait", s.faites.includes(li.dataset.l));
    });

    legDoc.hidden = !s.legDoc;
    legMoi.hidden = !s.legMoi;
    c.toggle("compact", s.legMoi && s.tri === "laisse");
    legDoc.querySelectorAll("li").forEach((li) => li.classList.toggle("eclaire", s.pulse.includes(li.dataset.id)));
    const avant = precedent ? precedent.maLegende : [];
    legMoi.querySelectorAll("li").forEach((li) => {
      const vis = s.maLegende.includes(li.dataset.leg);
      li.classList.toggle("visible", vis);
      li.classList.toggle("neuf", vis && avance && !avant.includes(li.dataset.leg));
    });

    carte.querySelectorAll("[data-croquis]").forEach((g) => g.classList.toggle("pose", s.croquis.includes(g.dataset.croquis)));
    carte.querySelectorAll(".pulse").forEach((el) => el.classList.remove("pulse"));
    for (const id of s.pulse) carte.querySelectorAll(`[data-id="${id}"], path[data-cat="${id}"]`).forEach((el) => el.classList.add("pulse"));

    placerProjecteur(s.projecteur);
    vocab.classList.toggle("visible", s.vocab);
    titreCroquis.classList.toggle("visible", s.croquis.length > 0 || !!s.titre);
    ecranCarte.querySelector(".source").style.opacity = s.doc === "plein" ? 1 : 0;

    // Le repère écrit sous la question
    repere.classList.toggle("visible", !!s.repere && !s.questionSeule);
    if (s.repere) {
      const change = !precedent || precedent.repere !== s.repere || precedent.lettre !== s.lettre;
      if (change) {
        repere.querySelector(".repere-l").textContent = s.lettre || "";
        repere.querySelector(".repere-t").innerHTML = surligne(s.repere).replace(/<span class="cle">/g, "<strong>").replace(/<\/span>/g, "</strong>");
        repere.classList.remove("neuf"); void repere.offsetWidth;
        if (avance) repere.classList.add("neuf");
      }
    }

    // « À toi » : l'étape de la démarche en cours
    demarche.forEach((li, k) => {
      li.classList.toggle("courant", s.atoi === k + 1);
      li.classList.toggle("fait", s.atoi > k + 1);
    });
    app.querySelector(".atoi").classList.toggle("guide", s.atoi > 0);

    compteur.textContent = `${etape + 1} / ${N}`;
    history.replaceState(null, "", `?m=${encodeURIComponent(idModelage)}#${etape + 1}`);
    precedent = s;
    majNotes();
  }

  // ------------------------------------------------------------------ Mes notes (autre fenêtre)
  let notes = null;
  const debut = Date.now();

  function ouvrirNotes() {
    notes = window.open("", "notes-modelage", "width=820,height=560");
    if (!notes) { alert("Le navigateur a bloqué la fenêtre de notes : autorise les fenêtres pop-up pour cette page."); return; }
    notes.document.open();
    notes.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Notes — ${esc(M.exercice)}</title>
      <style>
        body{margin:0;padding:28px 34px;font-family:"Atkinson",system-ui,sans-serif;background:#111a24;color:#f2efe6}
        .haut{display:flex;justify-content:space-between;font-size:18px;color:#9fb0c3}
        .lettre{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#1559b3;color:#fff;font-weight:700;margin-right:10px}
        .note{font-size:30px;line-height:1.4;margin:26px 0 30px;min-height:160px}
        .ensuite{font-size:19px;color:#9fb0c3;border-top:1px solid #2c3a4a;padding-top:16px;line-height:1.4}
        .ensuite b{color:#c9d6e3}
        .touches{margin-top:22px;font-size:14px;color:#6c7f93}
      </style></head><body>
      <div class="haut"><span><span class="lettre" id="l"></span><span id="pos"></span></span><span id="chrono"></span></div>
      <div class="note" id="note"></div>
      <div class="ensuite" id="ensuite"></div>
      <div class="touches">→ Espace : suivant · ← : précédent · Début : recommencer · B : écran noir</div>
      </body></html>`);
    notes.document.close();
    notes.document.addEventListener("keydown", clavier);
    majNotes();
  }

  function majNotes() {
    if (!notes || notes.closed) return;
    const d = notes.document;
    const s = ETATS[etape];
    const l = d.getElementById("l");
    if (!l) return;
    l.textContent = s.lettre || "·";
    d.getElementById("pos").textContent = `Étape ${etape + 1} / ${N}`;
    d.getElementById("note").textContent = M.etapes[etape].note || "";
    const suiv = M.etapes[etape + 1];
    d.getElementById("ensuite").innerHTML = suiv ? `<b>Ensuite :</b> ${esc(suiv.note || "")}` : "<b>Fin du modelage.</b>";
  }

  setInterval(() => {
    if (!notes || notes.closed) return;
    const el = notes.document.getElementById("chrono");
    if (!el) return;
    const t = Math.floor((Date.now() - debut) / 1000);
    el.textContent = `${Math.floor(t / 60)} min ${String(t % 60).padStart(2, "0")}`;
  }, 1000);

  // ------------------------------------------------------------------ Commandes
  function voiler(classe) {
    const deja = voile.classList.contains(classe);
    voile.className = deja ? "" : classe;
  }

  function clavier(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (voile.className && !["b", "B", "w", "W", "."].includes(k)) { voile.className = ""; e.preventDefault(); return; }
    if (["ArrowRight", "ArrowDown", " ", "PageDown", "Enter"].includes(k)) afficher(etape + 1, true);
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) afficher(etape - 1, false);
    else if (k === "Home") afficher(0, false);
    else if (k === "End") afficher(N - 1, false);
    else if (k === "f" || k === "F") {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {});
    } else if (k === "n" || k === "N") ouvrirNotes();
    else if (k === "b" || k === "B" || k === ".") voiler("noir");
    else if (k === "w" || k === "W") voiler("blanc");
    else return;
    e.preventDefault();
  }

  document.addEventListener("keydown", clavier);
  app.addEventListener("click", () => { if (voile.className) voile.className = ""; else afficher(etape + 1, true); });
  new ResizeObserver(() => placerProjecteur(ETATS[etape].projecteur)).observe(carte);

  const depart = parseInt(location.hash.slice(1), 10);
  afficher(Number.isFinite(depart) ? depart - 1 : 0, false);
})();
