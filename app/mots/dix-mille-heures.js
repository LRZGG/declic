/* Répéter plafonne. Corriger continue de monter. */
const re = h => 38 * (1 - Math.exp(-h / 1.1)), co = h => 96 * (1 - Math.exp(-h / 5.2));
machine = {
  titre: 'Dix mille fois la même heure',
  explication: 'Vers la droite, les heures. Bleu : celui qui refait la même chose. Rouge : celui qui travaille ce qu\'il rate, avec un retour à chaque fois. Le pointillé marque 10 000 heures. Cherche ce qui s\'y passe de spécial. Courbes inventées, forme typique.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [100, 0, 88]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'h', nom: 'Milliers d\'heures', min: 0, max: 14, pas: 1, valeur: 10 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i <= 14; i++) { const x = -98 + i * 14, v = i <= r.h; l.push({ x, y: 16, svg: couleur(v ? 'bleu' : '', boite(P, x - 5.5, 6, 0, 11, 20, v ? 1 + re(i) * .9 : 1, 1)) }, { x, y: -16, svg: couleur(v ? 'rouge' : '', boite(P, x - 5.5, -26, 0, 11, 20, v ? 1 + co(i) * .9 : 1, 1)) }); } return socle(P, -114, -44, 228, 88) + rayon(P, [49, -40, .5], [49, 40, .5]) + range(P, l); },
  lecture(e, r) { return '**' + (r.h ? nombre(r.h, 0) + ' 000' : '0') + ' heures.** Répéter : niveau ' + Math.round(re(r.h)) + '. Corriger : niveau **' + Math.round(co(r.h)) + '**. ' + (r.h === 10 ? 'Et rien ne s\'allume. Le chiffre rond n\'est qu\'un chiffre rond.' : r.h === 0 ? 'Tout le monde part de zéro.' : re(r.h) > 36 ? 'Le bleu ne bouge plus depuis longtemps.' : 'Au début, les deux montent.'); }
};
