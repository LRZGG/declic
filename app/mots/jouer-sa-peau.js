/* Un conseiller choisit le risque qui l'arrange. On règle la part des pertes qu'il paie. */
const c = r => { const s = r.s / 100, R = 50 * (1 - s), p = R / 100; return { R, lui: (1 - p) * R - s * p * 100, toi: (1 - p) * R - p * 100 }; };
machine = {
  titre: 'Fais-le payer ses erreurs',
  explication: 'Un conseiller joue ton argent, et choisit lui-même le risque le plus rentable pour lui. Jaune : ce risque. Bleu : ce qu\'il gagne en moyenne. Rouge : ce que toi, tu perds. Fais-lui payer une part des pertes. Modèle inventé, choix calculé.',
  cadrage: { points: [[-100, -40, -15], [100, -40, -15], [-100, 40, -15], [100, 40, -15], [-60, 0, 100]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 's', nom: 'Part des pertes qu\'il paie (%)', min: 0, max: 100, pas: 5, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = c(r); return socle(P, -100, -40, 200, 80) + range(P, [['jaune', -60, o.R * 1.9], ['bleu', 0, o.lui * 1.9], ['rouge', 60, Math.max(0, -o.toi) * 1.9]].map(([k, x, h]) => ({ x, y: 0, svg: couleur(k, cylindre(P, x, 0, 0, 17, Math.max(1, h))) }))); },
  lecture(e, r) { const o = c(r), t = Math.round(o.toi); return 'Il prend un risque de **' + nombre(o.R, 0) + ' %**. ' + (t < 0 ? 'En moyenne, tu perds **' + -t + '**, et lui gagne ' + nombre(Math.max(0, o.lui), 0) + '. ' : '**Tu ne perds plus.** ') + (r.s === 0 ? 'Il n\'est pas méchant : rien ne le freine.' : r.s >= 100 ? 'Il paie tout : il ne tente plus rien du tout.' : 'Personne ne lui a demandé d\'être prudent. Il l\'est devenu.'); }
};
