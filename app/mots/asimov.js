/* L'ordre attire, le danger repousse comme 1 / d². Le robot s'arrête où les deux s'annulent. */
const d = r => Math.sqrt(r.d / r.o) * 24;
machine = {
  titre: 'Le robot qui tourne en rond',
  explication: 'En rouge, un endroit dangereux. Le robot bleu doit y aller. La loi 2, obéir, le tire vers le centre. La loi 3, se protéger, le repousse de plus en plus fort en approchant. En jaune, le cercle où les deux s\'annulent. Vrai calcul d\'équilibre.',
  cadrage: { points: [[-108, -72, -15], [108, -72, -15], [-108, 72, -15], [108, 72, -15], [0, 0, 40]], azimut: 54, elevation: 42, hauteur: 310 },
  reglages: [{ id: 'o', nom: 'Fermeté de l\'ordre', min: 1, max: 10, pas: 1, valeur: 3 }, { id: 'd', nom: 'Danger du lieu', min: 0, max: 10, pas: 1, valeur: 8 }], boutons: [{ id: 'h', nom: 'Un humain est en danger' }, { id: 't', nom: 'Une heure passe' }], etat: { h: 0, a: 1 },
  appuie(id, e) { if (id === 'h') e.h = 1 - e.h; else e.a += 1.3; },
  dessine(e, r, P) { const R = e.h ? 14 : Math.max(12, Math.min(76, d(r))), x = R * 1.2 * Math.cos(e.a), y = R * .84 * Math.sin(e.a), pts = Array.from({ length: 41 }, (_, i) => [R * 1.2 * Math.cos(i / 40 * 2 * Math.PI), R * .84 * Math.sin(i / 40 * 2 * Math.PI), .6]), l = [{ x: 0, y: 0, svg: couleur('rouge', cylindre(P, 0, 0, 0, 8, 8 + r.d * 2)) }, { x, y: y + .1, svg: couleur('bleu', boite(P, x - 7, y - 6, 0, 14, 12, 16, 3) + cylindre(P, x, y, 16, 4, 6)) }]; if (e.h) l.push({ x: 18, y: 14, svg: cylindre(P, 18, 14, 0, 5, 20) }); let s = socle(P, -108, -72, 216, 144); for (let i = 1; i < 41; i += 1) s += i % 2 ? couleur('jaune', tige(P, pts[i - 1], pts[i])) : ''; return s + range(P, l); },
  lecture(e, r) { return e.h ? '**La loi 1 écrase les deux autres.** Il fonce, sans regarder le danger. C\'est ce qui sauve tout le monde dans la nouvelle.' : r.d === 0 ? 'Aucun danger : il y va, et il revient.' : 'Il s\'arrête à **' + nombre(d(r) / 2, 0) + ' mètres** et tourne en rond. ' + (r.o <= 3 ? 'On lui avait dit « si tu peux, va chercher ça ». Ordre trop mou.' : 'Ordre plus ferme : il s\'approche, sans jamais arriver.') + ' **Il respecte parfaitement ses trois lois.**'; }
};
