/* Deux portes éclairées. Recule, et tu verras les autres. */
const O = ['A', 'B', 'un mélange', 'attendre', 'demander', 'plus petit', 'ne rien faire'], PX = [0, 0, -1, 1, -2, 2, -3];
machine = {
  titre: 'Recule d\'un pas',
  explication: 'On te montre deux portes, en rouge, bien encadrées. Recule : le cadre s\'élargit, et d\'autres portes apparaissent, en bleu. Elles étaient là depuis le début.',
  cadrage: { points: [[-114, -50, -15], [114, -50, -15], [-114, 58, -15], [114, 58, -15], [0, -40, 62]], azimut: 60, elevation: 32, hauteur: 290 },
  reglages: [{ id: 'r', nom: 'Reculer', min: 0, max: 5, pas: 1, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const X = [-14, 14, -43, 43, -72, 72, -101], w = 22; let s = socle(P, -114, -50, 228, 108); s += range(P, X.map((x, i) => ({ x, y: -36, svg: couleur(i < 2 ? 'rouge' : i < 2 + r.r ? 'bleu' : '', boite(P, x - w / 2 + (i === 6 ? 3 : 0), -40, 0, w, 6, i < 2 + r.r ? 50 : 1, 1)) }))); const g = 30 + (r.r >= 5 ? 82 : Math.ceil(r.r / 2) * 29), y = 6 + r.r * 8; return s + rayon(P, [0, y, 14], [-g, -34, 2]) + rayon(P, [0, y, 14], [Math.min(112, g), -34, 2]) + couleur('jaune', cylindre(P, 0, y, 0, 8, 28)); },
  lecture(e, r) { const n = r.r; return n === 0 ? '« C\'est A ou B. » **Deux portes, et tu compares déjà.**' : 'En reculant, tu vois aussi : **' + O.slice(2, 2 + n).join(', ') + '**. ' + (n >= 5 ? 'Sept portes. Qui t\'a dit qu\'il n\'y en avait que deux ?' : ''); }
};
