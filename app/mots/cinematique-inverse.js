/* On place la main, le calcul trouve l'épaule et le coude. */
const L1 = 56, L2 = 46;
function ik(r, e) { const x = r.x, z = r.z, d = Math.hypot(x, z), hors = d > L1 + L2 || d < L1 - L2, k = Math.max(L1 - L2 + .1, Math.min(L1 + L2 - .1, d)), a = Math.atan2(z, x), b = Math.acos((L1 * L1 + k * k - L2 * L2) / (2 * L1 * k)) * (e.c ? -1 : 1), t = a + b, c = [L1 * Math.cos(t), L1 * Math.sin(t)], m = [k * Math.cos(a), k * Math.sin(a)], u = Math.acos((L1 * L1 + L2 * L2 - k * k) / (2 * L1 * L2)); return { hors, c, m, t: Math.round(t * 180 / Math.PI), u: Math.round(u * 180 / Math.PI) }; }
machine = {
  titre: 'Pose la main, il trouve le reste',
  explication: 'Déplace la cible jaune. Tu ne règles aucun angle : c\'est le calcul qui trouve ceux de l\'épaule et du coude. Essaie de la mettre trop loin, puis change de solution.',
  cadrage: { points: [[-70, -30, -15], [104, -30, -15], [-70, 30, -15], [104, 30, -15], [0, 0, 118]], azimut: 62, elevation: 22, hauteur: 310 },
  reglages: [{ id: 'x', nom: 'Cible, vers la droite', min: 10, max: 120, pas: 1, valeur: 66 }, { id: 'z', nom: 'Cible, vers le haut', min: 0, max: 80, pas: 1, valeur: 38 }], boutons: [{ id: 'c', nom: 'L\'autre solution' }], etat: { c: 0 },
  appuie(id, e) { e.c = 1 - e.c; },
  dessine(e, r, P) { const o = ik(r, e), O = -24, q = p => [p[0] + O, 0, Math.max(3, p[1] + 20)]; return socle(P, -70, -30, 174, 60) + cylindre(P, O, 0, 0, 13, 16) + couleur('jaune', cylindre(P, r.x + O, 0, r.z + 14, 7, 10)) + trait(P, [r.x + O, 0, 0], [r.x + O, 0, r.z + 14], 'mid') + couleur(o.hors ? 'rouge' : 'bleu', tige(P, [O, 0, 20], q(o.c)) + tige(P, q(o.c), q(o.m))) + couleur('rouge', cylindre(P, O, 0, 16, 6, 8) + cylindre(P, q(o.c)[0], 0, q(o.c)[2] - 4, 6, 8)); },
  lecture(e, r) { const o = ik(r, e); return o.hors ? '**Aucune solution.** La cible est hors de portée, il tend le bras vers elle.' : 'Épaule à **' + nombre(o.t, 0) + '°**, coude ouvert à **' + o.u + '°**. ' + (e.c ? 'Même point, autre posture.' : 'Il existe une seconde solution.'); }
};
