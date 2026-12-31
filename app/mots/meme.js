/* Deux idées se copient à des vitesses différentes. Parts calculées. */
const pa = r => { const v = (1 + r.v / 10) ** r.t, c = .05 / .95 * (1 + r.c / 10) ** r.t; return c / (v + c); };
machine = {
  titre: 'La mieux copiée gagne',
  explication: 'Soixante têtes. En bleu, celles qui répètent une idée vraie et un peu longue. En rouge, une idée fausse et facile à retenir. Au départ, trois têtes seulement ont la rouge. Fais passer les jours. Croissance calculée.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -40, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 't', nom: 'Jours', min: 0, max: 20, pas: 1, valeur: 9 }, { id: 'c', nom: 'La rouge se répète… (sur 10)', min: 0, max: 10, pas: 1, valeur: 7 }, { id: 'v', nom: 'La bleue se répète… (sur 10)', min: 0, max: 10, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(e, r, P) { const n = Math.round(pa(r) * 60), l = []; for (let i = 0; i < 60; i++) { const x = -97 + (i % 12) * 17.6, y = -46 + Math.floor(i / 12) * 23, on = (i * 23 + 7) % 60 < n; l.push({ x, y, svg: couleur(on ? 'rouge' : 'bleu', cylindre(P, x, y, 0, 5.5, on ? 15 : 10)) }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { const p = Math.round(pa(r) * 100); return 'Jour ' + r.t + ' : la fausse est dans **' + p + ' % des têtes**. ' + (r.c > r.v ? p > 50 ? 'Elle n\'est pas meilleure. Elle est plus facile à répéter.' : 'Elle gagne du terrain chaque jour.' : r.c === r.v ? 'À égalité de copie, rien ne bouge.' : 'Rends la vraie plus facile à dire, et c\'est elle qui gagne.'); }
};
