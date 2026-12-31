/* Trois étapes à la suite. Le débit de sortie est celui de la plus étroite. */
machine = {
  titre: 'L\'étape la plus étroite commande',
  explication: 'Le bleu est ce qui passe. En rouge, le goulot. Élargis une autre étape : rien ne change à la sortie. Élargis celle-là : tout avance, et le goulot se déplace.',
  cadrage: { points: [[-122, -44, -15], [122, -44, -15], [-122, 44, -15], [122, 44, -15], [0, 0, 34]], azimut: 62, elevation: 34, hauteur: 230 },
  reglages: [{ id: 'a', nom: 'Étape 1', min: 1, max: 10, pas: 1, valeur: 9 }, { id: 'b', nom: 'Étape 2', min: 1, max: 10, pas: 1, valeur: 3 }, { id: 'c', nom: 'Étape 3', min: 1, max: 10, pas: 1, valeur: 7 }],
  boutons: [], etat: {},
  dessine(etat, r, P) {
    const v = [r.a, r.b, r.c], m = Math.min(...v), q = w => w * 3.4;
    let s = socle(P, -122, -44, 244, 88);
    const bloc = (i, dev) => { const x = -100 + i * 70, w = q(v[i]), b = boite(P, x, dev ? w : -w - 6, 0, 60, 6, 22, 2); return v[i] === m ? couleur('rouge', b) : b; };
    for (let i = 0; i < 3; i++) s += bloc(i, 0);
    s += couleur('bleu', boite(P, -112, -q(m) + 1, 0, 224, 2 * q(m) - 2, 7, 2));
    for (let i = 0; i < 3; i++) s += bloc(i, 1);
    return s + [0, 1, 2].map(i => texte(P, -70 + i * 70, 41, .3, i + 1, 13)).join('');
  },
  lecture(etat, r) { const v = [r.a, r.b, r.c], m = Math.min(...v), g = v.map((x, i) => x === m ? i + 1 : 0).filter(Boolean); return 'Sortie : **' + m + ' par minute**. ' + (g.length > 1 ? 'Goulots : étapes ' + g.join(' et ') + '.' : 'Goulot : étape ' + g[0] + '. Les autres attendent.'); }
};
