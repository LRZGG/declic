/* Le bras, et la zone du cerveau qui l'attend. */
machine = {
  titre: 'La carte garde l\'adresse',
  explication: 'Devant, le corps : deux bras en bleu. Derrière, la carte du cerveau, avec une case par partie. En jaune, une case active. Enlève le bras droit : le bras disparaît, pas sa case. En pointillé, ce que la personne sent. Schéma simplifié.',
  cadrage: { points: [[-104, -58, -15], [104, -58, -15], [-104, 50, -15], [104, 50, -15], [0, -44, 66]], azimut: 60, elevation: 30, hauteur: 300 },
  reglages: [], boutons: [{ id: 'b', nom: 'Enlever ou remettre le bras' }, { id: 'a', nom: 'La case s\'active' }], etat: { b: 0, a: 1 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { let s = socle(P, -104, -58, 208, 108); const l = []; ['jambe', 'bras gauche', 'tête', 'bras droit', 'jambe'].forEach((n, i) => { const x = -72 + i * 36, on = i === 3 && e.a; l.push({ x, y: -42, svg: couleur(on ? 'jaune' : '', boite(P, x - 16, -50, 0, 32, 16, on ? 54 : 34, 2)) }); }); s += range(P, l); s += boite(P, -13, 12, 0, 26, 16, 38, 4) + cylindre(P, 0, 20, 39, 9, 15); s += couleur('bleu', tige(P, [-14, 20, 32], [-52, 20, 12])); const A = [14, 20, 32], B = [52, 20, 12]; if (e.b) s += couleur('bleu', tige(P, A, B)); else if (e.a) s += rayon(P, A, B) + rayon(P, [44, 20, 16], [56, 20, 8]) + rayon(P, [14, 20, 27], [48, 20, 9]); return s; },
  lecture(e) { return e.b ? (e.a ? 'Le bras est là, sa case s\'active. **Tu sens ton bras.** Jusqu\'ici, rien d\'étrange.' : 'Le bras est là, au repos.') : e.a ? 'Plus de bras. Mais **la case s\'active encore**, et pour le cerveau, une case active, c\'est un bras.' : 'Plus de bras, et la case se tait. À cet instant, **plus de fantôme**.'; }
};
