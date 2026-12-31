/* Dans deux plumiers, les crayons utilisés avant et après un concours se comparent avec ou sans médaille promise pour tester si l’envie persiste. */
machine = {
  titre:'Les crayons et la médaille',
  explication:'Atelier fictif. Un crayon vaut une minute de dessin libre. Seul le groupe de gauche a reçu la promesse d’une médaille. Compare les deux groupes avant et après.',
  cadrage:{points:[[-116,-75,-15],[116,75,-15],[-116,75,0],[116,-75,0],[-105,-64,28],[105,-64,20]],azimut:70,elevation:48,hauteur:241},
  reglages:[{id:'a',nom:'Après un prix promis',min:0,max:8,pas:1,valeur:3},{id:'b',nom:'Sans prix',min:0,max:8,pas:1,valeur:6}],
  etat:{avant:false},boutons:[{id:'voir',nom:'Avant ou après'}],
  appuie(id,e) {e.avant=!e.avant;},
  dessine(e,r,P) {
    let s=socle(P,-116,-75,232,150);
    for(const x of [-53,53]){
      const n=e.avant?6:x<0?r.a:r.b;
      s+=boite(P,x-49,-64,0,98,128,6,7);
      s+=L(k.planOutline({x:x-45,y:-60,w:90,d:120,r:4},6,P));
      for(const d of [-32,32]) s+=boite(P,x+d-7,-67,4,14,6,4);
      for(const y of [-40,15]) s+=boite(P,x-42,y,6,84,7,3,2);
      for(let i=0;i<8;i++){
        const a=x-35+10*i;
        if(i>=n){
          s+=L(k.planOutline({x:a-3,y:-33,w:6,d:45,r:3},6,P),'faint');
          continue;
        }
        s+=couleur(x<0?'bleu':'',boite(P,a-4,-38,9,8,58,7,1));
        s+=trait(P,[a+1,-38,16],[a+1,20,16],'mid');
        s+=plaque(P,[[a-4,-38,16],[a,-51,12],[a+4,-38,16]],3);
        s+=plaque(P,[[a-1.3,-47,13],[a,-51,12],[a+1.3,-47,13]],0);
        s+=boite(P,a-4,20,9,8,6,7,1);
      }
      s+=boite(P,x-10,58,6,20,7,4)+L(k.planOutline({x:x-6,y:59,w:12,d:4,r:1},10,P));
    }
    if(!e.avant){
      for(const d of [-1,1]) s+=plaque(P,[[-53+26*d,30,6],[-53+34*d,32,6],[-53+8*d,50,6],[-53,43,6]],1);
      s+=couleur('jaune',cylindre(P,-53,43,6,14,4))+L(k.ring(-53,43,12,10,P),'hi');
      const etoile=Array.from({length:10},(_,i)=>{
        const r=i%2?5:11;
        return [-53+r*Math.sin(i*Math.PI/5),43-r*Math.cos(i*Math.PI/5)];
      });
      s+=couleur('jaune',S(k.extrude(etoile,10,1,P,{convex:false})));
    }
    return s;
  },
  lecture(e,r) {
    return e.avant?'Avant : **6 minutes** de chaque côté.':'Après : **'+r.a+' min** à gauche et **'+r.b+' min** à droite. '+(r.a<6&&r.a<r.b?'Une baisse à étudier, sans conclure.':'Pas de baisse propre au groupe récompensé.');
  }
}
