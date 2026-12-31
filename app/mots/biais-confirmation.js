/* Cent faits, moitié pour, moitié contre. Ce qu'on retient dépend du filtre. */
machine = {
  titre: 'Le filtre dans la tête',
  explication: 'Quarante faits, moitié pour ton idée en bleu, moitié contre en rouge. Debout : ceux que tu retiens. Le filtre laisse passer ce qui te plaît et couche le reste. Les faits, eux, n\'ont pas changé.',
  cadrage: { points: [[-112, -56, -15], [112, -56, -15], [-112, 56, -15], [112, 56, -15], [0, -40, 28]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [{ id: 'f', nom: 'Force du filtre (%)', min: 0, max: 100, pas: 5, valeur: 80 }], boutons: [{ id: 'i', nom: 'Changer d\'avis' }], etat: { i: 0 },
  appuie(id, e) { e.i = 1 - e.i; },
  dessine(e, r, P) { const l = []; for (let i = 0; i < 40; i++) { const x = -94 + (i % 10) * 21, y = -38 + Math.floor(i / 10) * 25, c = (i * 7 + Math.floor(i / 10)) % 2, g = vu(i, c === e.i, r), b = boite(P, x - 7, y - 8, 0, 14, 16, g ? 20 : 2, 1); l.push({ x, y, svg: g ? couleur(c ? 'rouge' : 'bleu', b) : b }); } return socle(P, -112, -56, 224, 112) + range(P, l); },
  lecture(e, r) { const n = [0, 0]; for (let i = 0; i < 40; i++) { const c = (i * 7 + Math.floor(i / 10)) % 2; if (vu(i, c === e.i, r)) n[c === e.i ? 0 : 1]++; } return 'Tu retiens **' + n[0] + ' faits pour toi, ' + n[1] + ' contre**. ' + (r.f === 0 ? 'Égalité, comme dans la réalité.' : r.f >= 60 ? 'Tu es sincèrement convaincu. Et avec l\'avis inverse, tu le serais autant.' : 'La balance penche déjà.'); }
};
function vu(i, ok, r) { return ok || (i * 13 + 5) % 40 >= r.f * .4; }
