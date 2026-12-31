/* Trois sociétés, cinq places. Avant et après le voile. */
const S = [['La ruée vers l\'or', [6, 14, 30, 60, 100]], ['Le grand partage', [34, 34, 34, 34, 34]], ['L\'écart qui aide', [38, 42, 48, 58, 74]]];
machine = {
  titre: 'Tu seras tiré au sort',
  explication: 'Trois sociétés, cinq places dans chacune. La hauteur dit comment on y vit. Sans voile, tu sais que tu auras la place rouge. Avec le voile, tu ne sais plus : ton œil va tout seul vers la plus basse, en jaune. Chiffres inventés.',
  cadrage: { points: [[-104, -40, -15], [104, -40, -15], [-104, 40, -15], [104, 40, -15], [80, 0, 100]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 's', nom: 'Société', min: 1, max: 3, pas: 1, valeur: 1 }], boutons: [{ id: 'v', nom: 'Mettre ou enlever le voile' }], etat: { v: 1 },
  appuie(id, e) { e.v = 1 - e.v; },
  dessine(e, r, P) { const L = S[r.s - 1][1], m = Math.min(...L); return socle(P, -104, -40, 208, 80) + range(P, L.map((v, i) => { const x = -80 + i * 40; return { x, y: 0, svg: couleur(e.v ? (v === m && (i === 0 || L[1] !== m) ? 'jaune' : 'bleu') : i === 4 ? 'rouge' : 'bleu', cylindre(P, x, 0, 0, 15, v * .95)) }; })); },
  lecture(e, r) { const [n, L] = S[r.s - 1], m = L.reduce((a, b) => a + b, 0) / 5; return '**' + n + '.** ' + (e.v ? 'La place la plus basse vaut **' + L[0] + '**, la moyenne ' + nombre(m, 0) + '. ' + (r.s === 3 ? 'Inégale, et pourtant le dernier y est mieux que partout ailleurs. **C\'est le choix de Rawls.**' : r.s === 1 ? 'Tu signes, si tu peux finir premier de la file ? Ou dernier ?' : 'Juste, mais le dernier vivrait mieux dans la troisième.') : 'Tu sais que tu auras la place à **' + L[4] + '**. ' + (r.s === 1 ? 'Bizarrement, tu la trouves très juste.' : 'Bof, tu préférais la première.')); }
};
