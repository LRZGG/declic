/* Une rangée d'idées sur le télétravail, et la fenêtre de ce qu'on ose dire. */
const I = ['le bureau, 6 jours sur 7', 'le bureau tous les jours', 'un jour de télétravail', 'deux jours', 'trois jours', 'quatre jours', 'plus de bureau du tout', 'la semaine de quatre jours', 'choisir ses horaires', 'choisir son salaire', 'plus de chefs'];
machine = {
  titre: 'Ce qu\'on ose proposer',
  explication: 'Onze idées sur le travail, de la plus stricte à la plus folle. En bleu, celles qu\'on peut défendre en réunion. Lance une idée extrême et recommence : personne ne l\'adopte, mais la fenêtre glisse. Exemple inventé.',
  cadrage: { points: [[-116, -44, -15], [116, -44, -15], [-116, 44, -15], [116, 44, -15], [0, 0, 52]], azimut: 60, elevation: 34, hauteur: 280 },
  reglages: [{ id: 'l', nom: 'Largeur de la fenêtre', min: 1, max: 3, pas: 1, valeur: 1 }], boutons: [{ id: 'x', nom: 'Lancer une idée extrême' }, { id: 'z', nom: 'Revenir au début' }], etat: { c: 2, t: 2 },
  appuie(id, e) { e.c = id === 'z' ? 2 : Math.min(9, e.c + 1); }, pas(dt, e) { const d = e.c - e.t; if (Math.abs(d) < .01) { e.t = e.c; return false; } e.t += d * Math.min(1, dt * 5); return true; },
  dessine(e, r, P) { const X = i => -100 + i * 20, w = (2 * r.l + 1) * 20, a = Math.max(-112, X(e.t) - w / 2), b = Math.min(112, X(e.t) + w / 2); let s = socle(P, -116, -44, 232, 88) + boite(P, a, -34, 0, b - a, 4, 46, 1); s += range(P, I.map((_, i) => { const on = Math.abs(i - e.t) <= r.l + .3; return { x: X(i), y: -6, svg: couleur(on ? 'bleu' : '', boite(P, X(i) - 7.5, -14, 0, 15, 18, on ? 24 : 8, 2)) }; })); if (e.c > 2) s += couleur('rouge', cylindre(P, X(Math.min(10, e.c + r.l + 1)), -6, 8, 5, 18)); return s + couleur('jaune', boite(P, a, 14, 0, b - a, 6, 5, 1)); },
  lecture(e, r) { const lo = Math.max(0, e.c - r.l), hi = Math.min(10, e.c + r.l); return 'On peut en parler sans rougir : de **« ' + I[lo] + ' »** à **« ' + I[hi] + ' »**. ' + (e.c >= 8 ? 'Et l\'idée du début passe maintenant pour rétrograde.' : e.c > 2 ? 'Ce qui était extrême hier est devenu le bord.' : ''); }
};
