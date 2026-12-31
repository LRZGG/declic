/* Ce qui ne s'use pas : l'avenir attendu égale le passé (loi de Pareto). Ce qui s'use : il fond. */
const av = (e, a) => e.u ? Math.max(1, 85 - a * .95) : a;
machine = {
  titre: 'Le passé allonge l\'avenir',
  explication: 'En bleu, le temps déjà vécu. En jaune, le temps qu\'on peut encore attendre. Fais vieillir un livre : l\'avenir s\'allonge avec le passé. Puis passe à une personne : l\'avenir fond. Calcul simplifié dans les deux cas.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [0, 0, 40]], azimut: 60, elevation: 34, hauteur: 260 },
  reglages: [{ id: 'a', nom: 'Déjà vécu (années)', min: 2, max: 90, pas: 1, valeur: 60 }], boutons: [{ id: 'u', nom: 'Un livre, ou une personne' }], etat: { u: 0 },
  appuie(id, e) { e.u = 1 - e.u; },
  dessine(e, r, P) { const k = 1.15, a = r.a * k, b = av(e, r.a) * k, x = -104; return socle(P, -114, -34, 228, 68) + couleur('bleu', boite(P, x, -14, 0, a, 28, 24, 2)) + couleur('jaune', boite(P, x + a + 1.5, -14, 0, Math.max(1, b), 28, 24, 2)) + couleur('rouge', cylindre(P, x + a, 24, 0, 4, 14)); },
  lecture(e, r) { const b = Math.round(av(e, r.a)); return e.u ? 'Une personne de ' + r.a + ' ans : encore **' + b + (b > 1 ? ' ans' : ' an') + '** environ. ' + (r.a > 60 ? 'Chaque année en retire une.' : 'Le corps s\'use, le compteur descend.') : 'Un livre lu depuis ' + r.a + ' ans : on peut parier sur **encore ' + b + ' ans**. ' + (r.a < 10 ? 'Trop neuf pour savoir.' : 'Chaque année survécue rallonge le pari.'); }
};
