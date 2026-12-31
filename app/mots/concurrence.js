/* Deux personnes ajoutent 1 au même compteur, chacune en trois gestes : lire, calculer, écrire. */
const J = ['lit', 'calcule', 'écrit'], ST = [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]];
const run = e => { let c = 0; const v = [0, 0]; for (let k = 0; k < e.n; k++) { const [q, g] = ST[e.m][k]; if (g === 0) v[q] = c; if (g === 1) v[q]++; if (g === 2) c = v[q]; } return { c, v }; };
machine = {
  titre: 'Un plus un égale un',
  explication: 'Au centre, un compteur partagé, à zéro. Deux tâches veulent y ajouter 1. Chacune lit, calcule, puis écrit. Avance geste par geste. Mélangées, elles lisent toutes les deux zéro.',
  cadrage: { points: [[-108, -46, -15], [108, -46, -15], [-108, 46, -15], [108, 46, -15], [0, 0, 64]], azimut: 58, elevation: 32, hauteur: 290 },
  reglages: [], boutons: [{ id: 'g', nom: 'Un geste' }, { id: 'm', nom: 'Mélangées, ou avec un verrou' }], etat: { m: 1, n: 6 },
  appuie(id, e) { if (id === 'm') { e.m = 1 - e.m; e.n = 0; } else e.n = e.n >= 6 ? 0 : e.n + 1; },
  dessine(e, r, P) { const o = run(e), col = (x, y, n, R, c) => { let s = cylindre(P, x, y, 0, R + 4, 3); for (let i = 0; i < n; i++) s += couleur(c, cylindre(P, x, y, 3 + i * 18, R, 17)); return s; }; let s = socle(P, -108, -46, 216, 92); const d = e.n ? ST[e.m][e.n - 1] : null; if (d && d[1] !== 1) s += couleur(d[0] ? 'rouge' : 'bleu', tige(P, [d[0] ? 58 : -58, 0, 2], [d[0] ? 22 : -22, 0, 2])); return s + range(P, [{ x: -76, y: 0, svg: col(-76, 0, o.v[0], 12, 'bleu') }, { x: 0, y: 0, svg: col(0, 0, o.c, 16, 'jaune') }, { x: 76, y: 0, svg: col(76, 0, o.v[1], 12, 'rouge') }]); },
  lecture(e) { const o = run(e); if (!e.n) return (e.m ? 'Mélangées. ' : 'Avec un verrou : une à la fois. ') + 'Compteur à **0**.'; const [q, g] = ST[e.m][e.n - 1]; return e.n < 6 ? 'La tâche ' + (q ? 'rouge ' : 'bleue ') + J[g] + '. Compteur : **' + o.c + '**.' : e.m ? 'Fini. Compteur : **1 au lieu de 2**. Un des deux ajouts a disparu, sans aucune erreur affichée.' : 'Fini. Compteur : **2**. Le verrou a fait attendre la seconde.'; }
};
