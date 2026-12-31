/* Sur un établi de combat, les entailles de la dague et les impacts du marteau progressent à des cadences différentes et changent le vainqueur. */
const coups = r => [r.t+1,Math.floor(r.t/3)+1];
const degats = r => [4*coups(r)[0],r.f*coups(r)[1]];
machine = {
  titre:'La dague contre le marteau',
  explication:'Duel fictif. Les deux armes frappent au départ. La dague enlève 4 points chaque seconde, le marteau frappe toutes les trois secondes. Chaque entaille marque un coup.',
  cadrage:{points:[[-114,-60,-15],[114,60,-15],[-114,60,0],[114,-60,0],[-105,-53,18],[108,-38,15]], azimut:72,elevation:48,hauteur:214},
  reglages:[{id:'t',nom:'Durée en secondes',min:0,max:8,pas:1,valeur:2},{id:'f',nom:'Force du marteau',min:6,max:16,pas:1,valeur:10}],
  dessine(e,r,P) {
    let s=socle(P,-114,-60,228,120);
    const scores=degats(r);
    for(const [i,y] of [[0,-26],[1,26]]) {
      const frappe=i?r.f:4, x=-4+scores[i]*2;
      s+=boite(P,-105,y-23,0,100,46,3,7);
      s+=L(k.planOutline({x:-102,y:y-20,w:94,d:40,r:5},3,P),'lo');
      s+=boite(P,-98,y-5,3,i?58:30,10,7,4);
      for(let j=-95;j<-70;j+=4) s+=trait(P,[j,y-4,10],[j+3,y+4,10],'mid');
      if(!i) {
        s+=cylindre(P,-97,y,3,6,8)+boite(P,-68,y-14,3,5,28,8);
        const a=[-63,y-9,6], b=[-63,y+9,6], c=[-14,y,6], d=[-63,y,12];
        s+=plaque(P,[a,c,d],3)+plaque(P,[b,c,d],1);
        s+=cylindre(P,-65,y,11,2,2);
      } else {
        s+=boite(P,-40,y-14,3,21,28,15,2);
        for(const v of [-20,14]) s+=boite(P,-42,y+v,3,25,6,15,1);
        s+=boite(P,-35,y-5,18,11,10,1);
        s+=L(k.planOutline({x:-33,y:y-3,w:7,d:6,r:1},19,P));
      }
      s+=reglette(P,-4,92,y+10,4)+boite(P,-4,y-8,0,96,16,2);
      for(let j=0;j<coups(r)[i];j++)
        s+=couleur(scores[i]>scores[1-i]?'bleu':'',boite(P,-4+j*frappe*2,y-6,2,frappe*2-1,12,4,1));
      s+=boite(P,x-1,y-9,6,2,18,3,.6);
      s+=S(k.extrude([[x-3,y+9],[x+3,y+9],[x,y+14]],6,2,P));
      s+=cylindre(P,101,y,0,8,5)+L(k.knurl(101,y,8,0,5,30,P));
      s+=texte(P,101,y,5,scores[i],9);
    }
    return s;
  },
  lecture(e,r) {
    const [a,b]=degats(r);
    return 'À '+r.t+' s, dague **'+a+'**, marteau **'+b+'**. '+(a===b?'Égalité.':a>b?'La dague mène.':'Le marteau mène.');
  }
}
