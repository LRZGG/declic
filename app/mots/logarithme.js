/* La même valeur, mesurée avec une règle normale et avec une règle qui compte les zéros. */
const fm = v => v >= 1e6 ? '1 million' : String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, ' ');
machine = {
  titre: 'La règle qui compte les zéros',
  explication: 'Rouge : la valeur sur une règle normale, qui va jusqu\'à un million. Bleu : le nombre de zéros. Avance d\'un cran à la fois : le rouge ne bouge presque pas, puis explose. Le bleu monte régulièrement.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [90, 0, 92]], azimut: 60, elevation: 28, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Nombre de fois qu\'on multiplie par 10', min: 0, max: 6, pas: 1, valeur: 4 }], boutons: [], etat: {},
  dessine(e, r, P) { const l = []; for (let i = 0; i <= 6; i++) { const x = -90 + i * 30, on = i <= r.p; l.push({ x, y: 18, svg: on ? couleur('rouge', boite(P, x - 10, 8, 0, 20, 20, Math.max(.8, 10 ** i / 1e6 * 86), 1)) : boite(P, x - 10, 8, 0, 20, 20, .8, 1) }, { x, y: -18, svg: on ? couleur('bleu', boite(P, x - 10, -28, 0, 20, 20, 2 + i * 13, 1)) : boite(P, x - 10, -28, 0, 20, 20, .8, 1) }); } return socle(P, -114, -44, 228, 88) + range(P, l); },
  lecture(e, r) { return 'Valeur : **' + fm(10 ** r.p) + '**. Logarithme : **' + r.p + '**. ' + (r.p < 6 ? 'Multiplier encore par 10 ajoute juste 1.' : 'Un million, et on tient sur une petite règle.'); }
};
