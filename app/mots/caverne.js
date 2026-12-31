/* Trois objets, une seule ombre. On ne voit que le mur, sauf si on se retourne. */
const N = ['un cylindre', 'un cube allongé', 'une simple plaque'];
machine = {
  titre: 'La même ombre pour trois objets',
  explication: 'Tu es assis face au mur, et tu ne vois que l\'ombre. Devine l\'objet, puis retourne-toi. Change ensuite d\'objet : sur le mur, rien ne bouge.',
  cadrage: { points: [[-104, -62, -15], [104, -62, -15], [-104, 62, -15], [104, 62, -15], [-80, -56, 96], [80, -56, 96]], azimut: 58, elevation: 24, hauteur: 310 },
  reglages: [{ id: 'l', nom: 'Distance de la lampe', min: 40, max: 100, pas: 5, valeur: 70 }], boutons: [{ id: 'v', nom: 'Me retourner' }, { id: 'o', nom: 'Autre objet' }], etat: { v: 0, o: 0 },
  appuie(id, e) { if (id === 'v') e.v = 1 - e.v; else e.o = (e.o + 1) % 3; },
  dessine(e, r, P) { const g = 1 + 55 / r.l, w = 14 * g, h = Math.min(86, 34 * g), M = -50; let s = socle(P, -104, -62, 208, 124) + boite(P, -88, -58, 0, 176, 8, 92, 1);
    s += couleur('rouge', plaque(P, [[-w, M, 1], [w, M, 1], [w, M, h], [-w, M, h]], 3));
    if (!e.v) return s + boite(P, -88, 34, 0, 176, 6, 10, 1) + cylindre(P, 0, 50, 0, 8, 6);
    const y = 5, ob = e.o === 0 ? cylindre(P, 0, y, 0, 14, 34) : e.o === 1 ? boite(P, -14, y - 14, 0, 28, 28, 34, 1) : boite(P, -14, y - 1.5, 0, 28, 3, 34, .5); return s + couleur('bleu', ob) + couleur('jaune', cylindre(P, 0, 50, 0, 5, 16)); },
  lecture(e) { return e.v ? 'C\'est **' + N[e.o] + '**. Son ombre est la même que celle des deux autres.' : '**Un rectangle.** Boîte, tube, feuille de carton ? D\'ici, impossible de savoir.'; }
};
