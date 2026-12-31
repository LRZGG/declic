/* Une suite régulière, une rupture. Seule l'erreur monte vers le cerveau. */
const sig = (i, r) => (i >= r.p ? 100 - r.f : r.f) ;
function err(r) { let g = 10; const E = [], V = []; for (let i = 0; i < 16; i++) { const v = sig(i, r); V.push(v); E.push(v - g); g += (v - g) * r.a / 100; } return { V, E }; }
machine = {
  titre: 'Il ne transmet que la surprise',
  explication: 'Derrière, en bleu : ce qui arrive à l\'oreille, seize fois de suite. Devant, en rouge : l\'écart avec ce que le cerveau avait prévu. Tant que c\'est pareil, le rouge s\'éteint. Déplace le moment où le son change.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [0, 0, 74]], azimut: 60, elevation: 32, hauteur: 290 },
  reglages: [{ id: 'p', nom: 'Moment du changement', min: 1, max: 16, pas: 1, valeur: 9 }, { id: 'f', nom: 'Force du son au début', min: 50, max: 90, pas: 5, valeur: 80 }, { id: 'a', nom: 'Vitesse d\'apprentissage (%)', min: 10, max: 90, pas: 10, valeur: 60 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = err(r), l = []; for (let i = 0; i < 16; i++) { const x = -98 + i * 13; l.push({ x, y: -20, svg: couleur('bleu', boite(P, x - 5, -29, 0, 10, 18, Math.max(1, o.V[i] * .75), 1)) }, { x, y: 20, svg: couleur('rouge', boite(P, x - 5, 11, 0, 10, 18, Math.max(.8, Math.abs(o.E[i]) * .75), 1)) }); } return socle(P, -114, -44, 228, 88) + range(P, l); },
  lecture(e, r) { const o = err(r), a = o.V.reduce((x, y) => x + y, 0), b = o.E.reduce((x, y) => x + Math.abs(y), 0); return 'Reçu : ' + a + '. Transmis : **' + Math.round(b) + '**, soit ' + Math.round(100 * b / a) + ' %. ' + (r.p >= 16 ? 'Rien ne change : au bout d\'un moment, tu n\'entends plus rien.' : 'Le pic rouge, c\'est le moment où tu lèves la tête.'); }
};
