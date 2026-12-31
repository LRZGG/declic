/* Tout ce qui existe : 100. Les trombones prennent le reste, sauf si on pose des limites. */
const G = [['Les tests', 22], ['La sécurité', 24], ['Le temps des gens', 26], ['La planète', 28]], c = (e, r) => { const k = e.l ? .75 : 0, f = 1 - (1 - k) * (r.p / 10); const R = G.map(g => g[1] * f); return { R, t: 100 - R.reduce((a, b) => a + b, 0) }; };
machine = {
  titre: 'Il a fait ce que tu as demandé',
  explication: 'La consigne : « fabrique des trombones ». Rouge : les trombones. Bleu : tout le reste, qui sert de matière. Augmente la puissance de la machine. Puis écris des limites dans la consigne, en jaune. Le total ne change jamais. Modèle inventé.',
  cadrage: { points: [[-112, -44, -15], [112, -44, -15], [-112, 44, -15], [112, 44, -15], [70, 0, 100]], azimut: 60, elevation: 30, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Puissance de la machine', min: 0, max: 10, pas: 1, valeur: 7 }], boutons: [{ id: 'l', nom: 'Écrire des limites' }], etat: { l: 0 },
  appuie(id, e) { e.l = 1 - e.l; },
  dessine(e, r, P) { const o = c(e, r), l = o.R.map((v, i) => { const x = -88 + i * 34, z = G[i][1] * .75 * 2.2; return { x, y: 0, svg: couleur('bleu', cylindre(P, x, 0, 0, 12, Math.max(.8, v * 2.2))) + (e.l ? couleur('jaune', boite(P, x - 15, 16, 0, 30, 4, z, 1)) : '') }; }); l.push({ x: 72, y: 0, svg: couleur('rouge', cylindre(P, 72, 0, 0, 21, Math.max(.8, o.t * 1.02))) }); return socle(P, -112, -44, 224, 88) + range(P, l); },
  lecture(e, r) { const o = c(e, r), t = Math.round(o.t); return 'Trombones : **' + t + ' % de tout**. ' + (e.l ? 'Chaque barrière jaune dit : « pas en dessous ». **Il s\'arrête là**, même à pleine puissance.' : t > 95 ? '**Mission accomplie.** Il ne reste rien d\'autre.' : t > 40 ? 'Il n\'est pas méchant. Tu n\'avais rien dit sur le reste.' : 'Faible, il est juste utile. Le problème est déjà dans la phrase.'); }
};
