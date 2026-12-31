/* Une chaîne publie, tous ses abonnés réagissent. Elle ne connaît que leur nombre. */
const pos = (i, n) => { const a = (-62 + 124 * (n < 2 ? .5 : i / (n - 1))) * Math.PI / 180; return [-62 + 150 * Math.cos(a) * .98, 50 * Math.sin(a)]; };
machine = {
  titre: 'Un seul publie, tous sont prévenus',
  explication: 'La tour rouge publie sans savoir qui écoute. Chaque abonné décide seul de ce qu\'il fait. Ajoute ou retire des abonnés : le code de la tour ne change pas.',
  cadrage: { points: [[-100, -64, -15], [108, -64, -15], [-100, 64, -15], [108, 64, -15], [-62, 0, 74]], azimut: 60, elevation: 34, hauteur: 280 },
  reglages: [{ id: 'n', nom: 'Nombre d\'abonnés', min: 0, max: 7, pas: 1, valeur: 4 }], boutons: [{ id: 'pub', nom: 'Publier' }],
  etat: { t: 9, k: 0 },
  appuie(id, e) { e.t = 0; e.k++; },
  pas(dt, e) { if (e.t > 2.4) return false; e.t += dt; return true; },
  dessine(e, r, P) {
    const n = Math.round(r.n), q = Math.min(1, e.t / .7), on = e.t > .7 && e.t < 2.3, s0 = [-62, 0, 40]; let s = socle(P, -100, -64, 208, 128);
    const ab = Array.from({ length: n }, (_, i) => pos(i, n));
    s += ab.map(p => rayon(P, [s0[0], s0[1], 2], [p[0], p[1], 2])).join('');
    const l = [{ x: -62, y: 0, z: 0, svg: couleur('rouge', cylindre(P, -62, 0, 0, 12, 46)) }, ...ab.map(p => ({ x: p[0], y: p[1], z: 0, svg: on ? couleur('bleu', boite(P, p[0] - 9, p[1] - 9, 0, 18, 18, 26, 3)) : boite(P, p[0] - 9, p[1] - 9, 0, 18, 18, 14, 3) }))];
    if (e.t < .7) l.push(...ab.map(p => { const x = s0[0] + (p[0] - s0[0]) * q, y = p[1] * q; return { x: x + 1, y, z: 0, svg: bille(P, x, y, 2, 4.5) }; }));
    return s + range(P, l);
  },
  lecture(e, r) { const n = Math.round(r.n); return (e.k ? e.k + (e.k > 1 ? ' vidéos publiées. ' : ' vidéo publiée. ') : '') + '**' + n + (n > 1 ? ' abonnés prévenus' : ' abonné prévenu') + '** à chaque fois' + (n ? ', en un seul appel.' : ' : la tour publie quand même.'); }
};
