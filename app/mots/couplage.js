/* Une guirlande : tout en série, ou chacun sur son fil. */
machine = {
  titre: 'Une ampoule grille',
  explication: 'Huit ampoules. À l\'ancienne, le courant traverse chacune pour atteindre la suivante. Sur la nouvelle, chacune a son fil. Grille-en une, puis change de montage.',
  cadrage: { points: [[-114, -36, -15], [114, -36, -15], [-114, 36, -15], [114, 36, -15], [0, 0, 44]], azimut: 60, elevation: 34, hauteur: 250 },
  reglages: [{ id: 'g', nom: 'Ampoule grillée (0 : aucune)', min: 0, max: 8, pas: 1, valeur: 4 }], boutons: [{ id: 'm', nom: 'Changer de montage' }], etat: { m: 0 },
  appuie(id, e) { e.m = 1 - e.m; },
  dessine(e, r, P) { let s = socle(P, -114, -36, 228, 72); const X = i => -88 + i * 25; if (e.m) { s += tige(P, [-106, -24, 1], [X(7), -24, 1]); for (let i = 0; i < 8; i++) s += trait(P, [X(i), -24, 1], [X(i), 8, 1]); } else s += tige(P, [-106, 8, 1], [X(7), 8, 1]); return s + range(P, Array.from({ length: 8 }, (_, i) => { const k = i + 1 === r.g, on = r.g === 0 || (e.m ? !k : false); return { x: X(i), y: 8, svg: cylindre(P, X(i), 8, 0, 6, 10) + couleur(k ? 'rouge' : on ? 'jaune' : '', cylindre(P, X(i), 8, 10, 8, 16)) }; })); },
  lecture(e, r) { return r.g === 0 ? 'Tout est allumé. **Rien ne distingue les deux montages**, tant que rien ne casse.' : e.m ? 'L\'ampoule ' + r.g + ' est grillée, **les 7 autres restent allumées**. Couplage faible.' : 'L\'ampoule ' + r.g + ' est grillée, **les 8 sont éteintes**. Couplage fort.'; }
};
