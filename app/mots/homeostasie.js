/* Dehors ça change, dedans ça corrige. */
machine = {
  titre: 'Dehors ça bouge, dedans non',
  explication: 'Rouge : la température dehors, que tu règles. Bleu : celle du corps. Jaune : l\'effort de correction, frissons ou sueur. Coupe le thermostat, et regarde le bleu suivre le rouge. Modèle simplifié.',
  cadrage: { points: [[-104, -42, -15], [104, -42, -15], [-104, 42, -15], [104, 42, -15], [0, 0, 92]], azimut: 58, elevation: 30, hauteur: 290 },
  reglages: [{ id: 'd', nom: 'Température dehors (°)', min: -10, max: 45, pas: 1, valeur: 5 }], boutons: [{ id: 'c', nom: 'Couper, ou remettre' }], etat: { t: 37, c: 1 },
  appuie(id, e) { e.c = 1 - e.c; }, pas(dt, e, r) { const v = e.c ? 37 : r.d, d = v - e.t; if (Math.abs(d) < .04) { e.t = v; return false; } e.t += d * Math.min(1, dt * (e.c ? 2.5 : .5)); return true; },
  dessine(e, r, P) { const z = t => 6 + (t + 10) * 1.45, k = e.c ? Math.abs(37 - r.d) : 0; let s = socle(P, -104, -42, 208, 84) + trait(P, [-98, -34, 0], [-98, -34, z(37)], 'mid') + trait(P, [98, -34, 0], [98, -34, z(37)], 'mid') + rayon(P, [-98, -34, z(37)], [98, -34, z(37)]); return s + range(P, [{ x: -62, y: 0, svg: couleur('rouge', cylindre(P, -62, 0, 0, 18, z(r.d))) }, { x: 0, y: 0, svg: couleur('bleu', cylindre(P, 0, 0, 0, 18, z(e.t))) }, { x: 62, y: 0, svg: couleur('jaune', cylindre(P, 62, 0, 0, 18, Math.max(1, k * 1.4))) }]); },
  lecture(e, r) { return 'Dehors ' + r.d + '°, dedans **' + nombre(e.t, 1) + '°**. ' + (e.c ? (Math.abs(37 - r.d) > 25 ? 'Il a l\'air tranquille. En fait, il travaille à fond.' : 'Une petite correction suffit.') : 'Plus rien ne corrige : **le dedans suit le dehors**.'); }
};
