/* Dans un canal, les caisses flottantes alignées deviennent un pont si elles portent le marcheur, sans règle spéciale de traversée. */
const passage = (e,r) => e.flottent && e.solides && r.n===6;
function caisse(P,x,z,solide){
  const h=z?31:16;
  let s=boite(P,x,-15,z,24,30,h-z,1);
  for(const d of [8,16]) s+=L(k.segment([x+d,-15,h],[x+d,15,h],P)+k.segment([x+d,15,h],[x+d,15,z],P));
  for(const d of [1,20]) s+=boite(P,x+d,-15,h,3,30,1,1);
  for(const d of [0,1]){
    const a=x+4+16*d,b=x+20-16*d;
    s+=trait(P,[a,-14,h],[b,14,h])+trait(P,[a,15,z+2],[b,15,h-2]);
  }
  s+=k.dotsSvg(k.pointsAt([2.5,21.5].flatMap(a=>[-12,12].map(b=>[x+a,b,h+1])),P),{size:.7});
  return couleur(solide?'':'rouge',s);
}
machine = {
  titre:'Traverser avec la cargaison',
  explication:'Canal fictif sans saut. Aligne les caisses. Essaie de les faire flotter puis de les rendre assez solides pour marcher dessus. Le canal est vu en coupe.',
  cadrage:{points:[[-116,-60,-15],[116,60,-15],[-116,60,0],[116,-60,0],[-106,-50,55],[106,-50,55]],azimut:73,elevation:36,hauteur:210},
  reglages:[{id:'n',nom:'Caisses alignées',min:1,max:6,pas:1,valeur:5}],
  etat:{flottent:true,solides:true},
  boutons:[{id:'eau',nom:'Flotter ou couler'},{id:'poids',nom:'Rigide ou fragile'}],
  appuie(id,e) {
    if(id==='eau') e.flottent=!e.flottent;
    else e.solides=!e.solides;
  },
  dessine(e,r,P) {
    let s=socle(P,-116,-60,232,120);
    s+=boite(P,-72,-50,0,144,100,21);
    for(let j=0;j<r.n;j++) s+=caisse(P,-72+24*j,e.flottent?21:0,e.solides);
    // Le trait de niveau passe devant la cargaison immergée.
    let eau=trait(P,[-72,50,21],[72,50,21]);
    for(const y of [-37,33]) for(let x=-66;x<=45;x+=34) {
      const a=x+(Math.abs(y)%4)*3;
      eau+=plaque(P,[[a,y,21],[a+5,y-3,21],[a+10,y-1,21],[a+15,y-3,21],
        [a+10,y+1,21],[a+5,y-1,21]],3);
    }
    if(!e.flottent) for(let j=0;j<r.n;j++){
      const x=-72+24*j;
      eau+=L(k.ring(x+12,0,9,21,P)+k.ring(x+15,-4,2,23,P));
      eau+=plaque(P,[[x,15,20],[x+24,15,20],[x+24,15,22],[x,15,22]],3);
    }
    s+=couleur('bleu',eau);
    for(const x of [-109,72]){
      s+=boite(P,x,-50,0,37,100,25);
      for(let j=0;j<4;j++) s+=boite(P,x,-50+j*25,25,37,25,7);
      for(const y of [-36,36]){
        s+=cylindre(P,x+19,y,32,8,3)+cylindre(P,x+19,y,35,5,10)+cylindre(P,x+19,y,45,7,3);
        s+=L(k.sideArc(x+19,y,5,38,P)+k.sideArc(x+19,y,5,40,P));
      }
    }
    const a=passage(e,r)?90:e.flottent&&e.solides?-84+r.n*24:-90;
    return s+couleur('jaune',cylindre(P,a,0,32,10,4)+cylindre(P,a,0,36,5,10)+cylindre(P,a,0,46,8,8)+cylindre(P,a,0,54,6,2));
  },
  lecture(e,r) {
    return (e.flottent?'À flot':'Au fond')+(e.solides?', rigides. ':', fragiles. ')+(passage(e,r)?'**Traversée réussie** sans outil pour construire un pont !':!e.flottent||!e.solides?'Le pion reste à quai.':'Cases à combler : **'+(6-r.n)+'**.');
  }
};
