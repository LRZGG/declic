/* Cinq façons de trancher. Chaque cas nouveau regarde les anciens. */
machine = {
  titre: 'Le premier passage fait le chemin',
  explication: 'Cinq façons de trancher la même question. Chaque nouveau cas choisit, en regardant plus ou moins ce qu\'on a décidé avant. Juge vingt cas, puis recommence : le chemin se creuse, mais pas toujours au même endroit.',
  cadrage: { points: [[-108, -40, -15], [108, -40, -15], [-108, 40, -15], [108, 40, -15], [0, 0, 96]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Poids du passé (%)', min: 0, max: 100, pas: 5, valeur: 80 }], boutons: [{ id: 'u', nom: 'Un cas' }, { id: 'v', nom: 'Vingt' }, { id: 'z', nom: 'Effacer' }], etat: { n: [1, 3, 1, 0, 1] },
  appuie(id, e, r) { if (id === 'z') { e.n = [0, 0, 0, 0, 0]; return; } for (let k = 0; k < (id === 'u' ? 1 : 20); k++) { const t = e.n.reduce((a, b) => a + b, 0), q = r.p / 100, w = e.n.map(x => (1 - q) + q * (t ? 5 * (x / t) ** 1.6 : 1) + .01), s = w.reduce((a, b) => a + b, 0); let u = Math.random() * s, i = 0; while (i < 4 && (u -= w[i]) > 0) i++; e.n[i]++; } },
  dessine(e, r, P) { const t = Math.max(6, ...e.n), M = Math.max(...e.n); return socle(P, -108, -40, 216, 80) + range(P, e.n.map((n, i) => { const x = -80 + i * 40, b = boite(P, x - 14, -20, 0, 28, 40, 1 + n / t * 86, 2); return { x, y: 0, svg: n && n === M ? couleur('rouge', b) : b }; })); },
  lecture(e, r) { const t = e.n.reduce((a, b) => a + b, 0), m = Math.max(...e.n); return t ? t + (t > 1 ? ' cas jugés' : ' cas jugé') + '. **' + Math.round(100 * m / t) + ' %** ont suivi la même voie. ' + (t < 10 ? 'Tout est encore ouvert.' : m / t > .7 ? 'Un avocat sait à quoi s\'attendre.' : 'Difficile de prévoir la prochaine décision.') : 'Aucun cas jugé. **Le prochain ouvrira le chemin.**'; }
};
