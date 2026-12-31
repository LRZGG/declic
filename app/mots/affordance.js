/* Une porte. Ce que la quincaillerie te dit, et ce que la porte veut. */
machine = {
  titre: 'La porte qui ment',
  explication: 'Le pion rouge arrive devant la porte. Une poignée dit « tire », une plaque dit « pousse ». Change l\'une, puis l\'autre. Quand les deux ne sont pas d\'accord, il se cogne.',
  cadrage: { points: [[-84, -64, -15], [84, -64, -15], [-84, 64, -15], [84, 64, -15], [0, 0, 92]], azimut: 55, elevation: 30, hauteur: 310 },
  reglages: [], boutons: [{ id: 'p', nom: 'Poignée, ou plaque' }, { id: 's', nom: 'S\'ouvre dans l\'autre sens' }], etat: { p: 1, s: 0 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { const tire = e.p, ok = tire === e.s; let s = socle(P, -84, -64, 168, 128) + boite(P, -80, -4, 0, 44, 8, 88, 1); const a = ok ? 1.15 * (e.s ? 1 : -1) : 0, w = 52, X = [-34, 0], Q = [X[0] + w * Math.cos(a), w * Math.sin(a)], quinc = (() => { const f = .82, x = X[0] + w * f * Math.cos(a), y = w * f * Math.sin(a); return e.p ? cylindre(P, x, y + 4, 38, 3, 16) : boite(P, x - 5, y + 2, 38, 10, 3, 18, 1); })(); const porte = plaque(P, [[...X, 1], [...Q, 1], [...Q, 82], [...X, 82]], 2) + couleur('jaune', quinc), pion = couleur('rouge', cylindre(P, -6, ok ? (e.s ? 0 : -34) : 14, 0, 9, 34)), mur = boite(P, 22, -4, 0, 58, 8, 88, 1); return ok ? (e.s ? s + mur + pion + porte : s + porte + pion + mur) : s + mur + porte + pion; },
  lecture(e) { const g = e.p ? 'La poignée dit « tire »' : 'La plaque dit « pousse »', v = e.s ? 'il faut tirer' : 'il faut pousser'; return g + ', et ' + v + '. ' + (e.p === e.s ? '**Il passe sans réfléchir.** Aucun panneau.' : '**Il se cogne**, et se sent bête. C\'est la porte qui a tort.'); }
};
