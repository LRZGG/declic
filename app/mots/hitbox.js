/* Sur un banc de coupe, le tranchant actif coulisse le long de la lame et peut atteindre la cible avant la pointe dessinée. */
machine = {
  titre:'La pointe qui ment',
  explication:'Banc fictif. La lame en acier ne bouge pas. Sa zone active bleue se mesure sur la piste voisine. Essaie de toucher la cible avant que la pointe ne l’atteigne.',
  cadrage:{ points:[[-116,-50,-15],[116,50,-15],[-116,50,0],[116,-50,0],[-100,-37,32],[96,-32,45]], azimut:73,elevation:41,hauteur:200 },
  reglages:[{id:'n',nom:'Portée active',min:40,max:170,pas:5,valeur:100},
    {id:'x',nom:'Position de la cible',min:0,max:90,pas:5,valeur:35}],
  dessine(e,r,P) {
    const bout=r.n-80, touche=bout>=r.x;
    let s=socle(P,-116,-50,232,100);
    // Lame posée sur deux étriers, le fil parallèle à la règle.
    for(const x of [-92,12]) s+=boite(P,x-5,-34,0,10,26,10)+boite(P,x-4,-30,10,8,18,4);
    s+=boite(P,-108,-27,14,30,12,10,5);
    for(let i=0;i<6;i++) s+=trait(P,[-106+4*i,-26,24],[-102+4*i,-16,24]);
    s+=cylindre(P,-106,-21,14,7,11)+L(k.knurl(-106,-21,7,14,25,24,P))+L(k.ring(-106,-21,4,25,P));
    const a=[-79,-33,14], b=[-79,-9,14], c=[51,-21,14], d=[24,-21,23], f=[-79,-21,23];
    s+=plaque(P,[a,[22,-33,14],c,d,f],3)+plaque(P,[b,[22,-9,14],c,d,f],1);
    s+=L(k.segment(f,d,P),'hi')+L(k.segment(d,c,P),'hi');
    s+=boite(P,-83,-40,12,6,38,14)+cylindre(P,-80,-21,26,4,1);
    for(const y of [-40,-2]) s+=cylindre(P,-80,y,13,4,11);
    s+=reglette(P,-80,96,32,4)+boite(P,-83,9,0,181,14,3);
    s+=couleur('bleu',boite(P,-80,10,3,r.n,12,6));
    s+=S(k.extrude([[bout-4,22],[bout+4,22],[bout,32]],3,4,P));
    // Le centre du disque est à l’abscisse testée, sur la piste de mesure.
    s+=boite(P,r.x-7,4,0,14,5,9)+boite(P,r.x-7,23,0,14,4,9)+boite(P,r.x-7,4,9,14,23,5)+cylindre(P,r.x,16,14,4,6);
    s+=couleur(touche?'rouge':'',cylindre(P,r.x,16,20,16,4));
    s+=L([3,8,13].map(d=>k.ring(r.x,16,d,24,P)).join(''),'hi');
    return s+cylindre(P,r.x,16,24,2,2);
  },
  lecture(e,r) {
    const d=r.x+80-r.n;
    if(d<=0) return '**Touché**. '+(r.x>51?'Même au-delà de la pointe !':'La zone atteint le centre du disque.');
    return '**Raté** de '+d+' unités.'+(r.x<=51?' Pourtant la lame va assez loin.':'');
  }
}
