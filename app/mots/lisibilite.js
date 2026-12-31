/* La forêt sauvage et la plantation. On compte le bois à chaque récolte. */
const N = 45, h = (e, r, i) => e.p ? [40, 30, 17, 9][r.g - 1] : 12 + (i * 29 + 7) % 34;
machine = {
  titre: 'La forêt qui se compte bien',
  explication: 'Chaque pilier est un arbre. Au départ, la plantation : une seule espèce, en rangs. Le bouton montre la forêt sauvage, où chaque couleur est une espèce. Avance de récolte en récolte. Hauteurs inventées, d\'après l\'histoire que raconte Scott.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -40, 48]], azimut: 56, elevation: 38, hauteur: 300 },
  reglages: [{ id: 'g', nom: 'Récolte numéro', min: 1, max: 4, pas: 1, valeur: 1 }], boutons: [{ id: 'p', nom: 'Sauvage, ou plantée' }], etat: { p: 1 },
  appuie(id, e) { e.p = 1 - e.p; },
  dessine(e, r, P) { const l = []; for (let i = 0; i < N; i++) { const cx = i % 9, cy = Math.floor(i / 9), x = -92 + cx * 23 + (e.p ? 0 : (i * 17 % 13) - 6), y = -46 + cy * 23 + (e.p ? 0 : (i * 11 % 13) - 6), H = h(e, r, i); l.push({ x, y, svg: couleur(e.p ? 'bleu' : ['bleu', 'rouge', 'jaune', 'bleu'][(i * 7) % 4], cylindre(P, x, y, 0, e.p ? 5.5 : 3.5 + (i * 5 % 5), H)) }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e, r) { let t = 0; for (let i = 0; i < N; i++) t += h(e, r, i); return e.p ? 'Récolte ' + r.g + ' : **' + t + ' m de bois**, comptés en une minute. ' + (r.g === 1 ? 'Superbe. On félicite l\'administration.' : r.g < 4 ? 'Le sol s\'épuise, les parasites se régalent.' : 'La forêt meurt. **Elle était pourtant parfaitement en ordre.**') : 'Récolte ' + r.g + ' : environ ' + t + ' m de bois, **impossibles à compter vite**. ' + (r.g === 1 ? 'Moins bien que la plantation, sur le papier.' : 'Et toujours debout.'); }
};
