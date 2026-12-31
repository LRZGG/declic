/* Quarante cachettes, une clé. On fouille tout dans l'ordre, ou on commence par les endroits probables. */
const PR = [22, 7, 31, 13, 26], N = 40, ordre = e => e.m ? [...PR, ...Array.from({ length: N }, (_, i) => i).filter(i => !PR.includes(i))] : Array.from({ length: N }, (_, i) => i);
machine = {
  titre: 'Où sont mes clés ?',
  explication: 'Quarante cachettes. En jaune, les cinq où la clé finit d\'habitude : je suppose que c\'est 8 fois sur 10. Bleu : ce qu\'on a fouillé. Compare les deux méthodes, et cache la clé plusieurs fois.',
  cadrage: { points: [[-112, -62, -15], [112, -62, -15], [-112, 62, -15], [112, 62, -15], [0, -50, 26]], azimut: 58, elevation: 42, hauteur: 290 },
  reglages: [], boutons: [{ id: 'm', nom: 'Changer de méthode' }, { id: 'c', nom: 'Cacher ailleurs' }], etat: { m: 1, k: 13 },
  appuie(id, e) { if (id === 'm') e.m = 1 - e.m; else e.k = Math.random() < .8 ? PR[Math.floor(Math.random() * 5)] : Math.floor(Math.random() * N); },
  dessine(e, r, P) { const o = ordre(e), n = o.indexOf(e.k), vu = new Set(o.slice(0, n)), l = []; for (let i = 0; i < N; i++) { const x = -96 + (i % 8) * 27.4, y = -48 + Math.floor(i / 8) * 24, p = PR.includes(i), c = i === e.k ? 'rouge' : vu.has(i) ? 'bleu' : p ? 'jaune' : ''; l.push({ x, y, svg: couleur(c, boite(P, x - 8, y - 8, 0, 16, 16, i === e.k ? 20 : vu.has(i) ? 3 : 8, 1.5)) }); } return socle(P, -112, -62, 224, 124) + range(P, l); },
  lecture(e) { const n = ordre(e).indexOf(e.k) + 1; return (e.m ? 'Les endroits probables d\'abord : ' : 'Tout dans l\'ordre : ') + '**' + n + (n > 1 ? ' cachettes' : ' cachette') + '**. ' + (e.m ? (n <= 5 ? 'Vite trouvé, sans aucune garantie.' : 'Cette fois, la règle s\'est trompée.') : 'Sûr de trouver, mais souvent long.'); }
};
