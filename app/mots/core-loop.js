/* Sur un circuit de train miniature, la locomotive dépense son charbon pour rejoindre la mine qui recharge le prochain tour. */
// Les deux rails sont des ellipses concentriques. Le train suit la tangente.
const voie = (a,d=0) => [(81+d)*Math.cos(a),(49+d)*Math.sin(a)];
machine = {
  titre: 'Le charbon du prochain tour',
  explication: 'Circuit fictif. La locomotive brûle son charbon en un tour. La mine recharge le foyer au passage, sauf si tu fermes la trappe.',
  cadrage: { points:[[-112,-72,-15],[112,72,-15],[-112,72,0],[112,-72,0],[-60,-64,51],[75,-50,36]], azimut:65, elevation:46, hauteur:257 },
  reglages:[{id:'charge',nom:'Charbon fourni par la mine',min:0,max:4,pas:1,valeur:4}],
  boutons:[{id:'go',nom:'Faire un tour'},{id:'reset',nom:'Recharger'}], etat:{t:0,stock:4,tours:0,marche:false},
  appuie(id,e) {
    if(id==='reset') Object.assign(e,{t:0,stock:4,tours:0,marche:false});
    else if(e.stock) e.marche=true;
  },
  pas(dt,e,r) {
    if(!e.marche) return false;
    e.t=Math.min(e.stock/4,e.t+dt/3);
    if(e.t===1) { e.tours++; e.stock=r.charge; e.t=0; e.marche=false; }
    else if(e.t===e.stock/4) e.marche=false;
    return e.marche;
  },
  dessine(e,r,P) {
    let s=socle(P,-112,-72,224,144), lits='', rails='';
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18;
      lits+=k.onTop([voie(a,-11),voie(a,11)],0,P);
    }
    for(const d of [-7,7]) for(const j of [0,1.3])
      rails+=k.onTop(Array.from({length:80},(_,i)=>voie(i*Math.PI/40,d+j)),0,P,true);
    s+=L(lits,'lo')+L(rails,'hi');
    const a=2*Math.PI*e.t+Math.PI/2, [x,y]=voie(a);
    const b=Math.atan2(49*Math.cos(a),-81*Math.sin(a));
    const point=(u,v)=>[x+u*Math.cos(b)-v*Math.sin(b),y+u*Math.sin(b)+v*Math.cos(b)];
    const caisse=(u,v,w,d,z,h)=>S(k.extrude([[u,v],[u+w,v],[u+w,v+d],[u,v+d]].map(p=>point(...p)),z,h,P,{bevel:.6}));
    const roues=v=>[-13,0,13].map(u=>{
      const j=k.pathOf(Array.from({length:28},(_,i)=>{const t=i*Math.PI/14;return k.iso([...point(u+6*Math.cos(t),v),6+6*Math.sin(t)],P)}),true);
      return '<path class="ent" d="'+j+'"/>'+k.dotsSvg([k.iso([...point(u,v),6],P)],{size:2,tone:'hi'});
    }).join('');
    const face=Math.sin(P.azimuth*Math.PI/180-b)>0?1:-1;
    let train=roues(-8*face)+caisse(-20,-8,40,16,7,5)+roues(8*face);
    train+=caisse(-19,-8,15,16,12,17)+caisse(-21,-10,19,20,29,3);
    for(const v of [-1,1]) if(v===face)
      train+=plaque(P,[[-16,16],[-8,16],[-8,26],[-16,26]].map(([u,z])=>[...point(u,v*8),z]),0);
    train+=caisse(-4,-7,22,14,12,10)+cylindre(P,...point(12,0),22,3,9)+cylindre(P,...point(12,0),31,5,3);
    for(const u of [0,6]) train+=caisse(u,-8,2,16,12,11);
    train+=cylindre(P,...point(2,0),22,3,5);
    const reste=Math.max(0,Math.ceil(e.stock-4*e.t));
    for(let i=0;i<reste;i++) train+=couleur('jaune',cylindre(P,...point(-15+7*(i%2),i<2?-4:4),32,3,4));
    // Trémie entre les voies, sans masquer le train à quai.
    let mine=boite(P,-23,-17,0,46,34,4);
    for(const u of [-18,18]) mine+=boite(P,u-2,-14,4,4,28,20);
    mine+=boite(P,-12,-12,4,24,24,2);
    for(const u of [-12,12]) mine+=trait(P,[u,12,6],[u,16,24]);
    mine+=plaque(P,[[-21,16,24],[21,16,24],[7,16,10],[-7,16,10]],2);
    mine+=boite(P,-7,14,8,14,5,3);
    mine+=boite(P,-23,-16,24,46,32,11)+boite(P,-25,-18,35,50,36,3);
    mine+=L(k.planOutline({x:-22,y:-15,w:44,d:30,r:2},38,P));
    for(let i=0;i<r.charge;i++) mine+=couleur('jaune',cylindre(P,-14+9*i,0,38,4,6));
    if(y<0) return s+train+mine;
    return s+mine+train;
  },
  lecture(e,r) {
    const reste=Math.ceil(e.stock-4*e.t);
    return 'Tours : **'+e.tours+'**. '+(reste?'Charbon : **'+reste+'/4**.':'À sec ! Recharge pour repartir.');
  }
}
