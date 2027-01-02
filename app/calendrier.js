/* Le calendrier d'activité : une case par jour, un bleu plus fort quand la journée rapporte plus de points.
   Il lit seulement l'historique calculé par solo.js. Il n'écrit rien. */
window.CALENDRIER=(()=>{
const PAS=12.4,CASE=10.2,GAUCHE=15,HAUT=15,COLS=27,L=GAUCHE+COLS*PAS,H=HAUT+7*PAS;
const SEUILS=[1,10,30,60];
const nb=n=>n.toLocaleString('fr-FR'), pl=(n,s)=>nb(n)+' '+s+(n>1?'s':'');
const midi=d=>new Date(d+'T12:00:00');
const rang=d=>(midi(d).getDay()+6)%7;
const force=xp=>SEUILS.filter(s=>xp>=s).length;
const actif=j=>!!j&&(j.xp>0||j.mots+j.lecons+j.cartes>0);
const clair=(d,o)=>midi(d).toLocaleDateString('fr-FR',o||{weekday:'long',day:'numeric',month:'long'});
const debutSemestre=(an,s)=>an+(s?'-07-01':'-01-01');
const limites=(h,an,s)=>{const a=debutSemestre(an,s),z=s?an+'-12-31':an+'-06-30';return {a,z,n:h.gap(a,z)+1,dec:rang(a)}};
// Case sous le doigt, ou null dans une marge.
function jourA(h,an,s,x,y){
  const {a,n,dec}=limites(h,an,s),i=Math.floor((x-GAUCHE)/PAS)*7+Math.floor((y-HAUT)/PAS)-dec;
  return x<GAUCHE||y<HAUT||y>=HAUT+7*PAS||i<0||i>=n?null:h.plus(a,i);
}
function semestre(h,an,s,choisi){
  const {a,n,dec}=limites(h,an,s);
  let r='',mois='',vus=0;
  for(let i=0;i<n;i++){
    const d=h.plus(a,i),c=i+dec,x=GAUCHE+Math.floor(c/7)*PAS,y=HAUT+c%7*PAS,j=h.jours.get(d);
    if(d.endsWith('-01'))mois+=`<text x="${(x+(c%7?PAS:0)).toFixed(1)}" y="9">${clair(d,{month:'short'}).replace('.','')}</text>`;
    const k=d>h.today||d<(h.debut||h.today)?'f':actif(j)?'n'+Math.max(1,force(j.xp)):'v';
    if(k[0]==='n')vus++;
    r+=`<rect class="${k}${d===h.today?' ajd':''}${d===choisi?' sel':''}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${CASE}" height="${CASE}" rx="2.4"/>`;
  }
  const jours=['L','','M','','V','',''].map((t,i)=>t?`<text x="0" y="${(HAUT+i*PAS+8.4).toFixed(1)}">${t}</text>`:'').join('');
  return `<svg data-semestre="${s}" viewBox="0 0 ${L.toFixed(1)} ${H.toFixed(1)}" role="img" aria-label="${s?'Juillet à décembre':'Janvier à juin'} ${an} : ${pl(vus,'jour')} d’activité.">${mois}${jours}${r}</svg>`;
}
function detail(h,d,noms,esc){
  const j=h.jours.get(d),nom=d===h.today?'Aujourd’hui':clair(d).replace(/^./,c=>c.toUpperCase());
  if(d>h.today)return `<b>${nom}</b><span>À venir</span>`;
  if(d<(h.debut||h.today))return `<b>${nom}</b><span>Avant ton premier jour</span>`;
  if(!actif(j))return `<b>${nom}</b><span>${d===h.today?'Rien pour l’instant':'Pas d’activité'}</span>`;
  const mots=j.noms.map(id=>noms.get(id)).filter(Boolean);
  const faits=[pl(j.xp,'point'),j.cartes&&pl(j.cartes,'carte'),j.lecons&&pl(j.lecons,'leçon'),j.mots&&(mots.length&&mots.length<3?'appris : '+mots.map(esc).join(', '):pl(j.mots,'mot'))].filter(Boolean);
  return `<b>${nom}</b><span>${faits.join(' · ')}</span>`;
}
function html(G,{mini,annee,choisi,noms,esc}){
  const h=G.historique,an0=+h.today.slice(0,4),an=Math.min(annee||an0,an0),premier=+(h.debut||h.today).slice(0,4);
  const s0=+h.today.slice(5,7)>6?1:0,d=choisi&&+choisi.slice(0,4)===an?choisi:an===an0?h.today:null;
  const faits=[...h.jours].filter(([k,j])=>k<=h.today&&+k.slice(0,4)===an&&actif(j));
  const de=h.debut&&h.debut>an+'-01-01'?h.debut:an+'-01-01',a=an===an0?h.today:an+'-12-31';
  const total=Math.max(1,h.gap(de,a)+1),points=faits.reduce((t,[,j])=>t+j.xp,0);
  const stat=(t,v,u='')=>`<div><dt>${t}</dt><dd>${v}<small>${u}</small></dd></div>`;
  return `<section class="calendrier ${mini?'court':''}">
    <div class="tete"><h2>${mini?'Tes jours':'Calendrier'}</h2>${mini?'<button class="lien" data-profil="graph">Toute l’année ›</button>':
    `<div class="annees"><button data-an="${an-1}" aria-label="Année précédente" ${an<=premier?'disabled':''}>‹</button><b>${an}</b><button data-an="${an+1}" aria-label="Année suivante" ${an>=an0?'disabled':''}>›</button></div>`}</div>
    <div class="semestres">${(mini?[s0]:[0,1]).map(s=>semestre(h,an,s,choisi)).join('')}</div>
    <div class="pied"><p class="jour-choisi" aria-live="polite">${d?detail(h,d,noms,esc):'<span>Touche une case pour voir la journée.</span>'}</p>
    <span class="echelle" aria-label="Du moins au plus de points">Moins${['v','n1','n2','n3','n4'].map(k=>`<i class="${k}"></i>`).join('')}Plus</span></div>
    ${mini?'':`<dl>${stat('Série en cours',nb(G.serie),G.serie>1?' jours':' jour')}${stat('Plus longue série',nb(G.record),G.record>1?' jours':' jour')}${stat('Jours actifs',Math.round(100*faits.length/total),' %')}${stat('Par jour actif',nb(faits.length?Math.round(points/faits.length):0),' pts')}</dl>
    <p class="mute">Une case prend sa couleur dès le premier point, puis à 10, 30 et 60 points. Un joker garde la série, mais la case reste vide.</p>`}
  </section>`;
}
// Un appui ou un doigt qui glisse lit la journée, sans redessiner la page.
function branche(boite,G,o,change){
  const h=G.historique,an=Math.min(o.annee||+h.today.slice(0,4),+h.today.slice(0,4)),lu=boite.querySelector('.jour-choisi');
  boite.querySelectorAll('[data-an]').forEach(b=>b.onclick=()=>change(+b.dataset.an));
  boite.querySelectorAll('svg[data-semestre]').forEach(svg=>{
    const s=+svg.dataset.semestre,lis=e=>{
      const r=svg.getBoundingClientRect(),d=jourA(h,an,s,(e.clientX-r.left)*L/r.width,(e.clientY-r.top)*H/r.height);
      if(!d||d===o.choisi)return;
      o.choisi=d;
      boite.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));
      svg.querySelectorAll('rect')[h.gap(limites(h,an,s).a,d)].classList.add('sel');
      lu.innerHTML=detail(h,d,o.noms,o.esc);
      o.retiens?.(d);
    };
    svg.onpointerdown=lis;
    svg.onpointermove=lis;
  });
}
return {html,branche,force,jourA,PAS,GAUCHE,HAUT,CASE,L,H};
})();
