/* Le même plan posé sur trois problèmes différents. */
const PB = ['une appli météo', 'une boutique', 'un jeu'], F = [(P, x, y) => cylindre(P, x, y, 5, 9, 10), (P, x, y) => boite(P, x - 9, y - 9, 5, 18, 18, 10, 1), (P, x, y) => boite(P, x - 5, y - 11, 5, 10, 22, 16, 1)];
machine = {
  titre: 'Un plan, plusieurs maisons',
  explication: 'En jaune, le plan : une pièce au centre, trois autour, des liens. Change de projet : les pièces changent, le plan reste. C\'est ce plan qui a un nom, pas le code.',
  cadrage: { points: [[-106, -62, -15], [106, -62, -15], [-106, 62, -15], [106, 62, -15], [0, -40, 34]], azimut: 56, elevation: 40, hauteur: 290 },
  reglages: [], boutons: [{ id: 'p', nom: 'Autre projet' }, { id: 'v', nom: 'Le plan seul, ou habillé' }], etat: { p: 0, v: 1 },
  appuie(id, e) { if (id === 'p') { e.p = (e.p + 1) % 3; e.v = 1; } else e.v = 1 - e.v; },
  dessine(e, r, P) { const pts = [[-52, 0], [48, -40], [64, 0], [48, 40]]; let s = socle(P, -106, -62, 212, 124); for (const q of pts.slice(1)) s += couleur('jaune', tige(P, [-52, 0, 1], [q[0], q[1], 1])); s += range(P, pts.map(q => ({ x: q[0], y: q[1], svg: couleur('jaune', cylindre(P, q[0], q[1], 0, 16, 5)) }))); return e.v ? s + range(P, pts.map((q, i) => ({ x: q[0], y: q[1], svg: couleur(i ? 'bleu' : 'rouge', F[e.p](P, q[0], q[1])) }))) : s; },
  lecture(e) { return e.v ? 'Projet : **' + PB[e.p] + '**. Une pièce qui prévient, trois qui écoutent. Le même plan que les deux autres.' : '**Le plan tout nu.** Dis son nom à un collègue, il voit déjà tout ça.'; }
};
