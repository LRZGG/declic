/* Quatre qualités, une première impression, et la lumière qui bave sur les notes. */
const V = [25, 70, 40, 55], note = (v, r) => v + (r.i - v) * r.h / 100;
machine = {
  titre: 'La lampe déteint sur les notes',
  explication: 'Bleu : les vraies qualités de la personne. Rouge : les notes qu\'on lui donne. La colonne du fond est la première impression. Monte la force du halo : tout se met à la même hauteur qu\'elle.',
  cadrage: { points: [[-112, -54, -15], [112, -54, -15], [-112, 54, -15], [112, 54, -15], [0, -36, 90]], azimut: 60, elevation: 30, hauteur: 300 },
  reglages: [{ id: 'i', nom: 'Première impression', min: 0, max: 100, pas: 5, valeur: 90 }, { id: 'h', nom: 'Force du halo (%)', min: 0, max: 100, pas: 5, valeur: 60 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = [{ x: 0, y: -36, svg: couleur('jaune', cylindre(P, 0, -36, 0, 12, 4 + r.i * .8)) }]; let s = socle(P, -112, -54, 224, 108);
    V.forEach((v, i) => { const x = -78 + i * 52; if (r.h > 5) s += trait(P, [0, -36, 0], [x + 9, 22, 0], 'mid'); l.push({ x: x - 9, y: 22, svg: couleur('bleu', boite(P, x - 18, 14, 0, 16, 16, Math.max(1, v * .8), 1)) }, { x: x + 9, y: 22, svg: couleur('rouge', boite(P, x + 2, 14, 0, 16, 16, Math.max(1, note(v, r) * .8), 1)) }); });
    return s + range(P, l); },
  lecture(e, r) { const n = V.map(v => note(v, r)), a = Math.round(Math.max(...n) - Math.min(...n)); return 'Entre sa meilleure et sa pire qualité, il y a **45 points**. Dans les notes, il en reste **' + a + '**. ' + (r.h >= 80 ? 'On ne note plus la personne, on note l\'impression.' : r.h <= 10 ? 'Chaque point est jugé pour lui-même.' : 'Le reste a été avalé par l\'impression.'); }
};
