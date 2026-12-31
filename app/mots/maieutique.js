/* Le carré du Ménon : doubler une surface, sans qu'on te donne la réponse. */
machine = {
  titre: 'Le carré que Socrate fait trouver',
  explication: 'Dans le Ménon, Platon montre Socrate face à un jeune esclave qui n\'a jamais appris la géométrie. Le carré du bas fait 2 sur 2, donc 4 cases. Trouve un carré de 8 cases. Il ne répond que par des questions.',
  cadrage: { points: [[-84, -84, -10], [84, -84, -10], [-84, 84, -10], [84, 84, -10], [0, 0, 24]], azimut: 45, elevation: 48, hauteur: 300 },
  reglages: [{ id: 'c', nom: 'Côté du grand carré', min: 2, max: 4, pas: .1, valeur: 4 }], boutons: [{ id: 'd', nom: 'Et la diagonale ?' }], etat: { d: 0 },
  appuie(id, e) { e.d = 1 - e.d; },
  dessine(e, r, P) { const u = 28, c = e.d ? 0 : r.c * u; let s = socle(P, -80, -80, 160, 160); for (let i = -2; i <= 2; i++) s += trait(P, [i * u, -56, .2], [i * u, 56, .2], 'lo') + trait(P, [-56, i * u, .2], [56, i * u, .2], 'lo');
    if (e.d) s += couleur('rouge', plaque(P, [[0, -56, 1], [56, 0, 1], [0, 56, 1], [-56, 0, 1]], 1)); else s += couleur(Math.abs(r.c * r.c - 8) < .25 ? 'rouge' : 'jaune', boite(P, -56, -56, 0, c, c, 4, .5));
    return s + couleur('bleu', boite(P, -56, -56, e.d ? 1 : 4, 2 * u, 2 * u, 6, .5)) + (e.d ? trait(P, [-56, 0, 7.5], [0, -56, 7.5]) : ''); },
  lecture(e, r) { const a = r.c * r.c; return e.d ? 'Le carré posé sur la diagonale contient quatre demi-carrés de 2 cases : **8 exactement**. Tu l\'as vu, on ne te l\'a pas dit.' : Math.abs(r.c - 4) < .05 ? 'Tu as doublé le côté. Compte : **16 cases**. Est-ce le double, ou plus ?' : Math.abs(r.c - 3) < .05 ? 'Côté 3, **9 cases**. Presque. Faut-il plus petit, ou plus grand ?' : 'Côté ' + nombre(r.c) + ' : **' + nombre(a, 2) + ' cases**. ' + (Math.abs(a - 8) < .25 ? 'Tout près. Mais avec quelle ligne tomber pile ?' : a > 8 ? 'Trop. Que ferais-tu ?' : 'Pas assez. Que ferais-tu ?'); }
};
