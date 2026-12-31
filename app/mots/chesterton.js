/* Une barrière, un brouillard derrière, et ce qu'il cache. */
machine = {
  titre: 'Pourquoi est-elle là ?',
  explication: 'Une barrière en jaune, en travers du chemin. Toi, en bleu. Tu ne vois aucune raison. Enlève-la tout de suite, ou va d\'abord chercher pourquoi elle est là.',
  cadrage: { points: [[-110, -50, -15], [110, -50, -15], [-110, 50, -15], [110, 50, -15], [40, -30, 50]], azimut: 58, elevation: 34, hauteur: 280 },
  reglages: [], boutons: [{ id: 'b', nom: 'Enlever la barrière' }, { id: 'c', nom: 'Chercher pourquoi' }, { id: 'z', nom: 'Rejouer' }], etat: { b: 1, c: 0 },
  appuie(id, e) { if (id === 'b') e.b = 0; else if (id === 'c') e.c = 1; else { e.b = 1; e.c = 0; } },
  dessine(e, r, P) { const pris = !e.b && !e.c, bx = pris ? -34 : 62, l = [{ x: pris ? -70 : -60, y: 6, svg: couleur('bleu', pris ? boite(P, -88, 0, 0, 26, 10, 9, 4) : cylindre(P, -60, 6, 0, 8, 26)) }]; if (e.b) for (const y of [-36, -12, 12, 36]) l.push({ x: 0, y, svg: couleur('jaune', boite(P, -3, y - 3, 0, 6, 6, 32, 1) + (y < 36 ? boite(P, -2, y + 3, 12, 4, 18, 5, 1) + boite(P, -2, y + 3, 22, 4, 18, 5, 1) : '')) }); if (e.c || pris) l.push({ x: bx, y: 2, svg: couleur('rouge', boite(P, bx - 16, -9, 8, 34, 20, 18, 5) + boite(P, bx - 27, -5, 16, 13, 12, 12, 4)) }); else for (let i = 0; i < 6; i++) { const x = 40 + (i % 3) * 24, y = -22 + Math.floor(i / 3) * 38; l.push({ x, y, svg: boite(P, x - 12, y - 17, 0, 23, 35, 34, 9) }); } return socle(P, -110, -50, 220, 100) + range(P, l); },
  lecture(e) { return e.b ? (e.c ? '**Un taureau.** Voilà pourquoi. Maintenant, tu peux décider : le déplacer d\'abord, ou laisser la barrière.' : 'Une barrière, du brouillard derrière. « Elle ne sert à rien », non ?') : e.c ? 'Tu savais pour le taureau, et tu as ouvert quand même. **C\'est ton choix, et il est éclairé.** Cours.' : '**Le taureau, lui, savait pourquoi elle était là.**'; }
};
