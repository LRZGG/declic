/* Le lien visible = lien direct + ce que la famille tire des deux côtés (f au carré). */
const c = r => { const f = r.f / 100, d = r.d / 100; return { t: d + f * f, d }; };
machine = {
  titre: 'Retire la famille, regarde le lien',
  explication: 'Bleu : le lien qu\'on voit entre attendre à 4 ans et réussir plus tard. Jaune : la famille, qui aide pour les deux. Rouge : ce qui reste une fois qu\'on en tient compte. Règle le poids de la famille. Chiffres inventés, calcul exact.',
  cadrage: { points: [[-100, -40, -15], [100, -40, -15], [-100, 40, -15], [100, 40, -15], [-60, 0, 100]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'f', nom: 'Poids de la famille (%)', min: 0, max: 80, pas: 5, valeur: 60 }, { id: 'd', nom: 'Lien direct (%)', min: 0, max: 30, pas: 5, valeur: 5 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = c(r), b = (x, v, k, z = 0) => couleur(k, cylindre(P, x, 0, z, 17, Math.max(1, v * 100))); return socle(P, -100, -40, 200, 80) + range(P, [{ x: -60, y: 0, svg: b(-60, o.t, 'bleu') }, { x: 0, y: 0, svg: b(0, o.t - o.d, 'jaune') }, { x: 60, y: 0, svg: b(60, o.d, 'rouge') }]); },
  lecture(e, r) { const o = c(r); return 'Lien visible : **' + nombre(o.t, 2) + '**. Une fois la famille prise en compte : **' + nombre(o.d, 2) + '**. ' + (o.t > .2 && o.d <= .1 ? 'On croyait mesurer la volonté. On mesurait surtout la maison.' : o.d > .1 ? 'Là, il reste quelque chose.' : 'Presque rien à voir, ni avant, ni après.'); }
};
