/* y = a × secret + une petite erreur, modulo 23. */
const Q = 23, A = [1, 3, 4, 6, 7, 9, 10, 12, 13, 15, 16, 18, 20, 21], E = [.6, -.9, .3, -1, .8, -.4, 1, -.7, .5, -.2, .9, -.6, -1, .4];
const y = (a, s, e) => (((a * s + e) % Q) + Q) % Q;
machine = {
  titre: 'Le brouillard qui protège',
  explication: 'Chaque pion est une équation. En rayons, là où il devrait tomber. Sans erreur, une division donne le secret. Avec une toute petite erreur, la méthode du collège s\'écroule, et il faut chercher.',
  cadrage: { points: [[-116, -62, -15], [116, -62, -15], [-116, 62, -15], [116, 62, -15], [0, -50, 22]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'b', nom: 'Taille de l\'erreur', min: 0, max: 3, pas: 1, valeur: 0 }, { id: 'n', nom: 'Nombres secrets à trouver', min: 1, max: 12, pas: 1, valeur: 1 }], boutons: [{ id: 'n', nom: 'Changer de secret' }],
  etat: { s: 5 }, appuie(id, e) { e.s = [5, 8, 3, 11, 17, 6][([5, 8, 3, 11, 17, 6].indexOf(e.s) + 1) % 6]; },
  dessine(e, r, P) {
    const X = a => -104 + a * 9.6, Y = v => 50 - v * 4.4; let s = socle(P, -116, -62, 232, 124);
    for (let i = 0; i <= Q; i += 5) s += trait(P, [X(0), Y(i), 0], [X(22), Y(i), 0], 'lo');
    const l = A.map((a, i) => { const v = y(a, e.s, Math.round(E[i] * r.b)), w = y(a, e.s, 0); s += Math.abs(v - w) > .1 && Math.abs(v - w) < 10 ? rayon(P, [X(a), Y(w), .5], [X(a), Y(v), .5]) : ''; return { x: X(a), y: Y(v), z: 0, svg: couleur(r.b ? 'rouge' : 'bleu', cylindre(P, X(a), Y(v), 0, 4.2, 9)) }; });
    return s + range(P, l);
  },
  lecture(e, r) { const n = r.n, t = Math.pow(Q, n), f = t < 1e6 ? String(Math.round(t)).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') : 'environ 10 puissance ' + Math.floor(Math.log10(t)); return r.b ? 'Avec l\'erreur, tout essayer ferait **' + f + ' secrets**. ' + (n < 3 ? 'Ajoute des nombres secrets.' : 'ML-KEM-768 en cache 768, avec un modulo de 3\u00a0329.') : 'Sans erreur : ' + (n > 1 ? n + ' équations suffisent' : 'une équation suffit') + ', ' + (n > 1 ? 'c\'est du calcul de lycée.' : 'le secret est **' + e.s + '**.'); }
};
