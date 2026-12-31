/* Un texte de quatre lettres, lu trois par trois. Le vrai code génétique, pour ces mots-là. */
const S = 'ATGGTTCATTTAACTTAA', K = { ATG: 'Met', GTT: 'Val', CAT: 'His', TTA: 'Leu', ACT: 'Thr', TAA: 'stop' }, CO = { A: 'bleu', T: 'jaune', G: 'rouge', C: '' };
machine = {
  titre: 'Lire trois lettres à la fois',
  explication: 'En bas, un bout de texte écrit avec A, T, G et C. La cellule le lit trois lettres à la fois. Chaque groupe désigne une pièce, qu\'elle accroche à la chaîne du fond. « Stop » : la pièce est finie.',
  cadrage: { points: [[-116, -44, -15], [116, -44, -15], [-116, 44, -15], [116, 44, -15], [0, -20, 34]], azimut: 60, elevation: 38, hauteur: 270 },
  reglages: [{ id: 'n', nom: 'Groupes lus', min: 0, max: 6, pas: 1, valeur: 3 }], boutons: [], etat: {},
  dessine(e, r, P) { let s = socle(P, -116, -44, 232, 88); const X = i => -101 + i * 11.9; if (r.n) s += couleur('jaune', boite(P, X(3 * r.n - 3) - 6, 8, 0, 36, 28, 2, 2)); for (let i = 0; i < 18; i++) { const on = i < 3 * r.n; s += couleur(on ? CO[S[i]] : '', boite(P, X(i) - 5, 14, 2, 10, 16, 6, 1) + texte(P, X(i), 26, 8.2, S[i], 9)); } for (let k = 0; k < r.n && k < 5; k++) { const x = -72 + k * 34; if (k) s += tige(P, [x - 24, -20, 8], [x - 10, -20, 8]); s += couleur(k ? 'bleu' : 'rouge', cylindre(P, x, -20, 0, 12, 16) + texte(P, x, -16, 16.2, K[S.slice(3 * k, 3 * k + 3)], 9)); } return s; },
  lecture(e, r) { if (!r.n) return 'Dix-huit lettres. **Rien n\'est encore lu.**'; const c = S.slice(3 * r.n - 3, 3 * r.n); return '**' + c + '** : ' + (K[c] === 'stop' ? 'stop. La chaîne de 5 pièces se détache.' : r.n === 1 ? 'Met, le signal de départ.' : K[c] + '. La chaîne a ' + r.n + ' pièces.'); }
};
