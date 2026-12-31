/* Dans un coffre à combinaison, le compteur avance à chaque échec et déverrouille le couvercle au seuil garanti. */
machine = {
  titre:'Un coffre à cliquet',
  explication:'Coffre fictif sans gain aléatoire. Chaque essai avance le cliquet. À la dernière dent, le coffre s’ouvre. Un gain en avance remet aussi le compteur à zéro.',
  cadrage:{points:[[-110,-49,-15],[110,49,-15],[-110,49,0],[110,-49,0],[-97,-48,107],[96,-33,30]],azimut:63,elevation:32,hauteur:232},
  reglages:[{id:'n',nom:'Seuil de garantie',min:2,max:9,pas:1,valeur:6}],
  etat:{essais:1,gain:false,h:0},boutons:[{id:'ouvrir',nom:'Essayer'},{id:'chance',nom:'Gain précoce'}],
  appuie(id,e,r) {
    e.gain=id==='chance'||e.essais+1>=r.n;
    e.essais=e.gain?0:e.essais+1;
  },
  pas(dt,e,r) {
    e.essais=Math.min(e.essais,r.n-1);
    const cible=e.gain?1:0;
    e.h+=(cible-e.h)*(1-Math.exp(-dt/.1));
    if(Math.abs(e.h-cible)<.005) {e.h=cible;return false;}
    return true;
  },
  dessine(e,r,P) {
    let s=socle(P,-110,-49,220,98);
    const h=e.h, cx=58, a=Math.min(e.essais,r.n-1)/r.n;
    s+=boite(P,-97,-31,0,106,65,6,4)+boite(P,-95,-29,6,102,61,32);
    for(const x of [-86,-12]) s+=boite(P,x,32,6,10,2,32);
    for(const z of [16,27]) s+=trait(P,[-76,32,z],[-12,32,z],'mid');
    s+=k.dotsSvg(k.pointsAt([-81,-7].flatMap(x=>[10,33].map(z=>[x,34,z])),P),{size:1,tone:'hi'});
    s+=boite(P,-97,-31,38,106,65,4)+boite(P,-91,-26,42,94,55,1);
    s+=L(k.planOutline({x:-88,y:-23,w:88,d:49,r:3},43,P));
    // Le capot pivote autour de la charnière arrière.
    const point=(x,d,z)=>[x,-30+d*Math.cos(h*1.35)-z*Math.sin(h*1.35),43+d*Math.sin(h*1.35)+z*Math.cos(h*1.35)];
    for(const x of [-94,-21]) s+=boite(P,x,-33,38,18,6,5);
    const profil=t=>[32+32*Math.sin(t),16*Math.cos(t)];
    const arc=Array.from({length:13},(_,i)=>profil(i*Math.PI/12-Math.PI/2));
    s+=plaque(P,arc.map(q=>point(8,...q)),2);
    if(h>.35) s+=plaque(P,[point(-96,0,0),point(8,0,0),point(8,64,0),point(-96,64,0)],2);
    for(let i=0;i<12;i++){
      const p=arc[i],q=arc[i+1];
      if(q[1]-p[1] > (q[0]-p[0])*Math.tan(.5-1.35*h)) continue;
      s+=plaque(P,[point(-96,...p),point(8,...p),point(8,...q),point(-96,...q)],i<8?3:2);
      for(const x of [-86,-12]) s+=plaque(P,[point(x,...p),point(x+10,...p),point(x+10,...q),point(x,...q)],1);
    }
    if(h>.4) for(const x of [-72,-46,-20]) for(let i=0;i<3;i++)
      s+=couleur('jaune',cylindre(P,x,10,43+3*i,11,3));
    s+=boite(P,-54,34,25,20,3,17);
    s+=L(k.sideRing([-44,37,35],3,'y',P),'hi')+trait(P,[-44,37,32],[-44,37,27]);
    s+=cylindre(P,cx,3,0,36,13)+L(k.knurl(cx,3,36,0,13,72,P));
    s+=cylindre(P,cx,3,13,33,3);
    const ticks=k.radialTicks(cx,3,30,r.n,1,16,[4,7],P,Math.PI*1.2,Math.PI*1.6);
    s+=L(k.ring(cx,3,30,16,P)+ticks.major,'hi');
    const t=Math.PI*(1.2+1.6*a);
    s+=couleur('bleu',S(k.extrude([[cx-3*Math.cos(t),3-3*Math.sin(t)],[cx+3*Math.cos(t),3+3*Math.sin(t)],[cx+25*Math.sin(t),3-25*Math.cos(t)]],16,2,P)));
    s+=texte(P,cx,22,16,Math.min(e.essais,r.n-1)+'/'+r.n,8);
    return s+cylindre(P,cx,3,18,5,3);
  },
  lecture(e,r) {
    const n=Math.min(r.n-1,e.essais);
    return (e.gain?'**Lot obtenu**. Compteur remis à zéro. ':'Essais sans gain : **'+n+'**. ')+'Encore **'+(r.n-n)+'** au maximum.';
  }
}
