/* Sur une place à trois kiosques, ajouter une horloge peut aider deux joueurs à choisir le même rendez-vous sans se parler. */
function kiosque(P,x,horloge){
  let s=boite(P,x-28,-28,0,56,47,5,4);
  s+=boite(P,x-23,-24,5,46,37,44);
  s+=plaque(P,[[x-18,13,22],[x+18,13,22],[x+18,13,44],[x-18,13,44]],1);
  for(const a of [-19,0,17]) s+=boite(P,x+a,13,22,2,2,22,1);
  s+=boite(P,x-21,13,19,42,6,3);
  for(const a of [-17,-9,-1,7,15]) s+=trait(P,[x+a,13,5],[x+a,13,19],'lo');
  s+=boite(P,x-28,-29,49,56,49,4,3);
  for(const d of [-24,-14,-4,6,16]) s+=boite(P,x+d,17,45,9,3,5,1);
  s+=boite(P,x-21,-23,53,42,37,4);
  if(horloge){
    s+=cylindre(P,x,-3,57,6,11);
    const c=[x,-3,80];
    let h='<path class="ent" d="'+k.sideRing(c,16,'y',P,48)+'"/>';
    h+=L(k.sideRing(c,14,'y',P,48),'hi');
    for(let j=0;j<12;j++){
      const pt=r=>[x+r*Math.cos(j*Math.PI/6),-3,80+r*Math.sin(j*Math.PI/6)];
      h+=trait(P,pt(12),pt(14));
    }
    h+=trait(P,c,[x,-3,91])+trait(P,c,[x+7,-3,80]);
    s+=couleur('jaune',h);
  }
  return s;
}
machine={
  titre:'Où se retrouver ?',
  explication:'À deux sur le même téléphone. Chacun choisit un kiosque sans voir le choix de l’autre. Passe le téléphone après le premier choix. Essaie aussi sans horloge. Les trois lieux se valent.',
  cadrage:{points:[[-116,-35,-15],[116,54,-15],[-116,54,0],[116,-35,0],[-78,-3,97],[78,-3,97]],azimut:75,elevation:24,hauteur:222},
  reglages:[{id:'h',nom:'Horloge (0 pour aucune)',min:0,max:3,pas:1,valeur:2}],
  boutons:[1,2,3].map(i=>({id:String(i),nom:'Kiosque '+i})),
  etat:{a:0,b:0,h:2},
  pas(dt,e,r){if(e.h!==r.h){e.h=r.h;e.a=e.b=0;}return false;},
  appuie(id,e,r){
    e.h=r.h;
    if(!e.a||e.b){e.a=Number(id);e.b=0;}else e.b=Number(id);
  },
  dessine(e,r,P){
    let s=socle(P,-116,-36,232,90);
    for(const x of [-39,39]) s+=trait(P,[x,-31,0],[x,49,0],'lo');
    for(let i=1;i<=3;i++){
      const x=75*(i-2);
      s+=kiosque(P,x,i===r.h)+texte(P,x,34,0,i,15);
      if(e.b&&e.h===r.h) for(const d of [-1,1]) if((d<0?e.a:e.b)===i){
        const a=x+d*17;
        s+=couleur(d<0?'bleu':'rouge',cylindre(P,a,35,0,7,3)+cylindre(P,a,35,3,4,9)+cylindre(P,a,35,12,6,5));
      }
    }
    return s;
  },
  lecture(e,r){
    if(!e.a||e.h!==r.h) return 'Joueur 1, **choisis ton rendez-vous**.';
    if(!e.b) return 'Choix caché. **Au joueur 2** de choisir.';
    return (e.a===e.b?'**Retrouvés au '+e.a+' !**':'**Raté.** Vous avez choisi '+e.a+' et '+e.b+'.')+' Choisis à nouveau pour rejouer.';
  }
};
