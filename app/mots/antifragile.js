/* Le même choc, trois réactions : verre, caillou, muscle. */
const f = d => [d > 12 ? 2 : 55, d > 92 ? 30 : 55, Math.max(4, 55 + (d <= 50 ? d * .8 : 40 - (d - 50) * 2.1))];
machine = {
  titre: 'Le même choc, trois réactions',
  explication: 'Bleu : un verre. Gris : un caillou. Rouge : un muscle, une semaine après. Le pointillé est leur hauteur d\'avant. Augmente le choc doucement, puis trop. Courbes inventées, pour montrer l\'idée.',
  cadrage: { points: [[-100, -40, -15], [100, -40, -15], [-100, 40, -15], [100, 40, -15], [60, 0, 98]], azimut: 60, elevation: 28, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Force du choc', min: 0, max: 100, pas: 2, valeur: 40 }], boutons: [], etat: {},
  dessine(e, r, P) { const h = f(r.d); let s = socle(P, -100, -40, 200, 80) + trait(P, [-92, -32, 0], [-92, -32, 55], 'mid') + trait(P, [92, -32, 0], [92, -32, 55], 'mid') + rayon(P, [-92, -32, 55], [92, -32, 55]); return s + range(P, [['bleu', -60, 14], ['', 0, 19], ['rouge', 60, 16]].map(([c, x, R], i) => ({ x, y: 4, svg: couleur(c, cylindre(P, x, 4, 0, i === 0 && h[0] < 5 ? 24 : R, h[i])) }))); },
  lecture(e, r) { const h = f(r.d), m = Math.round((h[2] / 55 - 1) * 100); return (h[0] < 5 ? 'Verre : **cassé**. ' : 'Verre : intact. ') + (h[1] < 55 ? 'Caillou : **fendu**. ' : 'Caillou : pareil. ') + 'Muscle : **' + (m > 0 ? '+' : '') + nombre(m, 0) + ' %**. ' + (m < 0 ? 'Même lui a une limite : trop, c\'est trop.' : r.d === 0 ? 'Sans choc, il n\'apprend rien.' : 'Lui, il avait besoin de ça.'); }
};
