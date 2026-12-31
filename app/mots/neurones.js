/* Deux entrées, deux neurones au milieu, une sortie. Règle les poids pour apprendre « l'un ou l'autre, pas les deux ». */
const f = (a, b, r) => { const h1 = Math.max(0, a + b), h2 = Math.max(0, a + b - 1); return { h1, h2, s: Math.max(0, Math.min(1.5, h1 + r.w * h2)) }; }, C = [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]];
machine = {
  titre: 'Règle un poids, il apprend',
  explication: 'Le but : sortir 1 quand une seule entrée est allumée, 0 sinon. Un seul poids est mal réglé, celui du gros fil. Teste les quatre cas, et trouve la valeur qui les rend tous justes.',
  cadrage: { points: [[-110, -56, -15], [110, -56, -15], [-110, 56, -15], [110, 56, -15], [84, 0, 66]], azimut: 58, elevation: 34, hauteur: 300 },
  reglages: [{ id: 'w', nom: 'Poids à régler', min: -3, max: 1, pas: .1, valeur: 0 }], boutons: [{ id: 'c', nom: 'Changer les entrées' }], etat: { c: 3 },
  appuie(id, e) { e.c = (e.c + 1) % 4; },
  dessine(e, r, P) { const [a, b, v] = C[e.c], o = f(a, b, r), E = [[-84, -28, a], [-84, 28, b]], M = [[-4, -28, o.h1 / 2], [-4, 28, o.h2 / 2]], S = [78, 0, o.s]; let s = socle(P, -110, -56, 220, 112); for (const x of E) for (const m of M) s += trait(P, [x[0], x[1], .5], [m[0], m[1], .5], x[2] ? 'hi' : 'lo'); s += trait(P, [-4, -28, .5], [78, 0, .5]) + couleur(r.w < 0 ? 'rouge' : 'bleu', tige(P, [-4, 28, 1], [78, 0, 1])); const n = (q, c) => ({ x: q[0], y: q[1], svg: q[2] > .02 ? couleur(c, cylindre(P, q[0], q[1], 0, 11, 6 + q[2] * 34)) : cylindre(P, q[0], q[1], 0, 11, 4) }); return s + range(P, [...E.map(q => n(q, 'jaune')), ...M.map(q => n(q, 'bleu')), n(S, Math.abs(o.s - v) < .06 ? 'bleu' : 'rouge')]); },
  lecture(e, r) { const [a, b, v] = C[e.c], o = f(a, b, r), n = C.filter(c => Math.abs(f(c[0], c[1], r).s - c[2]) < .06).length; return 'Entrées ' + a + ' et ' + b + ' : il répond **' + nombre(o.s) + '**, on veut ' + v + '. **' + n + ' cas justes sur 4.** ' + (n === 4 ? 'Appris, avec un poids de ' + nombre(r.w) + '.' : 'Continue de régler.'); }
};
