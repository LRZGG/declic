/* Sur une piste à deux voies, la voiture corrigée revient au freinage réel puis rejoue les images en retard à côté de la prévision. */
// Pendant la reprise, les deux derniers tiers de seconde montrent le recalcul au ralenti.
function course(e,r) {
  const arrivee=.6+r.n*.12, age=e.t-arrivee;
  const prevu=-25+12*Math.min(r.n,(e.t-.6)/.12);
  const reprise=Math.min(r.n,Math.max(0,age-.24)*12);
  // Freinage uniforme en quatre images, puis arrêt.
  const trajet=t=>12*Math.min(t,4)*(1-Math.min(t,4)/8);
  const retour=Math.min(1,Math.max(0,age/.24));
  const reel=!e.frein||age<0?prevu:-25+12*r.n*(1-retour*retour*(3-2*retour))+trajet(reprise);
  return {prevu,reel,age,reprise};
}
machine = {
  titre:'Remonter la course',
  explication:'Course fictive au ralenti. Au trait jaune, le pilote peut freiner. La voiture grise montre la prévision. À réception de la commande, la bleue revient au trait et rejoue le freinage.',
  cadrage:{points:[[-116,-56,-15],[116,56,-15],[-116,56,0],[116,-56,0],[-100,-41,26],[104,-40,26]],azimut:71,elevation:40,hauteur:196},
  reglages:[{id:'n',nom:'Retard en images',min:0,max:8,pas:1,valeur:5}],
  boutons:[{id:'rejouer',nom:'Rejouer'},{id:'mode',nom:'Freiner ou continuer'}],
  etat:{t:3,frein:true},
  appuie(id,e) {if(id==='mode') e.frein=!e.frein; e.t=0;},
  pas(dt,e,r) {
    e.t=Math.min(3,e.t+dt);
    const {age,reprise}=course(e,r);
    if(age<0 || (e.frein&&reprise<r.n)) return true;
    e.t=3; return false;
  },
  dessine(e,r,P) {
    const {prevu,reel}=course(e,r);
    let s=socle(P,-116,-56,232,112);
    for(const y of [-44,40]){
      s+=boite(P,-103,y,0,206,4,3);
      let joints='';
      for(let x=-93;x<=93;x+=12) joints+=k.lineOnTop([x,y],[x,y+4],3,P);
      s+=L(joints);
    }
    s+=couleur('jaune',boite(P,-27,-40,0,4,80,.5));
    s+=reglette(P,-85,95,-4,12);
    for(const y of [-22,22]){
      const x=y<0?prevu:reel;
      const roue=(u,v)=>{
        const c=[u,v,7];
        return '<path class="ent" d="'+k.sideRing(c,7,'y',P,28)+'"/>'+L(k.sideRing(c,4.6,'y',P)+k.sideRing(c,2,'y',P),'hi');
      };
      for(const d of [-17,17]) s+=roue(x+d,y-11);
      s+=boite(P,x-30,y-11,4,60,22,6,3);
      s+=couleur(y>0?'bleu':'',boite(P,x-28,y-11,10,57,22,5,4)+boite(P,x-16,y-10,15,28,20,10,4));
      s+=plaque(P,[[x-12,y+10,17],[x+10,y+10,17],[x+7,y+10,23],[x-11,y+10,23]],0);
      s+=plaque(P,[[x+12,y-8,25],[x+12,y+8,25],[x+19,y+8,15],[x+19,y-8,15]],1);
      s+=trait(P,[x-3,y+10,17],[x-3,y+10,23]);
      for(const d of [-17,17]) s+=roue(x+d,y+11);
      for(const v of [-7,7]) s+=L(k.sideRing([x+30,y+v,8],2,'x',P),'hi');
      s+=boite(P,x-31,y-10,5,2,20,3);
    }
    return s;
  },
  lecture(e,r) {
    const {age,reprise,prevu,reel}=course(e,r);
    if(age<0) return 'Commande en route. Le jeu suppose que le pilote continue.';
    if(!e.frein||!r.n) return !r.n?'Aucun retard. Rien à refaire.':'Prévision juste. Aucun retour en arrière.';
    if(age<.24) return 'Erreur de prévision. **Retour au trait.**';
    if(reprise<r.n) return 'Images rejouées : **'+Math.floor(reprise)+'/'+r.n+'**.';
    return '**'+r.n+' images** recalculées. Écart corrigé : **'+nombre(prevu-reel)+'** unités.';
  }
}
