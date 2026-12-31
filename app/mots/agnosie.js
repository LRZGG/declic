/* Les mêmes pièces, dispersées ou assemblées. */
const Z = [['', -78, -30, 0, 0, 0, 3, 46], ['bleu', -40, 34, 0, -14, 22, 8, 5], ['bleu', 78, 30, 0, 14, 30, 8, 5]];
machine = {
  titre: 'Toutes les pièces, et rien',
  explication: 'Un objet, en pièces détachées. Tu vois chaque morceau parfaitement : une tige, deux lames bleues, des disques rouges, un point jaune. Fais glisser vers l\'assemblage. Aucune pièce ne s\'ajoute. À un moment, tu ne vois plus des pièces.',
  cadrage: { points: [[-104, -58, -15], [104, -58, -15], [-104, 58, -15], [104, 58, -15], [0, 0, 78]], azimut: 56, elevation: 34, hauteur: 300 },
  reglages: [{ id: 't', nom: 'Assemblage (%)', min: 0, max: 100, pas: 5, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const k = r.t / 100, m = (a, b) => a + (b - a) * k, l = []; l.push({ x: m(-78, 0), y: m(-30, 0), svg: cylindre(P, m(-78, 0), m(-30, 0), 0, 2.6, 46) }); for (const [x, y, dx, z] of [[-40, 34, -13, 16], [82, 30, 13, 24]]) { const X = m(x, dx), Y = m(y, 0); l.push({ x: X, y: Y + .1, svg: couleur('bleu', boite(P, X - 11, Y - 4, m(0, z), 22, 8, 3, 3)) }); } for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, X = m([-10, 34, 60, -84, 18, 88][i], 14 * Math.cos(a)), Y = m([-44, -40, 2, 20, 42, -36][i], 13 * Math.sin(a)); l.push({ x: X, y: Y + k * 20, svg: couleur('rouge', cylindre(P, X, Y, m(0, 46), 9, 5)) }); } l.push({ x: m(-6, 0), y: m(0, 0) + k * 60, svg: couleur('jaune', cylindre(P, m(-6, 0), 0, m(0, 50), 7, 6)) }); return socle(P, -104, -58, 208, 116) + range(P, l); },
  lecture(e, r) { return r.t < 40 ? 'Dix pièces. Tu peux toutes les décrire, au millimètre. **C\'est quoi ?**' : r.t < 85 ? 'Ça se rapproche. Il y a un instant où ça bascule, et tu ne l\'as pas décidé.' : '**Une fleur.** Tu ne peux plus ne pas la voir. Pour le docteur P., il y aurait encore dix pièces, très bien décrites.'; }
};
