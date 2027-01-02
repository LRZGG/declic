/* Sur une chaîne tendue entre deux attaches, un mousqueton remplace le maillon manqué et préserve la suite sans ajouter de jour joué. */
machine = {
  titre:'Le maillon de secours',
  explication:'Semaine fictive avec une absence. Les maillons bleus comptent encore. Le fermoir jaune raccorde les deux bouts sans ajouter de jour joué.',
  cadrage:{points:[[-116,-38,-15],[116,38,-15],[-116,38,0],[116,-38,0],[-100,-25,34],[100,-25,34]],azimut:72,elevation:39,hauteur:171},
  reglages:[{id:'j',nom:'Jour manqué',min:1,max:7,pas:1,valeur:5}],
  etat:{joker:false},boutons:[{id:'j',nom:'Poser ou retirer le joker'}],
  appuie(id,e) {e.joker=!e.joker;},
  dessine(e,r,P) {
    let s=socle(P,-116,-38,232,76), arriere='',debout='',avant='';
    for(const x of [-98,98]){
      s+=boite(P,x-9,-22,0,18,44,5,4)+cylindre(P,x,0,5,8,7);
      s+=cylindre(P,x,0,12,5,13)+cylindre(P,x,0,25,9,5);
      s+=L(k.knurl(x,0,9,25,30,32,P))+L(k.ring(x,0,5,30,P));
      s+=trait(P,[x-5,0,30],[x+5,0,30]);
      s+=k.dotsSvg(k.pointsAt([[x,-16,5],[x,16,5]],P),{size:1});
    }
    // Demi-anneaux horizontaux de part et d’autre des maillons verticaux.
    for(let i=1;i<=7;i++){
      const x=27*(i-4), manque=i===r.j, c=manque?'jaune':i>r.j||e.joker?'bleu':'';
      s+=texte(P,x,26,0,i,10);
      if(manque&&!e.joker) continue;
      const arc=(a,b,d)=>Array.from({length:25},(_,j)=>{
        const t=a+(b-a)*j/24;
        return [x+(15+d)*Math.cos(t),(8+d)*Math.sin(t)];
      });
      if(i%2){
        for(const y of [-1,1]){
          const contour=arc(0,y*Math.PI,3).concat(arc(y*Math.PI,0,-3));
          let moitie=couleur(c,S(k.extrude(contour,13,5,P,{convex:false})));
          if(y>0 && manque) moitie+=boite(P,x-8,4,12,16,8,7,3)+cylindre(P,x-5,8,19,1.7,1)+boite(P,x+1,3,11,4,10,9,1);
          if(y<0) arriere+=moitie; else avant+=moitie;
        }
      } else {
        const anneau=d=>k.pathOf(arc(0,d>0?2*Math.PI:-2*Math.PI,d).map(([a,b])=>k.iso([a,0,16+b],P)),true);
        debout+=couleur(c,'<path class="ent" d="'+anneau(3)+anneau(-3)+'"/>');
        if(manque) debout+=boite(P,x-7,-3,21,14,6,6)+L(k.sideRing([x-4,3,24],1.5,'y',P),'hi');
      }
    }
    return s+arriere+debout+avant;
  },
  lecture(e,r) {
    return 'Jours joués : **6**. Série en fin de semaine : **'+(e.joker?6:7-r.j)+'**. '+(e.joker?'La chaîne tient.':'Le trou coupe la suite.');
  }
}
