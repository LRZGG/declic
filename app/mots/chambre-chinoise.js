/* Une forme entre, le livre dit laquelle rendre, une forme sort. Personne n'a compris. */
const F = (P, t, x, y, z, k) => t === 0 ? cylindre(P, x, y, z, 8 * k, 6) : t === 1 ? boite(P, x - 7 * k, y - 7 * k, z, 14 * k, 14 * k, 6, 1) : t === 2 ? cylindre(P, x, y, z, 4 * k, 13) : boite(P, x - 10 * k, y - 4 * k, z, 20 * k, 8 * k, 6, 1);
const R = [3, 2, 1, 0];
machine = {
  titre: 'Répondre sans comprendre',
  explication: 'Une forme entre à gauche, en bleu. Au milieu, le livre de règles : cette forme-ci donne celle-là. À droite, la réponse sort, en rouge. Dehors, on jurerait que quelqu\'un comprend.',
  cadrage: { points: [[-118, -62, -15], [118, -62, -15], [-118, 62, -15], [118, 62, -15], [0, -56, 44]], azimut: 58, elevation: 40, hauteur: 300 },
  reglages: [], boutons: [{ id: 'q', nom: 'Glisser une autre question' }], etat: { t: 0, x: 1, n: 1 },
  appuie(id, e) { e.t = (e.t + 1 + Math.floor(Math.random() * 3)) % 4; e.x = 0; e.n++; },
  pas(dt, e) { if (e.x >= 1) return false; e.x = Math.min(1, e.x + dt * .55); return true; },
  dessine(e, r, P) { const f = [boite(P, -50, -56, 0, 100, 5, 42, 1), boite(P, -50, -51, 0, 5, 30, 42, 1), boite(P, 45, -51, 0, 5, 30, 42, 1)]; let s = socle(P, -118, -62, 236, 124) + f.join('');
    for (let i = 0; i < 4; i++) { const y = -36 + i * 24, on = i === e.t && e.x > .3; s += (on ? couleur('jaune', boite(P, -40, y - 11, 0, 80, 22, 1.5, 2)) : boite(P, -40, y - 11, 0, 80, 22, 1.5, 2)) + F(P, i, -22, y, 1.5, .8) + trait(P, [-6, y, 2], [6, y, 2]) + F(P, R[i], 22, y, 1.5, .8); }
    const a = Math.min(1, e.x / .3), b = Math.max(0, (e.x - .7) / .3); return s + (e.x < 1 || 1 ? couleur('bleu', F(P, e.t, -100 + a * 28, 0, 0, 1)) : '') + (b > 0 ? couleur('rouge', F(P, R[e.t], 70 + b * 28, 0, 0, 1)) : ''); },
  lecture(e) { return e.x < .3 ? 'Une question arrive.' : e.x < .7 ? 'On cherche la forme dans le livre.' : '**' + e.n + (e.n > 1 ? ' réponses justes sur ' + e.n : ' réponse juste') + '.** Et toi, tu sais ce que ces formes veulent dire ? Celui qui est dedans non plus.'; }
};
