/* La même règle, deux départs presque égaux. Suite logistique, vrai calcul. */
const F = x => 3.9 * x * (1 - x), S = r => { let a = .4, b = .4 + 10 ** -r.n; const L = []; for (let i = 0; i < 26; i++) { L.push([a, b]); a = F(a); b = F(b); } return L; };
machine = {
  titre: 'Un cheveu d\'écart au départ',
  explication: 'Deux mondes, exactement la même règle, sans aucun hasard. Derrière, en bleu, le premier, pas après pas. Devant, en rouge, l\'écart avec le second. Rends le départ dix fois plus précis, et compte ce que tu gagnes. Vrai calcul.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [0, -16, 80]], azimut: 60, elevation: 32, hauteur: 290 },
  reglages: [{ id: 'n', nom: 'Chiffres justes après la virgule', min: 1, max: 9, pas: 1, valeur: 4 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; S(r).forEach(([a, b], i) => { const x = -102 + i * 8.2; l.push({ x, y: -18, svg: couleur('bleu', boite(P, x - 3.4, -28, 0, 6.8, 20, a * 74, .5)) }, { x, y: 18, svg: couleur('rouge', boite(P, x - 3.4, 8, 0, 6.8, 20, Math.max(.6, Math.abs(a - b) * 74), .5)) }); }); return socle(P, -114, -44, 228, 88) + range(P, l); },
  lecture(e, r) { const i = S(r).findIndex(([a, b]) => Math.abs(a - b) > .1); return 'Écart de départ : ' + (r.n === 1 ? 'un dixième' : 'le chiffre numéro ' + r.n + ' après la virgule') + '. ' + (i < 0 ? '**Les deux mondes se suivent encore** au bout de 26 pas.' : 'Les deux mondes se séparent au pas **' + i + '**.') + ' Dix fois plus précis, c\'est quelques pas de plus, pas dix fois plus.'; }
};
