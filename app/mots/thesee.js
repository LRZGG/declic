/* Douze planches changées une à une. Les vieilles servent à remonter un second bateau. */
const D = [10, 20, 27, 32, 34, 35, 35, 34, 32, 28, 21, 11];
machine = {
  titre: 'Lequel est le vrai bateau ?',
  explication: 'Devant, le bateau qui navigue : en bleu, ses planches neuves. Derrière, quelqu\'un remonte les vieilles planches, dans l\'ordre. Va jusqu\'à douze, et choisis.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -30, 62]], azimut: 58, elevation: 36, hauteur: 310 },
  reglages: [{ id: 'n', nom: 'Planches remplacées', min: 0, max: 12, pas: 1, valeur: 5 }], boutons: [], etat: {},
  dessine(e, r, P) { const b = (Y, f) => { const l = []; D.forEach((d, i) => { const x = -90 + i * 15, t = f(i); if (t === null) return; const h = 12 + 9 * Math.abs(i - 5.5) / 5.5; l.push({ x, y: Y, svg: couleur(t, boite(P, x, Y - d / 2, 0, 13.5, d, h, 1.5)) }); }); return range(P, l); };
    let s = socle(P, -112, -62, 224, 124) + b(-30, i => i < r.n ? 'jaune' : null); if (r.n === 12) s += cylindre(P, 0, -30, 12, 2.2, 42);
    return s + b(29, i => i < r.n ? 'bleu' : 'jaune') + cylindre(P, 0, 29, 12, 2.2, 42); },
  lecture(e, r) { return r.n === 0 ? 'Le bateau d\'origine. **Douze vieilles planches.** Pas de question.' : r.n < 12 ? '**' + r.n + ' planches neuves sur 12.** Est-ce encore le bateau de Thésée ?' : '**Deux bateaux.** L\'un a l\'histoire et l\'usage, l\'autre a le bois. Lequel est celui de Thésée ?'; }
};
