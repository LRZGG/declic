/* Deux joueurs, deux choix. Les points de chacun, dans les quatre cas. */
const G = [[[3, 3], [0, 5]], [[5, 0], [1, 1]]];
machine = {
  titre: 'Chacun a raison, tout le monde perd',
  explication: 'Quatre issues possibles. Bleu : tes points. Rouge : ceux de l\'autre. Quoi que fasse l\'autre, trahir te rapporte plus. Il se dit pareil. Et vous finissez dans la case où il y a le moins à gagner.',
  cadrage: { points: [[-100, -66, -15], [100, -66, -15], [-100, 66, -15], [100, 66, -15], [0, -50, 60]], azimut: 56, elevation: 36, hauteur: 310 },
  reglages: [], boutons: [{ id: 'm', nom: 'Changer mon choix' }, { id: 'a', nom: 'Changer le sien' }], etat: { m: 0, a: 0 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) {
    let s = socle(P, -100, -66, 200, 132);
    for (const a of [0, 1]) for (const m of [0, 1]) { const x = -88 + a * 92, y = -58 + m * 60, on = m === e.m && a === e.a, [g, h] = G[m][a]; s += on ? couleur('jaune', boite(P, x, y, 0, 84, 54, 3, 2)) : boite(P, x, y, 0, 84, 54, 3, 2);
      const b = (dx, v, c) => { const q = boite(P, x + dx, y + 16, 3, 20, 20, Math.max(.8, v * 9), 1); return on ? couleur(c, q) : q; }; s += b(16, g, 'bleu') + b(48, h, 'rouge'); }
    return s;
  },
  lecture(e) { const [g, h] = G[e.m][e.a]; return 'Toi : ' + (e.m ? 'tu trahis' : 'tu coopères') + '. L\'autre : ' + (e.a ? 'trahit' : 'coopère') + '. **' + g + ' pour toi, ' + h + ' pour lui**, ' + (g + h) + ' en tout. ' + (e.m && e.a ? 'Le pire total.' : e.m ? 'Tentant, non ?' : e.a ? 'Tu t\'es fait avoir.' : 'Le meilleur total.'); }
};
