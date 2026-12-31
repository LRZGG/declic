/* Dans une clairière, deux pions quittent leur lièvre pour rejoindre un cerf qui ne rapporte que si les deux s’y rendent. */
// Figurines découpées dans une planche verticale, sur un pied rond.
function figurine(P,x,cerf) {
  const z=5,y=-14;
  let s=cylindre(P,x,y,0,cerf?31:21,z)+L(k.ring(x,y,cerf?28:18,z,P));
  const profil=cerf?[
    [-22,0],[-20,18],[-23,31],[-30,38],[-20,36],[-11,38],[6,37],[13,50],
    [8,57],[17,55],[23,56],[34,49],[33,45],[23,45],[20,27],[14,20],[17,0],
    [12,0],[8,19],[-11,19],[-17,0]
  ]:[
    [-15,0],[-17,4],[-22,6],[-20,11],[-16,10],[-13,17],[-7,21],[0,20],
    [3,25],[-3,38],[-1,42],[4,39],[8,28],[11,42],[15,45],[16,39],
    [13,26],[19,20],[18,16],[11,14],[9,4],[14,2],[13,0]
  ];
  const pt=(i,d)=>[x+profil[i][0],y+d,z+profil[i][1]];
  for(let i=0;i<profil.length;i++){
    const j=(i+1)%profil.length;
    const dx=profil[j][0]-profil[i][0], dz=profil[j][1]-profil[i][1];
    if(dx+.5*dz>0) s+=plaque(P,[pt(i,-4),pt(j,-4),pt(j,4),pt(i,4)],dz<0?1:3);
  }
  s+=plaque(P,profil.map((_,i)=>pt(i,4)),2);
  if(cerf){
    for(const d of [-1,1]){
      const bois=[[0,54],[d*3,63],[d*11,66],[d*13,74],[d*10,74],[d*9,69],
        [d*5,68],[d*6,78],[d*3,77],[0,65],[-d*2,55]];
      s+=plaque(P,bois.map(([a,b])=>[x+19+a,y,z+b]),1);
    }
  }
  return s;
}
machine={
  titre:'Qui reste au poste ?',
  explication:'Chasse fictive. Chaque lièvre rapporte 2 points à celui qui le choisit. Le cerf rapporte davantage à chacun, mais seulement à deux. Déplace un pion à la fois.',
  cadrage:{points:[[-116,-52,-15],[116,60,-15],[-116,60,0],[116,-52,0],[-94,-35,58],[39,-16,87]],azimut:75,elevation:31,hauteur:225},
  reglages:[{id:'v',nom:'Points par personne pour le cerf',min:3,max:8,pas:1,valeur:5}],
  boutons:[{id:'a',nom:'Déplacer le bleu'},{id:'b',nom:'Déplacer le jaune'}],
  etat:{a:true,b:false},
  appuie(id,e){e[id]=!e[id];},
  dessine(e,r,P){
    let s=socle(P,-116,-52,232,112);
    for(const x of [-47,37]){
      s+=cylindre(P,x,-38,0,3,14);
      for(let j=0;j<3;j++){
        const w=15-3*j,h=10+12*j;
        s+=plaque(P,[[x-w,-38,h],[x,-38,h+24],[x,-31,h]],1);
        s+=plaque(P,[[x,-31,h],[x,-38,h+24],[x+w,-38,h]],3);
      }
    }
    for(const x of [-71,0,71]) s+=figurine(P,x,!x);
    for(const d of [-1,1]){
      const x=d*((d<0?e.a:e.b)?16:71);
      s+=boite(P,d<0?-86:4,22,0,82,28,2,8);
      for(const u of [16,71]) s+=L(k.ring(d*u,36,11,2,P));
      s+=couleur(d<0?'bleu':'jaune',cylindre(P,x,36,2,10,5)+cylindre(P,x,36,7,5,11)+cylindre(P,x,36,18,8,6));
    }
    return s;
  },
  lecture(e,r){
    const gain=c=>c?(e.a&&e.b?r.v:0):2;
    return 'Bleu **'+gain(e.a)+'**, jaune **'+gain(e.b)+'**. '+(e.a&&e.b?'Ensemble, vous gagnez plus.':e.a||e.b?'Un seul au poste, le cerf s’échappe.':'Deux lièvres. Changer seul ferait perdre des points.');
  }
};
