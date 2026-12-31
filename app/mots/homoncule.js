/* Le corps tel qu'il est, puis tel que le cerveau le dessine. Proportions approchées. */
const mi = (a, b, t) => a + (b - a) * t;
machine = {
  titre: 'Ton corps, vu par ton cerveau',
  explication: 'À gauche du curseur, le corps tel qu\'il est. À droite, chaque partie prend la taille de la place qu\'elle occupe dans le cerveau, pour le toucher. En rouge, les mains. En jaune, les lèvres. Proportions approchées.',
  cadrage: { points: [[-84, -34, -15], [84, -34, -15], [-84, 34, -15], [84, 34, -15], [0, 0, 134]], azimut: 58, elevation: 22, hauteur: 320 },
  reglages: [{ id: 't', nom: 'Du corps au cerveau (%)', min: 0, max: 100, pas: 5, valeur: 100 }], boutons: [], etat: {},
  dessine(e, r, P) { const t = r.t / 100, j = mi(46, 24, t), jl = mi(8, 5, t), tr = mi(40, 20, t), tl = mi(15, 9, t), te = mi(9, 21, t), th = mi(18, 38, t), m = mi(4, 14, t), le = mi(1.5, 8, t), bl = mi(36, 46, t), z1 = j, z2 = j + tr, by = z2 - 6; let s = socle(P, -84, -34, 168, 68); for (const x of [-8, 8]) s += boite(P, x - jl / 2 - 1, -5, 0, jl, 10, j, 2); s += boite(P, -tl, -7, z1, 2 * tl, 14, tr, 3); for (const d of [-1, 1]) s += tige(P, [d * tl, 0, by], [d * (tl + bl), 0, by - 4]); s += boite(P, -te / 1.3, -te / 1.6, z2 + 1, te * 1.54, te * 1.25, th, 5) + couleur('jaune', boite(P, -te / 2, te / 1.6, z2 + 3, te, le, le * 1.1 + 2, 2)); for (const d of [-1, 1]) { const x = d * (tl + bl); s += couleur('rouge', boite(P, x - m, -m * .4, by - 6 - m * .4, 2 * m, m * .9 + 3, m * 1.7 + 3, 3)); } return s; },
  lecture(e, r) { return r.t < 15 ? '**Le corps réel.** Le dos est grand, les mains sont petites.' : r.t < 85 ? 'Les mains et la bouche gonflent, le dos fond.' : '**Le petit bonhomme du cerveau.** Tes mains et tes lèvres prennent presque toute la place. Ton dos, presque rien.'; }
};
