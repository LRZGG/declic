function terrain(r) {
  let n = r.g;
  return Array.from({ length: 32 }, (_, i) => {
    n = (n*16807) % 2147483647;
    return { x: (i%8-3.5)*26, y: (Math.floor(i/8)-1.5)*24, h: n%7 };
  });
}
machine = {
  titre: 'Un archipel à retrouver',
  explication: 'Relief fictif. La graine détermine les hauteurs des dalles. En bleu, la mer recouvre les plus basses. Change la graine puis reviens au même nombre.',
  cadrage: { points: [[-116, -56, -15], [116, -56, -15], [-116, 56, -15], [116, 56, -15], [-96, -40, 90], [96, -40, 90]], azimut: 66, elevation: 33, hauteur: 248 },
  reglages: [{ id: 'g', nom: 'Graine', min: 1, max: 50, pas: 1, valeur: 17 },
    { id: 'eau', nom: 'Niveau de la mer', min: 0, max: 6, pas: 1, valeur: 2 }],
  dessine(e, r, P) {
    return socle(P, -116, -56, 232, 112) + range(P, terrain(r).map(({x,y,h}) => ({
      x, y, svg: couleur(h <= r.eau ? 'bleu' : '', boite(P, x-13, y-12, 0, 26, 24, 4+10*Math.max(h,r.eau), 1))
    })));
  },
  lecture(e, r) {
    const n = terrain(r).filter(p => p.h > r.eau).length;
    return 'Graine **' + r.g + '**. Dalles au sec : **' + n + '/32**. ' + (n ? 'Monte la mer sans changer le terrain.' : 'Tout est sous l’eau.');
  }
};
