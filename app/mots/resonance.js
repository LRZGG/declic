/* Sept tiges de longueurs différentes, secouées au même rythme : une seule s'emballe. */
const HZ = [.8, 1, 1.25, 1.55, 1.9, 2.3, 2.8], gain = (f, f0) => { const q = f / f0; return 1 / Math.sqrt((1 - q * q) ** 2 + (.1 * q) ** 2); }, ht = f0 => 92 / Math.pow(f0, .75) + 6;
machine = {
  titre: 'Le bon rythme, pas la force',
  explication: 'Le socle bouge toujours aussi peu. Chaque tige a son rythme à elle : longue et lente, courte et rapide. Seule celle dont tu trouves le rythme part en vrille.',
  cadrage: { points: [[-114, -44, -15], [114, -44, -15], [-114, 44, -15], [114, 44, -15], [-90, 0, 128]], azimut: 60, elevation: 26, hauteur: 290 },
  reglages: [{ id: 'f', nom: 'Rythme des secousses', min: .6, max: 3, pas: .05, valeur: 1.25 }], boutons: [{ id: 'go', nom: 'Secouer' }],
  etat: { t: 0, f: 1.25, m: 1 },
  appuie(id, e) { e.t = 0; e.m = 1; },
  pas(dt, e, r) { if (e.f !== r.f) { e.f = r.f; e.t = 0; e.m = 1; } if (!e.m) return false; e.t += dt; if (e.t > 6) { e.m = 0; return false; } return true; },
  dessine(e, r, P) {
    let s = socle(P, -114, -44, 228, 88);
    return s + HZ.map((f0, i) => { const x = -90 + i * 30, g = gain(r.f, f0), A = Math.min(34, g * 3.2), y = A * Math.sin(e.t * r.f * 3.2 + .9), h = ht(f0), fort = g > 4; return courbe2(P, x, y, h, fort) + couleur(fort ? 'rouge' : 'bleu', bouton(P, x, y, h)); }).join('');
  },
  lecture(e, r) { const g = HZ.map(f0 => gain(r.f, f0)), k = g.indexOf(Math.max(...g)); return g[k] > 4 ? 'La tige ' + (k + 1) + ' bouge **' + nombre(g[k], 0) + ' fois plus** que le socle : c\'est la résonance.' : 'Aucune tige n\'est sur ce rythme. Rien ne s\'emballe.'; }
};
function courbe2(P, x, y, h) { const p = []; for (let i = 0; i <= 6; i++) { const t = i / 6; p.push([x, y * t * t, h * t]); } return p.slice(1).map((q, i) => trait(P, p[i], q, 'hi')).join(''); }
function bouton(P, x, y, h) { return cylindre(P, x, y, h, 6, 9); }
