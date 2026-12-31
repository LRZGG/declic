/* Sur un chemin de fer minier, le wagon transporte les lingots par charges successives et augmenter sa capacité économise parfois un trajet. */
const voyages = r => Math.ceil(24/r.n);
function chargement(e,r) {
  const t=e.n===r.n?Math.min(e.t,voyages(r)):0, tour=Math.floor(t), f=t-tour;
  const depart=Math.min(24,tour*r.n), livre=Math.min(24,depart+(f>=.55?r.n:0));
  const charge=f<.55?Math.min(r.n,24-depart):0;
  const u=t===voyages(r)?1:Math.max(0,Math.min(1,f<.55?f/.55:(1-f)/.45));
  return {livre,charge,x:-69+138*u*u*(3-2*u)};
}
machine = {
  titre:'La navette de la mine',
  explication:'Mine fictive. Le wagon vide revient chercher le chargement suivant. Change sa capacité et cherche deux réglages qui demandent autant de voyages.',
  cadrage:{points:[[-116,-59,-15],[116,59,-15],[-116,59,0],[116,-59,0],[-100,-45,52],[100,-45,52]],azimut:64,elevation:35,hauteur:209},
  reglages:[{id:'n',nom:'Lingots par wagon',min:2,max:12,pas:1,valeur:5}],
  boutons:[{id:'roule',nom:'Livrer les 24 lingots'},{id:'reset',nom:'Au départ'}],
  etat:{t:0,roule:false},
  appuie(id,e) {e.t=0;e.roule=id==='roule';},
  pas(dt,e,r) {
    if(e.n!==r.n) {e.t=0;e.n=r.n;}
    if(!e.roule)return false;
    e.t=Math.min(voyages(r),e.t+dt/1.5);
    e.roule=e.t<voyages(r);
    return e.roule;
  },
  dessine(e,r,P) {
    const {x,livre,charge}=chargement(e,r);
    let s=socle(P,-116,-59,232,118);
    // Une pile se remplit à quai à chaque déchargement.
    const or=(x,y,z)=>{
      const face=(points,c)=>plaque(P,points.map(([a,b,h])=>[x+a,y+b,z+h]),c);
      return couleur('jaune',face([[-7,4,0],[7,4,0],[6,3,5],[-6,3,5]],1)
        +face([[7,-4,0],[7,4,0],[6,3,5],[6,-3,5]],0)
        +face([[-6,-3,5],[6,-3,5],[6,3,5],[-6,3,5]],3));
    };
    for(const a of [-69,69]){
      s+=boite(P,a-35,-48,0,70,30,12,3);
      s+=L(k.planOutline({x:a-32,y:-46,w:64,d:26,r:1},12,P));
      const n=a<0?24-livre-charge:livre;
      for(let i=0;i<n;i++) s+=or(a-22.5+(i%4)*15,-38+10*(Math.floor(i/4)%2),12+5*Math.floor(i/8));
    }
    for(let i=-96;i<=96;i+=24) s+=boite(P,i-4,-6,0,8,48,2);
    for(const y of [2,30]) s+=boite(P,-104,y,2,208,4,3,1);
    for(const a of [-104,99]) s+=boite(P,a,-3,5,5,42,9);
    s+=boite(P,x-26,3,13,52,30,7)+boite(P,x-24,5,20,48,26,4);
    for(const d of [-17,17]){
      const c=[x+d,33,13];
      s+='<path class="ent" d="'+k.sideRing(c,8,'y',P,28)+'"/>'+L(k.sideRing(c,6,'y',P)+k.sideRing(c,2,'y',P),'hi');
    }
    for(let i=0;i<charge;i++) s+=or(x-15+i%3*15,12+11*(Math.floor(i/3)%2),24+Math.floor(i/6)*5);
    for(const d of [-26,23]) s+=boite(P,x+d,3,20,3,30,12);
    return s;
  },
  lecture(e,r) {
    const {livre,charge}=chargement(e,r);
    return '**'+livre+'/24** livrés. À bord : **'+charge+'**. Il faut **'+voyages(r)+' voyages** en tout.';
  }
}
