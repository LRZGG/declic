/* Huit vagues qui montent puis retombent. Le total, lui, grandit. */
const V = (i, t) => { const d = (t - i * 1.1) / 1.5; return d <= 0 ? 0 : (26 + i * 9) * d * Math.exp(1 - d); };
machine = {
  titre: 'Chaque géant prend la place d\'un autre',
  explication: 'Huit inventions, dans l\'ordre d\'arrivée. Bleu : celles qui montent. Rouge : celles qui meurent. À droite, en jaune, la richesse totale. Fais passer les décennies : le total grimpe, et presque plus rien du début n\'est encore debout. Courbes inventées.',
  cadrage: { points: [[-114, -40, -15], [114, -40, -15], [-114, 40, -15], [114, 40, -15], [94, 0, 100]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 't', nom: 'Décennies', min: 1, max: 9, pas: 1, valeur: 5 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; let s = 0; for (let i = 0; i < 8; i++) { const x = -98 + i * 22, a = V(i, r.t), b = V(i, r.t - 1); s += a; l.push({ x, y: 0, svg: couleur(a < .5 ? '' : a >= b ? 'bleu' : 'rouge', cylindre(P, x, 0, 0, 8.5, Math.max(1, a))) }); } l.push({ x: 92, y: 0, svg: couleur('jaune', boite(P, 81, -14, 0, 22, 28, Math.min(102, s * .33), 2)) }); return socle(P, -114, -40, 228, 80) + range(P, l); },
  lecture(e, r) { let s = 0, m = 0, n = 0; for (let i = 0; i < 8; i++) { const a = V(i, r.t), b = V(i, r.t - 1); s += a; if (a > .5) a >= b ? n++ : m++; } return 'Décennie ' + r.t + '. Richesse : **' + Math.round(s) + '**. ' + n + (n > 1 ? ' montent' : ' monte') + ', **' + m + (m > 1 ? ' déclinent' : ' décline') + '**. ' + (r.t === 1 ? 'Le premier géant se croit éternel.' : m > n ? 'Le total grandit. Ceux qui travaillaient dans le rouge ne le sentent pas.' : 'Le neuf pousse sur les ruines.'); }
};
