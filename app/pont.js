/* Un parcours par date locale. Conserver les clés et l’ordre des trois mots quand on enrichit la liste. */
window.PONT = (() => {
const parcours = [
  { cle: 'p01', nom: "La confiance se gagne", ids: ["dilemme", "chasse-cerf", "donnant-donnant"], lien: "Quand tu dois choisir, distingue trois questions. As-tu intérêt à trahir ? As-tu peur d’être le seul à coopérer ? Allez-vous vous revoir ?" },
  { cle: 'p02', nom: "Le piège du compteur", ids: ["incitation", "goodhart", "surjustification"], lien: "Un prix change ce qu’on cherche à faire. Si tu paies au nombre de pages, vérifie aussi ce que le lecteur en retient une fois la prime retirée." },
  { cle: 'p03', nom: "Peux-tu te fier à ton intuition ?", ids: ["heuristique", "ancrage", "calibration"], lien: "Avant d’entendre le chiffre des autres, écris ton estimation et ta confiance. Compare ensuite tes certitudes à tes résultats." },
  { cle: 'p04', nom: "Une panne sans coupable", ids: ["couplage", "accident-normal", "redondance"], lien: "Deux systèmes de secours branchés sur la même prise ont un point faible commun. Retire cette prise en pensée et suis la panne." },
  { cle: 'p05', nom: "Apprendre en jouant", ids: ["effet-test", "difficulte", "flow"], lien: "Cache la réponse et essaie de la retrouver. Si tu réussis sans effort, augmente un peu le défi. Si tu bloques, ajoute un indice." },
  { cle: 'p06', nom: "Pourquoi ça se propage", ids: ["liens-faibles", "effet-reseau", "meme"], lien: "Une idée peut voyager par une connaissance lointaine. Un outil qui la transporte peut gagner de la valeur à chaque nouvel utilisateur." },
  { cle: 'p07', nom: "Le bon geste au bon instant", ids: ["affordance", "loi-fitts", "charge-cognitive"], lien: "Une commande utile doit se reconnaître, se viser facilement et éviter de te faire retenir toute une procédure." },
  { cle: 'p08', nom: "Quand on croit avoir raison", ids: ["biais-confirmation", "falsifiable", "temoin"], lien: "Demande quel résultat te ferait changer d’avis. Prépare ensuite une comparaison qui pourrait vraiment produire ce résultat." },
  { cle: 'p09', nom: "Décider dans le brouillard", ids: ["brouillard", "ooda", "bayes"], lien: "Pars de ce que tu crois, cherche une information qui peut te faire changer de cap, puis réévalue ton choix après avoir agi." },
  { cle: 'p10', nom: "La course sans fin", ids: ["selection", "reine-rouge", "power-creep"], lien: "Face à des adversaires qui évoluent aussi, progresser ne suffit pas toujours pour prendre de l’avance. Compare les écarts." },
  { cle: 'p11', nom: "Quand la foule décide", ids: ["preuve-sociale", "point-focal", "nash"], lien: "Une foule peut t’attirer, un repère commun vous réunir et une situation se stabiliser. Ces trois mécanismes ne disent pas si le résultat est bon." },
  { cle: 'p12', nom: "Le prix du renoncement", ids: ["cout-opportunite", "cout-irrecuperable", "aversion-perte"], lien: "Pour décider de continuer, compare ce que tu peux encore gagner à ce que tu sacrifies ailleurs. Sépare ce calcul du regret de perdre." },
  { cle: 'p13', nom: "Comment garder le cap", ids: ["homeostasie", "retroaction", "game-feel"], lien: "Un écart déclenche une correction. Si elle arrive trop tard ou trop fort, le système peut dépasser la cible." },
  { cle: 'p14', nom: "Le faux miracle", ids: ["placebo", "double-aveugle", "regression-moyenne"], lien: "Après un pic de douleur, une amélioration peut arriver sans traitement. Un groupe comparable et des attentes maîtrisées aident à isoler l’effet du soin." },
  { cle: 'p15', nom: "Des règles au résultat", ids: ["emergence", "jeu-emergent", "main-invisible"], lien: "Cherche ce que chacun peut faire localement. Regarde ensuite ce qui apparaît à l’échelle du groupe, sans supposer que ce sera souhaitable." },
  { cle: 'p16', nom: "La machine a-t-elle compris ?", ids: ["chambre-chinoise", "hallucination", "reproductibilite"], lien: "Une réponse fluide ne garantit ni compréhension ni exactitude. Cherche une vérification que quelqu’un d’autre peut refaire." },
  { cle: 'p17', nom: "La force d’un exemple", ids: ["survivant", "taux-de-base", "correlation"], lien: "Avant de tirer une règle d’une réussite, cherche les absents, la fréquence de départ et les autres explications possibles." },
  { cle: 'p18', nom: "Composer avec les autres", ids: ["metajeu", "strategie", "donnant-donnant"], lien: "Observe les habitudes des autres, prépare plusieurs réponses et décide si ton choix doit dépendre du dernier échange." },
  { cle: 'p19', nom: "L’art de prévoir l’échec", ids: ["premortem", "erreur-planification", "friction"], lien: "Imagine que la livraison a raté. Liste les petits obstacles concrets, puis compare ton délai à celui des projets précédents." },
  { cle: 'p20', nom: "Qui paie vraiment ?", ids: ["externalite", "biens-communs", "nash"], lien: "Si je profite seul d’un effort que nous payons ensemble, mon calcul peut nuire au groupe. Cherche une règle qui rapproche les deux intérêts." },
  { cle: 'p21', nom: "La réserve invisible", ids: ["stock-flux", "robinets", "goulot"], lien: "Ce qui s’accumule dépend de ce qui entre et de ce qui sort. Avant d’augmenter le débit, repère ce qui limite réellement la sortie." },
];
const duJour = (date, cle) => {
  const jour = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000);
  return parcours.find(p => p.cle === cle) || parcours[(jour % parcours.length + parcours.length) % parcours.length];
};
// Une lettre par étape. J juste, E erreur, R rattrapée, F correction lue après deux essais.
function etat(date, entree) {
  const p = duJour(date, entree?.cle);
  const jeu = entree?.cle === p.cle ? entree.jeu || '' : '';
  const i = jeu.length < p.ids.length ? jeu.length : jeu.indexOf('E');
  const juste = [...jeu].filter(c => c === 'J').length, repris = [...jeu].filter(c => c === 'R').length;
  return { p, jeu, i, juste, repris, termine: i < 0, revanche: i >= 0 && jeu[i] === 'E', z: entree?.z || 0 };
}
function repond(a, bon, pts) {
  if (a.termine) return null;
  const lettre = a.revanche ? (bon ? 'R' : 'F') : (bon ? 'J' : 'E');
  const z = a.z + (bon ? a.revanche ? pts.reprise : pts.pont : 0);
  return { cle: a.p.cle, jeu: a.jeu.slice(0,a.i) + lettre + a.jeu.slice(a.i+1), z };
}
// Même correction après une pause. La revanche utilise la définition et trois noms du domaine.
function question(a, mots, date) {
  const m = mots.find(x => x.id === a.p.ids[a.i]);
  const cat = x => x.cat || 'penser';
  const noms = mots.filter(x => cat(x) === cat(m) && x.id !== m.id && !a.p.ids.includes(x.id));
  let h = 17;
  for (const c of date + m.id + a.jeu.length) h = (h * 31 + c.charCodeAt(0)) % 65521;
  const n = noms.length;
  const options = a.revanche ? [m.fr, noms[h%n].fr, noms[(h+1)%n].fr] : [...m.choix];
  const choix = options.map((texte, i) => ({ texte, bon: !i }));
  for (let i=choix.length-1;i>0;i--) {
    const j = h % (i+1);
    [choix[i],choix[j]] = [choix[j],choix[i]];
    h = Math.floor(h/(i+1));
  }
  return { m, choix, explication: a.revanche ? m.image : m.pq };
}

/* Trois travées rivetées. Chaque réponse pose une travée, le train rejoint l’autre rive.
   Le bleu marque une réussite, l’or un rattrapage, un cercle creux une erreur à reprendre. */
function dessin(jeu, anime=false) {
  const n = jeu.length, x = 33 + 78*n;
  const trav = [0,1,2].map(i => {
    const c = jeu[i], place = c ? (c==='J'?'bleu':c==='R'?'or':'gris') : 'vide';
    return `<g transform="translate(${33+i*78} 0)">
      <g class="travee ${place}${anime&&i===n-1?' pose':''}">
        <path class="plancher" d="M0 49h78v8H0z"/>
        <path class="poutre" d="M0 58l16 15 15-15 16 15 15-15 16 15M0 58v16h78V58M16 74V57m31 17V57"/>
        <path class="rail" d="M0 46h78"/>
        ${[3,19,35,51,67].map(u=>`<circle class="rivet" cx="${u}" cy="53" r="1.2"/>`).join('')}
      </g>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 300 108" class="viaduc" aria-hidden="true" focusable="false">
    <g class="fond">
      <path d="M0 71L45 24l21 24 22-18 17 20 34-32 48 44 31-37 34 31 17-11 31 25v23H0Z"/>
      <path class="vallon" d="M0 81L57 47l56 33 37-21 31 14 65-42 54 46v17H0Z"/>
    </g>
    <g class="eau"><path d="M30 98h60m-12 5h63m-15-6h60m-14 6h63m-18-5h53M55 92h15m132 0h18"/></g>
    <path class="berge" d="M0 48H34V72L24 79v10L0 99ZM300 48h-34v24l10 7v10l24 10Z"/>
    <path class="eau" d="M1 56h31M0 68h21M269 56h30M280 68h20"/>
    ${[33,111,189,267].map(u=>`<g transform="translate(${u} 0)">
      <path class="pile-pont" d="M-5 52H5l2 40H-7ZM-9 90H9v5H-9ZM-8 51H8v6H-8Z"/>
      <path class="eau" d="M-5 69H5M-6 79H6"/></g>`).join('')}
    ${trav}
    <path class="rail" d="M0 46h33m234 0h33M285 45V6l13 6-13 6" />
    <path class="drapeau" d="M286 7l11 5-11 5Z"/>
    <g transform="translate(${x} 0)"><g class="train${anime?' avance':''}">
      <path class="vapeur" d="M4 23c-3-7-8-3-11-8m-5-3q-6-4-10-3"/>
      <path class="cabine" d="M-18 37V20h16v7h12v-5h5v5h2v10Z"/>
      <path class="vitre" d="M-14 24h8v6h-8Z"/>
      <path class="chassis" d="M-20 18h20v3h-20ZM-20 36h39v4h-39ZM9 20h7v3H9Z"/>
      ${[-12,0,12].map(u=>`<circle cx="${u}" cy="42" r="4" class="roue"/><circle cx="${u}" cy="42" r="1.5" class="axe"/>`).join('')}
    </g></g>
  </svg>`;
}
return { parcours, etat, repond, question, dessin };
})();
