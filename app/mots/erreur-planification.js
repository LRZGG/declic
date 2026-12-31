/* Chaque étape peut avoir un pépin, qui triple sa durée. On compare le plan et la moyenne. */
const c = r => ({ tout: (1 - r.p / 100) ** r.n, vrai: r.n * (1 + 2 * r.p / 100) });
machine = {
  titre: 'Le scénario où rien ne va mal',
  explication: 'En bleu, ton plan : une journée par étape. En rouge, la durée moyenne, si un pépin triple la durée d\'une étape. En jaune, la chance que tout se passe comme prévu. Ajoute des étapes, et regarde le jaune.',
  cadrage: { points: [[-100, -40, -15], [100, -40, -15], [-100, 40, -15], [100, 40, -15], [0, 0, 104]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'n', nom: 'Étapes du projet', min: 1, max: 15, pas: 1, valeur: 10 }, { id: 'p', nom: 'Risque de pépin par étape (%)', min: 0, max: 60, pas: 5, valeur: 25 }], boutons: [], etat: {},
  dessine(e, r, P) { const o = c(r), k = 3.1, pile = (x, n, coul) => { let s = ''; for (let i = 0; i < Math.ceil(n); i++) s += couleur(coul, cylindre(P, x, 0, i * k, 18, Math.max(.4, Math.min(1, n - i) * k - .5))); return s; }; return socle(P, -100, -40, 200, 80) + range(P, [{ x: -60, y: 0, svg: pile(-60, r.n, 'bleu') }, { x: 0, y: 0, svg: pile(0, o.vrai, 'rouge') }, { x: 60, y: 0, svg: couleur('jaune', cylindre(P, 60, 0, 0, 18, Math.max(.8, o.tout * 95))) }]); },
  lecture(e, r) { const o = c(r), t = 100 * o.tout; return 'Plan : ' + r.n + (r.n > 1 ? ' jours' : ' jour') + '. En moyenne : **' + nombre(o.vrai, 1) + '**. Chance que tout aille bien : **' + (t < 1 ? 'moins de 1' : nombre(t, 0)) + ' %**. ' + (r.p === 0 ? 'Un monde sans pépin. Tu y habites ?' : t < 20 ? 'Ton planning décrit ce cas-là, et seulement celui-là.' : 'Encore jouable.'); }
};
