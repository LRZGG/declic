/* Sur deux routes, déplacer une voiture charge le raccourci et révèle quand aucun conducteur ne peut gagner du temps en changeant seul de chemin. */
// Le détour prend six minutes. Sur le raccourci, chacun ajoute une minute, y compris le nouvel arrivant.
const total=n=>n*(2+n)+(6-n)*6;
function voiture(P,x,y){
  let s=boite(P,x-14,y-7,5,28,14,5,3)+boite(P,x-8,y-6,10,15,12,6,2);
  s+=plaque(P,[[x-6,y+6,11],[x+5,y+6,11],[x+5,y+6,15],[x-6,y+6,15]],0);
  s+=trait(P,[x,y+6,11],[x,y+6,15]);
  s+=plaque(P,[[x+6,y-5,16],[x+6,y+5,16],[x+10,y+5,10],[x+10,y-5,10]],1);
  for(const a of [-8,8]){
    const c=[x+a,y+7,6];
    s+='<path class="ent" d="'+k.sideRing(c,4,'y',P)+'"/>'+L(k.sideRing(c,1.8,'y',P),'hi');
  }
  return s;
}
machine={
  titre:'Le raccourci bouché',
  explication:'Trajets fictifs. Le détour prend 6 minutes. Les pastilles indiquent les minutes. Le raccourci du haut prend 2 minutes plus une par voiture qui le prend. Déplace un conducteur, en comptant sa propre arrivée.',
  cadrage:{points:[[-116,-62,-15],[116,62,-15],[-116,62,0],[116,-62,0],[-100,-47,34],[100,-47,34]],azimut:73,elevation:40,hauteur:202},
  reglages:[{id:'n',nom:'Voitures sur le raccourci',min:0,max:6,pas:1,valeur:4}],
  dessine(e,r,P){
    let s=socle(P,-116,-62,232,124);
    for(const y of [-27,27]){
      const n=y<0?r.n:6-r.n;
      s+=boite(P,-108,y-21,0,216,42,2,4);
      for(const d of [-22,20]) s+=boite(P,-107,y+d,2,214,2,3,1);
      for(let x=-78;x<96;x+=15) s+=trait(P,[x,y+13,2],[x+8,y+13,2],'mid');
      s+=cylindre(P,-96,y,2,9,3)+L(k.ring(-96,y,7,5,P));
      s+=texte(P,-96,y,5,y<0?2+n:6,10);
      for(let j=0;j<n;j++) s+=couleur(y<0?'bleu':'',voiture(P,90-j*32,y-1));
    }
    return s;
  },
  lecture(e,r){
    const n=r.n, t=2+n, gain=Math.max(t-6,6-(t+1));
    const conseil=gain>0?'Un conducteur gagne **'+gain+' min** en prenant '+(t>6?'le détour.':'le raccourci.'):'**Équilibre**. Personne ne peut gagner du temps seul.';
    return conseil+' Total du groupe **'+total(n)+' min**.';
  }
};
