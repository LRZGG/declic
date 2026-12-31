/* Au stand de tir, le gardien déplace ses gants selon le côté visé par les tireurs et son meilleur choix change avec leurs habitudes. */
const arrets=(e,r)=>e.gauche?r.n:8-r.n;
machine = {
  titre:'Le gardien lit le jeu',
  explication:'Huit tirs fictifs visent deux coins. Le gardien couvre tout un côté. Change les habitudes des tireurs, puis change ta parade.',
  cadrage:{points:[[-116,-52,-15],[116,52,-15],[-116,52,0],[116,-52,0],[-100,-41,71],[100,-41,71]],azimut:74,elevation:25,hauteur:212},
  reglages:[{id:'n',nom:'Tirs vers la gauche',min:0,max:8,pas:1,valeur:6}],
  etat:{gauche:true,x:-53},boutons:[{id:'changer',nom:'Changer de côté'}],
  appuie(id,e) {e.gauche=!e.gauche;},
  pas(dt,e) {
    const x=e.gauche?-53:53;
    e.x+=(x-e.x)*(1-Math.exp(-dt/.09));
    if(Math.abs(x-e.x)<.1) {e.x=x;return false;}
    return true;
  },
  dessine(e,r,P) {
    let s=socle(P,-116,-53,232,106), filet='';
    for(let i=-96;i<=96;i+=8) filet+=k.segment([i,-42,0],[i,-42,63],P);
    for(let j=0;j<=63;j+=7) filet+=k.segment([-96,-42,j],[96,-42,j],P);
    s+=L(filet,'lo');
    for(const x of [-96,96]){
      s+=boite(P,x-3,-45,0,6,36,3);
      s+=cylindre(P,x,-42,3,2,60)+cylindre(P,x,-12,3,5,4)+cylindre(P,x,-12,7,3,56);
      s+=boite(P,x-3,-45,63,6,30,4);
      for(let j=7;j<63;j+=7) s+=trait(P,[x,-42,j],[x,-12,j],'lo');
    }
    s+=boite(P,-99,-45,63,198,5,4)+boite(P,-99,-15,63,198,6,6);
    s+=boite(P,-88,-6,0,176,6,4)+boite(P,e.x-28,-8,4,56,10,5);
    // Deux gants de gardien sur le chariot.
    for(const signe of [-1,1]){
      const x=e.x+signe*14;
      s+=cylindre(P,x,-3,9,5,9)+L(k.knurl(x,-3,5,9,18,24,P));
      s+=couleur('bleu',boite(P,x-10,-9,18,20,13,16,5));
      for(let i=0;i<4;i++) s+=couleur('bleu',cylindre(P,x-7.5+i*5,-3,34,2.4,11-Math.abs(1-i)*1.5));
      s+=couleur('bleu',cylindre(P,x-signe*11,2,23,3,10));
      s+=boite(P,x-8,-10,16,16,15,4);
    }
    s+=L(k.planOutline({x:-105,y:11,w:210,d:32,r:3},0,P));
    for(let i=0;i<8;i++){
      const gauche=i<r.n, x=gauche?-94+i*12:94-(7-i)*12, y=i%2?34:20;
      const [u,v]=k.iso([x,y,8],P), rad=k.screenRise(8,P)/Math.cos(P.elevation*Math.PI/180);
      const pentagone=k.pathOf(Array.from({length:5},(_,i)=>[u+rad*.42*Math.sin(i*1.257),v-rad*.42*Math.cos(i*1.257)]),true);
      s+='<circle class="ent" cx="'+u+'" cy="'+v+'" r="'+rad+'"/><path class="clo" d="'+pentagone+'"/>';
    }
    return s;
  },
  lecture(e,r) {
    const n=arrets(e,r);
    return 'Gants à '+(e.gauche?'gauche':'droite')+' : **'+n+'/8** arrêts. '+(n===4?'Les côtés se valent.':n<4?'Change de côté !':'Tu as anticipé leur habitude.');
  }
}
