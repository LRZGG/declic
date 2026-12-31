/* Sur un compteur à aiguille, la distance entre le score attendu et le résultat détermine combien de points une victoire ou une défaite te vaut. */
const attendu = r => 1/(1+10**(r.d/400));
const variation = (e,r) => 32*(e.score-attendu(r));
const position = v => Math.PI*(1.25+1.5*v);
machine = {
  titre:'Le poids de la surprise',
  explication:'Exemple Elo avec un coefficient de 32, indépendant du MMR secret de Riot. L’aiguille marque l’attente et le bouton sur le bord indique le résultat. Plus ils s’écartent, plus la cote change.',
  cadrage:{points:[[-103,-63,-15],[103,63,-15],[-103,63,0],[103,-63,0],[-66,-58,30],[87,-36,36]],azimut:67,elevation:50,hauteur:254},
  reglages:[{id:'d',nom:'Avance de l’adversaire en points',min:-400,max:400,pas:20,valeur:200}],
  boutons:[{id:'1',nom:'Victoire'},{id:'.5',nom:'Nul'},{id:'0',nom:'Défaite'}],
  etat:{score:1},
  appuie(id,e) {e.score=Number(id);},
  dessine(e,r,P) {
    const x=-23, a=attendu(r), point=(v,d)=>[x+d*Math.sin(position(v)),-d*Math.cos(position(v))];
    let s=socle(P,-103,-65,206,130);
    for(const [ray,z,h] of [[61,0,5],[58,5,13],[60,18,5],[56,23,2]]) {
      s+=S(k.cylinder(x,0,ray,z,h,P,96,.7));
      if(z===18) s+=L(k.knurl(x,0,ray,z,z+h,120,P),'lo');
    }
    s+=L([54,48,37].map(d=>k.ring(x,0,d,25,P,96)).join(''));
    const t=k.radialTicks(x,0,48,40,5,25,[4,9],P,position(0),1.5*Math.PI);
    s+=L(t.minor)+L(t.major,'hi');
    for(const v of [0,.5,1]) s+=texte(P,...point(v,30),25,nombre(v,v===.5?1:0),8);
    const d=e.score-a;
    if(Math.abs(d)>.0001) {
      const arc=rad=>Array.from({length:61},(_,i)=>point(a+d*i/60,rad));
      s+=couleur(d>0?'bleu':'rouge',S(k.extrude(arc(53).concat(arc(49).reverse()),25,1,P,{convex:false})));
    }
    s+=cylindre(P,...point(e.score,51),26,4,3);
    const [u,v]=point(a,1);
    s+=S(k.extrude([point(a,-8),[x+v*2,-(u-x)*2],point(a,48),[x-v*2,(u-x)*2]],26,2,P));
    s+=cylindre(P,x,0,28,5,3)+L(k.ring(x,0,3,31,P));
    s+=boite(P,42,-42,0,47,83,10,6)+boite(P,45,-36,10,41,23,3);
    s+=texte(P,65,-24,13,(d>0?'+':'')+nombre(variation(e,r)),11);
    s+=cylindre(P,65,13,10,18,7)+cylindre(P,65,13,17,14,14)+L(k.knurl(65,13,14,17,31,44,P));
    s+=L(k.ring(65,13,11,31,P))+L(k.lineOnTop([65,13],[65+11*Math.sin(position(a)),13-11*Math.cos(position(a))],31,P),'hi');
    return s+cylindre(P,65,13,31,2,1);
  },
  lecture(e,r) {
    const v=variation(e,r);
    return 'Attendu **'+nombre(attendu(r),2)+'**, obtenu **'+nombre(e.score,1)+'**. Variation : **'+(v>0?'+':'')+nombre(v)+' points**.';
  }
}
