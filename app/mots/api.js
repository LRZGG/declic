/* Trois plats à la carte. La cuisine peut changer, pas le comptoir. */
const C = [['meteo', '18°'], ['heure', '9 h'], ['prix', '12 €']];
machine = {
  titre: 'La carte, pas la cuisine',
  explication: 'Au milieu, le comptoir : trois demandes possibles, pas une de plus. Derrière, la cuisine. Demande quelque chose, puis change la cuisine : ta commande et la réponse gardent la même forme.',
  cadrage: { points: [[-114, -50, -15], [114, -50, -15], [-114, 50, -15], [114, 50, -15], [80, 0, 62]], azimut: 60, elevation: 34, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Ta demande', min: 1, max: 4, pas: 1, valeur: 1 }], boutons: [{ id: 'k', nom: 'Changer la cuisine' }], etat: { k: 0 },
  appuie(id, e) { e.k = 1 - e.k; },
  dessine(e, r, P) { const d = r.d - 1, ok = d < 3; let s = socle(P, -114, -50, 228, 100); const y = d < 3 ? -28 + d * 28 : 42, l = [{ x: -84, y: 0, svg: couleur('bleu', cylindre(P, -84, 0, 0, 12, 24)) }]; for (let i = 0; i < 3; i++) l.push({ x: 0, y: -28 + i * 28, svg: couleur(i === d ? 'jaune' : '', boite(P, -18, -39 + i * 28, 0, 36, 22, 14, 2)) }); l.push({ x: 74, y: 0, svg: e.k ? cylindre(P, 78, -16, 0, 18, 44) + cylindre(P, 78, 22, 0, 14, 28) : boite(P, 56, -36, 0, 40, 72, 36, 2) }); s += ok ? couleur('bleu', tige(P, [-70, 0, 2], [-20, y, 2])) + couleur('rouge', tige(P, [20, y, 2], [54, y * .5, 2])) : rayon(P, [-70, 0, 2], [-22, 42, 2]) + couleur('rouge', boite(P, -22, 38, 0, 8, 8, 8, 1)); return s + range(P, l); },
  lecture(e, r) { const d = r.d - 1; return d < 3 ? 'Tu demandes « ' + ['météo', 'heure', 'prix'][d] + ' », tu reçois **' + C[d][1] + '**. ' + (e.k ? 'Nouvelle cuisine, même carte : tu n\'as rien vu.' : 'Comment c\'est fait derrière ? Pas ton problème.') : '« Secret du chef » : **pas à la carte**, refusé. Une API dit aussi ce qu\'on ne peut pas demander.'; }
};
