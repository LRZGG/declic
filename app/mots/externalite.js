/* Le voisin choisit combien il joue. Son calcul oublie une colonne. */
const pl = h => 12 * h - h * h, ge = h => .9 * h * h;
machine = {
  titre: 'La colonne qu\'il oublie',
  explication: 'Bleu : son plaisir à jouer de la batterie. Rouge : ta gêne. Jaune : le total des deux. Il s\'arrête là où le bleu est au plus haut. Cherche plutôt le nombre d\'heures qui rend le jaune le plus haut. Barème inventé.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [0, 0, 84]], azimut: 58, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'h', nom: 'Heures de batterie par semaine', min: 0, max: 8, pas: 1, valeur: 6 }], boutons: [], etat: {},
  dessine(e, r, P) { const a = pl(r.h), b = ge(r.h), t = a - b; return socle(P, -104, -42, 208, 84) + range(P, [[a, 'bleu'], [b, 'rouge'], [Math.max(0, t), 'jaune']].map(([v, c], i) => ({ x: -62 + i * 62, y: 0, svg: couleur(c, cylindre(P, -62 + i * 62, 0, 0, 19, Math.max(1, v * 1.5))) }))); },
  lecture(e, r) { const a = pl(r.h), b = ge(r.h), t = a - b; return r.h + (r.h > 1 ? ' heures' : ' heure') + ' : plaisir ' + Math.round(a) + ', gêne ' + Math.round(b) + ', total **' + Math.round(t) + '**. ' + (r.h === 3 ? 'Le meilleur total pour vous deux.' : r.h === 6 ? 'C\'est là qu\'il s\'arrête tout seul : la gêne n\'est pas dans son calcul.' : r.h > 6 ? 'Même lui y perd.' : r.h < 3 ? 'Il pourrait jouer un peu plus sans que ça te gêne vraiment.' : 'Chaque heure de plus te coûte plus qu\'elle ne lui rapporte.'); }
};
