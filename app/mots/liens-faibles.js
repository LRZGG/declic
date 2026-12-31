/* Cinq groupes d'amis. Chacun connaît six informations, les mêmes pour tout le groupe. */
const C = [[-62, 6], [10, -34], [70, -30], [6, 38], [76, 32]];
machine = {
  titre: 'Tes amis savent ce que tu sais',
  explication: 'Cinq bandes de copains. Toi, en jaune, tu es dans celle de gauche. Bleu : ceux dont l\'info t\'arrive. Ajoute des amis proches : ils sont tous dans ta bande. Ajoute une seule vague connaissance, en rouge, et tout un groupe s\'allume.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -40, 28]], azimut: 56, elevation: 42, hauteur: 300 },
  reglages: [{ id: 'p', nom: 'Amis proches', min: 0, max: 5, pas: 1, valeur: 5 }, { id: 'f', nom: 'Vagues connaissances', min: 0, max: 4, pas: 1, valeur: 0 }], boutons: [], etat: {},
  dessine(e, r, P) { const q = (c, i) => { const a = i * Math.PI / 3 + .3; return [C[c][0] + 19 * Math.cos(a), C[c][1] + 17 * Math.sin(a)]; }, moi = q(0, 0), l = []; let s = socle(P, -112, -62, 224, 124); for (let c = 0; c < 5; c++) for (let i = 0; i < 6; i++) { const [x, y] = q(c, i), t = c === 0 && i === 0, on = c === 0 ? i <= r.p : c <= r.f; if (c === 0 && i && i <= r.p) s += trait(P, [...moi, 1], [x, y, 1]); if (c && i === 3 && c <= r.f) s += couleur('rouge', tige(P, [...moi, 2], [x, y, 2])); l.push({ x, y, svg: couleur(t ? 'jaune' : on ? 'bleu' : '', cylindre(P, x, y, 0, 5.5, t ? 22 : on ? 14 : 6)) }); } return s + range(P, l); },
  lecture(e, r) { const n = (r.p ? 6 : 1) + 6 * r.f; return r.p + (r.p > 1 ? ' amis proches' : ' ami proche') + ', ' + r.f + (r.f > 1 ? ' vagues connaissances' : ' vague connaissance') + ' : **' + n + (n > 1 ? ' infos différentes' : ' info') + '** sur 30. ' + (r.f === 0 ? r.p > 1 ? 'Le deuxième ami proche ne t\'a déjà plus rien appris.' : 'Ton monde est petit.' : r.f >= 3 ? 'Presque toute la ville te parle, et tu dînes toujours avec les mêmes.' : 'Une personne croisée deux fois vaut une bande entière.'); }
};
