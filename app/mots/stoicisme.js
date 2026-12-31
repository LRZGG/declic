/* Le geste est à toi, le vent non. */
const D0 = [[.3, -.5], [-.6, .2], [.8, .6], [-.2, -.9], [.1, .7]], g = () => (Math.random() + Math.random() + Math.random()) * 2 / 3 - 1;
const pos = (s, r) => { const k = 6 + (100 - r.s) * .5; return [s[0] * k + (s[2] ?? s[1]) * r.v * .32, s[1] * k * .8 + (s[3] ?? -s[0]) * r.v * .2]; };
machine = {
  titre: 'Le geste est à toi, le vent non',
  explication: 'Chaque pion est une flèche. Le premier curseur dépend de toi, le second non. Même un geste parfait rate parfois, par grand vent. Alors, sur quoi vaut-il la peine de travailler ?',
  cadrage: { points: [[-108, -72, -15], [108, -72, -15], [-108, 72, -15], [108, 72, -15], [0, 0, 24]], azimut: 56, elevation: 46, hauteur: 310 },
  reglages: [{ id: 's', nom: 'Soin de ton geste', min: 0, max: 100, pas: 5, valeur: 60 }, { id: 'v', nom: 'Force du vent', min: 0, max: 100, pas: 5, valeur: 40 }], boutons: [{ id: 't', nom: 'Tirer dix flèches' }], etat: { f: D0 },
  appuie(id, e) { e.f = Array.from({ length: 10 }, () => [g(), g(), g(), g()]); },
  dessine(e, r, P) { let s = socle(P, -108, -72, 216, 144) + cylindre(P, 0, 0, 0, 58, 2) + cylindre(P, 0, 0, 2, 38, 2) + couleur('jaune', cylindre(P, 0, 0, 4, 18, 2)); return s + range(P, e.f.map(f => { const [x, y] = pos(f, r), d = Math.hypot(x, y), X = Math.max(-98, Math.min(98, x)), Y = Math.max(-62, Math.min(62, y)); return { x: X, y: Y, svg: couleur(d < 18 ? 'rouge' : 'bleu', cylindre(P, X, Y, d < 18 ? 6 : d < 38 ? 4 : d < 58 ? 2 : 0, 2.6, 18)) }; })); },
  lecture(e, r) { const n = e.f.filter(f => Math.hypot(...pos(f, r)) < 18).length; return '**' + n + ' sur ' + e.f.length + '** au centre. ' + (r.s >= 90 ? (n === e.f.length ? 'Geste parfait, et le vent t\'a laissé faire.' : 'Ton geste est parfait. Le reste, c\'est le vent, et ce n\'est pas ta faute.') : r.v >= 70 ? 'Tu ne peux rien au vent. Ton geste, si.' : 'Soigne le geste, c\'est ton seul levier.'); }
};
