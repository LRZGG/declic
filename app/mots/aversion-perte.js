/* Une balance. La perte compte double : coefficient 2, l'ordre de grandeur des études. */
const K = 2;
machine = {
  titre: 'La perte pèse double',
  explication: 'À pile ou face. En rouge, ce que tu peux perdre. En bleu, ce que tu peux gagner. La balance montre ton envie, pas l\'argent : une perte y pèse environ deux fois son montant. Cherche à partir de quel gain tu acceptes.',
  cadrage: { points: [[-100, -34, -15], [100, -34, -15], [-100, 34, -15], [100, 34, -15], [0, 0, 106]], azimut: 64, elevation: 22, hauteur: 300 },
  reglages: [{ id: 'g', nom: 'Gain possible (€)', min: 0, max: 300, pas: 10, valeur: 100 }, { id: 'p', nom: 'Perte possible (€)', min: 10, max: 100, pas: 10, valeur: 100 }], boutons: [], etat: {},
  dessine(e, r, P) { const d = Math.max(-1, Math.min(1, (r.g - K * r.p) / 150)), z = 62, dz = d * 24, G = [70, 0, z - dz], L = [-70, 0, z + dz], pl = (q, v, c) => cylindre(P, q[0], 0, q[2] - 26, 20, 3) + trait(P, q, [q[0] - 18, 0, q[2] - 22]) + trait(P, q, [q[0] + 18, 0, q[2] - 22]) + (v ? couleur(c, cylindre(P, q[0], 0, q[2] - 23, 7 + v / 34, 6 + v / 14)) : ''); return socle(P, -100, -34, 200, 68) + cylindre(P, 0, 0, 0, 16, 5) + cylindre(P, 0, 0, 5, 2.6, z - 9) + pl(L, r.p, 'rouge') + couleur('jaune', tige(P, L, G)) + pl(G, r.g, 'bleu') + couleur('jaune', cylindre(P, 0, 0, z - 4, 6, 9)); },
  lecture(e, r) { const m = (r.g - r.p) / 2; return 'Perdre ' + r.p + ' €, ou gagner ' + r.g + ' €. En moyenne, **' + (m > 0 ? '+' : '') + nombre(m, 0) + ' €** par partie. ' + (r.g >= K * r.p ? '**Tu acceptes.** Il a fallu deux fois la mise.' : m > 0 ? '**Tu refuses quand même**, alors que le jeu est bon pour toi.' : m === 0 ? 'Jeu équitable, et pourtant **ça ne te dit rien**.' : 'Tu refuses, et tu as raison.'); }
};
