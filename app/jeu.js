/* Le jeu de Déclic. Tout se calcule à partir du journal, des cartes, des notions apprises et des boss battus : rien à cocher.
   JEU.calcul(o) reçoit { jours, cartes, appris, notions, boss, aujourdhui, plus, gap }. */
window.JEU = (() => {
/* les six directions du cristal et leurs domaines, dans l'ordre des branches */
const FAM = ['Idées', 'Société', 'Esprit et vie', 'Sciences', 'Machines', 'Conception'], RANGES = [['penser', 'philo', 'rhet', 'lang'], ['droit', 'strat', 'eco', 'sys', 'theorie'], ['cerveau', 'neuro', 'vivant', 'chimie'], ['phys', 'cosmos', 'sci', 'maths'], ['ia', 'robo', 'code'], ['dp', 'pq', 'design']];
/* une seule échelle partout : le modèle de Dreyfus, plus Maître */
const RANGS = ['Novice', 'Débutant avancé', 'Compétent', 'Performant', 'Expert', 'Maître'];
/* les points : ce qui fait vraiment apprendre rapporte le plus */
const PTS = { lu: 2, carte: 1, juste: 4, maquette: 2, rappel: 15, cas: 30, appris: 10, x: { juste: 20, presque: 8, faux: 4, fait: 4 }, quete: 4, trois: 8, bossQ: 5, boss: 100, maitre: 300 };
const PARI = [null, { n: 'Plutôt sûr', g: 3, p: 1 }, { n: 'Certain', g: 6, p: 4 }];
const COMBO = [[10, 1.5], [6, 1.4], [3, 1.2]], fois = n => (COMBO.find(c => n >= c[0]) || [0, 1])[1];
/* le niveau monte sans fin : 20 points pour le 2, 60 pour le 3, 120 pour le 4, puis 20 de plus à chaque marche */
const seuil = l => 10 * l * (l - 1), niveau = p => { let l = 1; while (seuil(l + 1) <= p) l++; return { l, de: seuil(l), a: seuil(l + 1), reste: seuil(l + 1) - p, part: (p - seuil(l)) / (seuil(l + 1) - seuil(l)) }; };
/* les marches d'un domaine de t notions, avant le boss */
const marches = t => [1, Math.max(2, Math.min(3, Math.ceil(.35 * t))), Math.max(3, Math.min(5, Math.ceil(.6 * t))), Math.max(4, Math.min(8, Math.ceil(.8 * t)))];
const GLOBAL = [0, 10, 40, 100];

// Les entrées antérieures restent au barème d'origine. Les suppléments ne
// concernent que les gestes enregistrés à partir de la version solo.
function valeur(x) {
  const explication=x.val??(x.x==='juste'?15:x.x?PTS.x[x.x]||4:0);
  return (x.l?PTS.lu:0)+(x.r||0)-(x.sr||0)+2*(x.b||0)+2*(x.b5||0)
    +(x.m?(x.m2?PTS.maquette:1):0)+explication+(x.p||0)+(x.report||0)+(x.z||0);
}
// Un pari perdu entame la prime de tentative puis les prochains paris gagnés.
// Les points déjà versés et les autres apprentissages restent acquis.
function mise(k,ok,repete,reste) {
  const q=PARI[k], p=ok?q.g:-q.p;
  const report=ok?-Math.min(reste,p):q.p-(repete?0:PTS.carte);
  return {p,report,['n'+k]:1,['b'+k]:ok?1:0};
}
// Les demi-points de la série sont versés par paires.
const bonus=n=>n>=10?2+(n%2):Math.round((fois(n)-1)*(PTS.carte+PTS.juste));
function calcul(o) {
  const J = o.jours, P = new Map(), actif = new Set(), plus = (d, v) => { if (d) { P.set(d, (P.get(d) || 0) + v); actif.add(d); } }, vu = new Map(), pari = { n1: 0, b1: 0, n2: 0, b2: 0, net: 0, report: 0 };
  let cartes = 0, justes = 0, notees = 0, sansFaute = 0, maquettes = 0, maxJour = 0, combo = 0, quetes = 0;
  for (const [d, m] of J) { let r = 0, b = 0, p = 0; for (const [id, x] of m) { p += valeur(x); r += x.r || 0; b += x.b || 0; if (x.m) maquettes++; if (/^_q\d/.test(id)) quetes++; combo = Math.max(combo, x.c || 0); if (x.r) vu.set(id, (vu.get(id) || 0) + x.r); pari.n1 += x.n1 || 0; pari.b1 += x.b1 || 0; pari.n2 += x.n2 || 0; pari.b2 += x.b2 || 0; pari.net += x.p || 0; pari.report += x.report || 0; } if (m.size) plus(d, p); cartes += r; notees += r; justes += b; if (r >= 10 && r === b) sansFaute++; }
  for (const a of o.appris) plus(a.d, PTS.appris);
  /* ce qui a été fait avant le journal compte aussi */
  const av = new Map(); for (const c of o.cartes) { const id = c.mo || c.p || '_n'; if (c.n) { const reste = Math.max(0, c.n - Math.max(0, (vu.get(id) || 0) - (av.get(id) || 0))); av.set(id, (av.get(id) || 0) + c.n); if (reste) { plus(c.last, reste * 2); cartes += reste; } } }
  const auj = o.aujourdhui, total = Math.max(0, [...P.values()].reduce((a, b) => a + b, 0)); for (const v of P.values()) maxJour = Math.max(maxJour, v);
  /* la série : un joker tous les 7 jours, deux au plus, qui se pose tout seul sur un jour manqué */
  let serie = 0, record = 0, jokers = 0, pose = '', d = [...actif].sort()[0]; while (d && d <= auj) { if (actif.has(d)) { serie++; if (serie % 7 === 0) jokers = Math.min(2, jokers + 1); record = Math.max(record, serie); } else if (d < auj) { if (jokers) { jokers--; pose = d; } else serie = 0; } d = o.plus(d, 1); }
  /* le fantôme : toi, la semaine d'avant, au même moment de la semaine */
  const js = (new Date(auj + 'T12:00:00').getDay() + 6) % 7, somme = (a, n) => { let s = 0; for (let i = 0; i <= n; i++) s += P.get(o.plus(a, i)) || 0; return s; }, lundi = o.plus(auj, -js), sem = somme(lundi, js), fan = somme(o.plus(lundi, -7), js), fanTout = somme(o.plus(lundi, -7), 6), premier = [...actif].sort()[0] || auj;
  /* la courbe : le total, jour après jour, sur 30 jours au plus */
  const long = Math.min(29, Math.max(6, o.gap(premier, auj))), courbe = []; let cum = [...P].filter(([k]) => k < o.plus(auj, -long)).reduce((a, [, v]) => a + v, 0); for (let i = long; i >= 0; i--) { const k = o.plus(auj, -i); cum += P.get(k) || 0; courbe.push([k, Math.max(0, cum)]); }
  /* les rangs par domaine. Expert et Maître se gagnent contre un boss et ne se perdent pas */
  const solo=SOLO.calcule(o,marches,GLOBAL,RANGS,RANGES), D=solo.D;
  const historique=SOLO.historique(o,P);
  const N = o.notions.filter(x => x.s > 1), n = N.length, su = new Set(N.map(x => x.id)), dom = new Map(N.map(x => [x.id, x.dom])), ex = N.filter(x => x.s > 3).length, so = N.filter(x => x.so).length, V = [...D.values()], experts = V.filter(z => z.r > 3).length, maitres = V.filter(z => z.r > 4).length, domN = V.filter(z => z.n).length, dirs = new Set(N.map(x => RANGES.findIndex(l => l.includes(x.dom))));
  let ponts = 0; for (const x of N) for (const y of x.l) if (su.has(y) && dom.get(y) !== x.dom) ponts++; ponts = Math.round(ponts / 2);
  const {r,vers,nom:rang}=solo.total;
  const paris = pari.n1 + pari.n2, bons = pari.b1 + pari.b2, B = [
    ['cube', 'Premier cube', 'Apprends une notion.', n, 1], ['mots', 'Avec tes mots', 'Explique une notion juste, sans relire.', ex, 1], ['pont', 'Premier pont', 'Apprends deux notions reliées, de deux domaines.', ponts, 1], ['six', 'Six directions', 'Un cube dans chaque direction.', dirs.size, 6],
    ['semaine', 'Une semaine', 'Sept jours de suite.', record, 7], ['combo', 'En feu', 'Un combo de dix.', combo, 10], ['flair', 'Du flair', 'Gagne dix paris.', bons, 10], ['sans', 'Sans faute', 'Dix cartes dans la journée, toutes justes.', sansFaute, 1],
    ['boss', 'Premier boss', 'Deviens Expert d\'un domaine.', experts, 1], ['quetes', 'Vingt quêtes', 'Finis vingt quêtes.', quetes, 20], ['prof', 'Bon prof', 'Dix notions expliquées juste.', ex, 10], ['cent', 'Cent cartes', 'Révise cent cartes.', cartes, 100],
    ['long', 'Mémoire longue', 'Une notion qui tient trois semaines.', so, 1], ['partout', 'Partout', 'Un cube dans chaque domaine.', domN, D.size], ['maitre', 'Premier Maître', 'Bats un boss final sans une faute.', maitres, 1], ['cubes', 'Cent cubes', 'Cent notions apprises.', n, 100]
  ].map(([id, nom, dit, v, but]) => ({ id, nom, dit, v: Math.min(v, but), but, ok: v >= but }));
  return { points: total, niv: niveau(total), jour: P.get(auj) || 0, n, rang, r, vers, solo, historique, serie, record, jokers, pose, aujourdhui: actif.has(auj), sem, fan, fanTout, histoire: o.gap(premier, auj), D, experts, maitres, pari, paris, bons, badges: B, maxJour, ex, so, ponts, cartes, taux: notees ? Math.round(100 * justes / notees) : null, combo, quetes, courbe };
}
return { calcul, mise, valeur, bonus, PTS, PARI, RANGS, FAM, RANGES, fois, niveau, marches };
})();
