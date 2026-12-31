/* Le temps pour atteindre une cible : formule de Fitts, avec des constantes courantes pour un doigt. */
const T = r => { const id = Math.log2(r.d / r.t + 1); return { id, ms: Math.round(100 + 150 * id) }; };
machine = {
  titre: 'Plus gros vaut plus près',
  explication: 'Ton doigt part du pion bleu et doit toucher le disque rouge. La colonne jaune est le temps qu\'il met. Éloigne la cible, puis double sa taille. Vraie formule, avec des constantes courantes.',
  cadrage: { points: [[-116, -48, -15], [116, -48, -15], [-116, 48, -15], [116, 48, -15], [-60, -30, 84]], azimut: 60, elevation: 36, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Distance (mm)', min: 10, max: 120, pas: 5, valeur: 100 }, { id: 't', nom: 'Taille de la cible (mm)', min: 3, max: 30, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(e, r, P) { const x = -92 + r.d * 1.45, R = r.t * .72 + 1, o = T(r); return socle(P, -116, -48, 232, 96) + couleur('jaune', cylindre(P, -60, -28, 0, 12, (o.ms - 100) * .1)) + rayon(P, [-92, 18, 1], [x, 18, 1]) + range(P, [{ x: -92, y: 18, svg: couleur('bleu', cylindre(P, -92, 18, 0, 6, 26)) }, { x, y: 18, svg: couleur('rouge', cylindre(P, Math.min(x, 112 - R), 18, 0, R, 4)) }]); },
  lecture(e, r) { const o = T(r); return '**' + o.ms + ' millisecondes.** ' + (r.d === 2 * r.t ? '' : '') + (o.ms > 700 ? 'Petit et loin : on ralentit, on vise, on rate.' : o.ms < 350 ? 'Gros et proche : on ne vise même pas.' : 'Deux fois plus gros, ou deux fois plus près : c\'est le même gain.'); }
};
