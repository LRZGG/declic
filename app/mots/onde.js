/* La ola : chaque colonne monte et descend sur place, la bosse avance. */
machine = {
  titre: 'La bosse avance, personne ne bouge',
  explication: 'Chaque colonne monte et descend sur place, avec un petit retard sur sa voisine. Suis la rouge des yeux : elle ne fait jamais un pas de côté. Ce qui voyage, c\'est la secousse.',
  cadrage: { points: [[-114, -30, -15], [114, -30, -15], [-114, 30, -15], [114, 30, -15], [0, -20, 80]], azimut: 62, elevation: 26, hauteur: 260 },
  reglages: [{ id: 'l', nom: 'Distance entre deux bosses', min: 4, max: 20, pas: 1, valeur: 11 }, { id: 'a', nom: 'Force de la secousse', min: 0, max: 30, pas: 1, valeur: 22 }], boutons: [{ id: 'go', nom: 'Lancer la vague' }], etat: { t: 0, m: 1 },
  appuie(id, e) { e.m = 1; e.d = 0; },
  pas(dt, e) { if (!e.m) return false; e.t += dt; e.d = (e.d || 0) + dt; if (e.d > 9) { e.m = 0; return false; } return true; },
  dessine(e, r, P) { let s = socle(P, -114, -30, 228, 60); for (let i = 0; i < 22; i++) { const h = 36 + r.a * Math.sin(2 * Math.PI * (i / r.l - e.t * .45)), b = boite(P, -108 + i * 9.9, -13, 0, 7.6, 26, h, 1); s += couleur(i === 11 ? 'rouge' : 'bleu', b); } return s; },
  lecture(e, r) { return r.a ? 'Bosses espacées de **' + r.l + ' colonnes**. ' + (r.l < 7 ? 'Serrées : en son, ce serait aigu.' : r.l > 14 ? 'Étalées : en son, ce serait grave.' : 'La colonne rouge reste à sa place.') : 'Sans secousse, il n\'y a rien à transporter.'; }
};
