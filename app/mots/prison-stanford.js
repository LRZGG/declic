/* Neuf gardiens. Leur caractère, plus ce qu'on leur a soufflé. */
const B = [12, 20, 8, 34, 15, 26, 10, 22, 17], c = r => B.map(b => Math.min(100, b + r.k * .7)), S = 50;
machine = {
  titre: 'Baisse le son du metteur en scène',
  explication: 'Neuf étudiants qui jouent les gardiens. La hauteur est leur dureté. Au-dessus du pointillé, on crie à la cruauté, en rouge. Le curseur règle les consignes qu\'on leur a soufflées. Mets-le à zéro : c\'est l\'expérience qu\'on croyait avoir faite. Chiffres inventés.',
  cadrage: { points: [[-114, -40, -15], [114, -40, -15], [-114, 40, -15], [114, 40, -15], [90, 0, 96]], azimut: 60, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'k', nom: 'Consignes : « sois plus dur »', min: 0, max: 100, pas: 5, valeur: 60 }], boutons: [], etat: {},
  dessine(e, r, P) { return socle(P, -114, -40, 228, 80) + trait(P, [-108, -30, 0], [-108, -30, S], 'mid') + trait(P, [108, -30, 0], [108, -30, S], 'mid') + rayon(P, [-108, -30, S], [108, -30, S]) + range(P, [...c(r).map((v, i) => { const x = -92 + i * 23; return { x, y: 0, svg: couleur(v > S ? 'rouge' : 'bleu', cylindre(P, x, 0, 0, 8, v * .95)) }; }), { x: 0, y: 32, svg: couleur('jaune', boite(P, -100, 28, 0, Math.max(1, r.k * 2), 6, 6, 1)) }]); },
  lecture(e, r) { const n = c(r).filter(v => v > S).length; return '**' + n + (n > 1 ? ' gardiens cruels' : ' gardien cruel') + ' sur 9.** ' + (r.k === 0 ? 'Sans rien leur dire, il ne se passe presque rien. Pas de livre, pas de film.' : n === 0 ? 'On les pousse un peu, et ils résistent.' : n < 9 ? 'On a écrit : « la situation les a transformés ». On a oublié d\'écrire qui parlait.' : 'Tout le monde y est. **Bravo au metteur en scène.**'); }
};
