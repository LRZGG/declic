/* Un petit effet réel, et deux personnes qui le gonflent sans le vouloir. */
machine = {
  titre: 'Cache-le aussi au médecin',
  explication: 'Rouge : le vrai effet du produit, 10 points. Jaune : ce qu\'ajoute le patient, parce qu\'il sait ce qu\'il prend. Bleu : ce qu\'ajoute le médecin, parce qu\'il l\'espère. Bande les yeux de l\'un, puis de l\'autre. Chiffres inventés.',
  cadrage: { points: [[-104, -50, -15], [104, -50, -15], [-104, 50, -15], [104, 50, -15], [62, 0, 84]], azimut: 58, elevation: 32, hauteur: 300 },
  reglages: [], boutons: [{ id: 'p', nom: 'Le patient sait, ou non' }, { id: 'm', nom: 'Le médecin sait, ou non' }], etat: { p: 1, m: 1 },
  appuie(id, e) { e[id] = 1 - e[id]; },
  dessine(e, r, P) { const k = (x, y, s, c) => ({ x, y, svg: couleur(s ? c : '', cylindre(P, x, y, 0, 13, 30)) + (s ? '' : boite(P, x - 14, y - 14, 20, 28, 28, 6, 13)) }); let z = 0, t = ''; for (const [v, c] of [[10, 'rouge'], [e.p ? 15 : 0, 'jaune'], [e.m ? 12 : 0, 'bleu']]) if (v) { t += couleur(c, boite(P, 42, -20, z, 40, 40, v * 2, 2)); z += v * 2; } return socle(P, -104, -50, 208, 100) + range(P, [k(-66, -22, e.p, 'jaune'), k(-66, 24, e.m, 'bleu'), { x: 62, y: 0, svg: t }]); },
  lecture(e) { const t = 10 + (e.p ? 15 : 0) + (e.m ? 12 : 0); return 'Effet mesuré : **' + t + ' points**. ' + (e.p && e.m ? 'Tout le monde sait, tout le monde pousse un peu. Personne ne ment.' : !e.p && !e.m ? '**Double aveugle.** Il ne reste que le vrai effet.' : !e.p ? 'Simple aveugle : le médecin sourit encore au bon moment.' : 'Le patient sait ce qu\'il prend, et ça se sent.'); }
};
