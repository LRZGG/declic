/* Un aiguillage, deux voies. On change un détail, et on écoute ce que ça nous fait. */
machine = {
  titre: 'L\'aiguillage',
  explication: 'Le tramway arrive par la gauche. Bleu : la voie qu\'il prendra. Change le nombre de personnes, puis l\'aiguillage. Regarde à partir de quel nombre tu changes d\'avis, et demande-toi pourquoi.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [0, -40, 34]], azimut: 60, elevation: 38, hauteur: 280 },
  reglages: [{ id: 'a', nom: 'Personnes tout droit', min: 1, max: 10, pas: 1, valeur: 5 }, { id: 'b', nom: 'Personnes sur l\'autre voie', min: 0, max: 5, pas: 1, valeur: 1 }], boutons: [{ id: 'l', nom: 'Actionner l\'aiguillage' }], etat: { l: 0 },
  appuie(id, e) { e.l = 1 - e.l; },
  dessine(e, r, P) { const v = (pts, on) => { let s = ''; for (const d of [-5, 5]) for (let i = 1; i < pts.length; i++) { const a = [pts[i - 1][0], pts[i - 1][1] + d, .4], b = [pts[i][0], pts[i][1] + d, .4]; s += on ? tige(P, a, b) : trait(P, a, b, 'mid'); } return on ? couleur('bleu', s) : s; }, A = [[-34, -22], [106, -22]], B = [[-34, -22], [6, 26], [106, 26]]; let s = socle(P, -116, -56, 232, 112) + v([[-106, -22], [-34, -22]], 1) + (e.l ? v(A, 0) + v(B, 1) : v(B, 0) + v(A, 1));
    const l = [{ x: -78, y: -22, svg: boite(P, -98, -31, 1, 40, 18, 20, 3) }, { x: -30, y: 4, svg: cylindre(P, -40, 8, 0, 4, 4) + (e.l ? tige(P, [-40, 8, 4], [-32, 14, 22]) : tige(P, [-40, 8, 4], [-48, 2, 22])) }], q = (n, y) => { for (let i = 0; i < n; i++) l.push({ x: 40 + (i % 5) * 14, y: y + (i > 4 ? 7 : n > 5 ? -7 : 0), svg: cylindre(P, 40 + (i % 5) * 14, y + (i > 4 ? 7 : n > 5 ? -7 : 0), 0, 4, 15) }); }; q(r.a, -22); q(r.b, 26); return s + range(P, l); },
  lecture(e, r) { const p = n => n + (n > 1 ? ' personnes' : n ? ' personne' : ' personne, justement'); return e.l ? 'Tu as agi. Au bout de sa voie : **' + (r.b ? p(r.b) : 'personne') + '**. ' + (r.b >= r.a ? 'Pourquoi avoir touché au levier ?' : r.b ? 'Mais cette fois, c\'est ton geste.' : 'Là, tout le monde est d\'accord.') : 'Tu n\'as rien fait. Au bout de sa voie : **' + p(r.a) + '**. Ne pas agir, est-ce aussi choisir ?'; }
};
