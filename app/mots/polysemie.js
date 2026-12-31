/* Le mot « souris », trois sens, et des voisins qui votent. Poids inventés, normalisés. */
const C = [['« … souris … »', [1, 1, 1]], ['« Le chat guette la souris. »', [9, .6, .1]], ['« Clique avec la souris. »', [.4, 9, .1]], ['« Souris, on prend la photo ! »', [.2, .3, 9]], ['« La souris est morte. »', [4, 3, 0]]], N = ['l\'animal', 'l\'objet', 'le verbe'];
machine = {
  titre: 'Un mot, trois portes',
  explication: 'Au centre, le mot « souris ». Trois colonnes, trois sens : l\'animal, l\'objet, le verbe. Seul, il reste indécis. Change la phrase : ce sont les mots voisins qui votent. Poids inventés pour l\'exemple.',
  cadrage: { points: [[-104, -56, -15], [104, -56, -15], [-104, 56, -15], [104, 56, -15], [0, -30, 84]], azimut: 58, elevation: 34, hauteur: 300 },
  reglages: [{ id: 'c', nom: 'Phrase', min: 1, max: 5, pas: 1, valeur: 1 }], boutons: [], etat: {},
  dessine(e, r, P) { const v = C[r.c - 1][1], t = v.reduce((a, b) => a + b, 0), X = [-64, 0, 64]; let s = socle(P, -104, -56, 208, 112); X.forEach((x, i) => { if (v[i] / t > .08) s += rayon(P, [0, 30, 1], [x, -16, 1]); }); s += range(P, X.map((x, i) => ({ x, y: -24, svg: couleur(v[i] === Math.max(...v) && v[i] / t > .4 ? 'rouge' : 'bleu', cylindre(P, x, -24, 0, 16, 1 + v[i] / t * 80)) }))); return s + couleur('jaune', boite(P, -34, 18, 0, 68, 26, 9, 3) + texte(P, 0, 36, 9.2, 'souris', 15)); },
  lecture(e, r) { const [p, v] = C[r.c - 1], t = v.reduce((a, b) => a + b, 0), m = v.indexOf(Math.max(...v)), q = Math.round(100 * v[m] / t); return p + ' ' + (r.c === 1 ? '**Impossible de trancher**, un tiers chacun.' : q < 70 ? '**Encore ambigu** : ' + N[m] + ' à ' + q + ' %. Il faut une phrase de plus.' : 'C\'est **' + N[m] + '**, à ' + q + ' %.'); }
};
