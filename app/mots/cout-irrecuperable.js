/* Ce qui est au fond du puits ne remonte pas. On ne compare que les deux autres. */
machine = {
  titre: 'Oublie le puits',
  explication: 'Au fond, dans l\'enclos : l\'argent déjà dépensé. Il ne reviendra pas, quoi que tu décides. Devant, la vraie question : ce qu\'il reste à payer, en rouge, contre ce que ça rapportera, en bleu.',
  cadrage: { points: [[-108, -56, -15], [108, -56, -15], [-108, 56, -15], [108, 56, -15], [-40, -26, 84], [50, 20, 84]], azimut: 58, elevation: 32, hauteur: 300 },
  reglages: [{ id: 'd', nom: 'Déjà dépensé (k€)', min: 0, max: 100, pas: 5, valeur: 80 }, { id: 'c', nom: 'Reste à payer (k€)', min: 0, max: 100, pas: 5, valeur: 60 }, { id: 'g', nom: 'Rapportera (k€)', min: 0, max: 100, pas: 5, valeur: 40 }], boutons: [], etat: {},
  dessine(e, r, P) { const m = (x, y, w, d) => ({ x: x + w / 2, y: y + d / 2, svg: boite(P, x, y, 0, w, d, 8, 1) });
    return socle(P, -108, -56, 216, 112) + range(P, [m(-86, -48, 70, 4), m(-86, -44, 4, 44), { x: -51, y: -22, svg: cylindre(P, -51, -22, 0, 15, 2 + r.d * .8) }, m(-20, -44, 4, 44), m(-86, 0, 70, 4)]) + range(P, [{ x: 18, y: 22, svg: couleur('rouge', cylindre(P, 18, 22, 0, 15, 2 + r.c * .8)) }, { x: 66, y: 22, svg: couleur('bleu', cylindre(P, 66, 22, 0, 15, 2 + r.g * .8)) }]); },
  lecture(e, r) { const b = r.g - r.c; return b > 0 ? '**Continue** : encore ' + r.c + ' k€ à mettre, ' + r.g + ' à gagner. Les ' + r.d + ' k€ déjà partis n\'y changent rien.' : b < 0 ? '**Arrête** : tu perdrais ' + (-b) + ' k€ de plus. Et les ' + r.d + ' k€ sont perdus dans les deux cas.' : '**Égalité** : continuer ou arrêter revient au même. Les ' + r.d + ' k€ ne départagent rien.'; }
};
