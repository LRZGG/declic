/* Une bille dans un paysage à deux creux. On penche, elle tient, puis elle part. */
const V = (x, h) => x ** 4 / 4 - x * x / 2 - h * x, D = (x, h) => x ** 3 - x - h;
machine = {
  titre: 'Elle tient, elle tient, elle part',
  explication: 'La bille est dans un creux. Pousse doucement vers la droite : elle résiste. Passé le seuil, elle tombe de l\'autre côté. Reviens au même réglage : elle, elle ne revient pas.',
  cadrage: { points: [[-114, -34, -15], [114, -34, -15], [-114, 34, -15], [114, 34, -15], [-100, 0, 92]], azimut: 64, elevation: 22, hauteur: 270 },
  reglages: [{ id: 'h', nom: 'Pousser vers la droite', min: -60, max: 60, pas: 1, valeur: 0 }], boutons: [{ id: 'z', nom: 'Remettre à gauche' }], etat: { x: -1, z: 0 },
  appuie(id, e) { e.x = -1; e.z = 1; },
  pas(dt, e, r) { const h = r.h / 100; if (e.z && r.h > 35) { e.z = 0; } const d = D(e.x, h); if (Math.abs(d) < .002) return false; for (let i = 0; i < 6; i++) e.x -= D(e.x, h) * Math.min(.05, dt * .7); return true; },
  dessine(e, r, P) {
    const h = r.h / 100, z = x => 24 + V(x, h) * 62, px = x => x * 62; let s = socle(P, -114, -34, 228, 68);
    for (let i = 0; i < 24; i++) { const a = -1.62 + i * .135, b = a + .135, m = z((a + b) / 2); s += boite(P, px(a), -16, 0, px(b) - px(a), 32, Math.max(1, Math.min(82, m)), 0); }
    return s + couleur(e.x > 0 ? 'rouge' : 'bleu', cylindre(P, px(e.x), 0, Math.max(1, Math.min(82, z(e.x))), 8, 14));
  },
  lecture(e, r) { const d = e.x > 0; return d ? (r.h <= 0 ? '**Elle est restée à droite**, alors que tu ne pousses plus.' : '**Basculé.** Ramène le réglage à zéro, pour voir.') : r.h > 28 ? 'Elle tient encore. **Le seuil est tout près.**' : 'Dans le creux de gauche. Une petite poussée ne change rien.'; }
};
