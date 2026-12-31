/* Émail et métal. Six silhouettes, quatre rivets et un motif propre à chaque rang.
   Les dégradés sont locaux pour pouvoir juxtaposer plusieurs exemplaires. */
window.INSIGNES=(()=>{
let numero=0;
const teintes=[
  ['#ffd9a8','#c88156','#653728','#623e32','#301e21'],
  ['#cdfdf1','#51c2a6','#106156','#146055','#0c3236'],
  ['#d4ecff','#669ee9','#244484','#244987','#13254e'],
  ['#f3d9ff','#ba83f3','#6c3897','#6240a2','#291952'],
  ['#fff0aa','#ffa543','#944623','#933725','#491f25'],
  ['#fffad1','#ffd363','#976527','#2149a6','#101941']
];
const faces=[
  'M60 18 93 30V65Q91 86 60 101Q29 86 27 65V30Z',
  'M60 17 95 36 90 76 60 103 30 76 25 36Z',
  'M60 14 82 26 97 25 94 69 83 87 60 104 37 87 26 69 23 25 38 26Z',
  'M60 11 80 25 98 27 95 65 84 85 60 106 36 85 25 65 22 27 40 25Z',
  'M60 10 75 22 96 24 99 53 89 80 60 105 31 80 21 53 24 24 45 22Z',
  'M60 8 77 21 99 23 95 63 85 85 60 107 35 85 25 63 21 23 43 21Z'
];
// La pousse, la plume, le livre, la boussole, la torche et la couronne.
const motifs=[
  '<path d="M60 75V55Q62 39 80 38Q81 55 60 56ZM60 65Q42 65 40 48Q57 48 60 65Z"/><path d="M48 75H72" fill="none" stroke-width="3"/>',
  '<path d="M47 68 48 53 64 37 81 33 78 49 69 51 75 53 60 67Z"/><path d="M39 78 71 46" stroke="#f8f2d9" fill="none" stroke-width="3"/>',
  '<path d="M60 46Q51 38 37 41V68Q49 65 60 73Q71 65 83 68V41Q69 38 60 46Z"/><path d="M60 47V72M42 49L54 52M42 56L54 59M66 52L78 49M66 59L78 56" fill="none"/>',
  '<circle cx="60" cy="55" r="20" stroke="#f5defe" fill="none" stroke-width="2.6"/><path d="M60 28V34M60 76V82M33 55H39M81 55H87" stroke="#f5defe" stroke-width="3"/><path d="M76 36 65 60 44 74 55 50Z"/><circle cx="60" cy="55" r="3" fill="currentColor"/>',
  '<path d="M50 56C32 45 60 39 56 24Q73 35 65 47Q73 45 74 39Q83 51 69 56L60 57Z"/><path d="M45 58H75L70 64H50ZM53 66H67L62 82H58Z"/>',
  '<path d="M36 42 49 52 60 33 71 52 84 42 77 65H43ZM44 69H76L73 74H47Z"/><path d="M60 47 65 55 60 61 55 55Z" fill="currentColor"/><circle cx="60" cy="29" r="2.3"/><circle cx="35" cy="39" r="2"/><circle cx="85" cy="39" r="2"/>'
];
const classes=[
  '<path d="M12 35C14 26 24 25 22 18L11 23 7 19 18 7 17 3 25 8C36 9 37 24 36 35ZM11 36H37L40 42H8Z"/><path d="M25 9Q32 17 30 30M19 13H21"/>',
  '<path d="M10 39 21 14H27L38 39M8 31Q24 40 40 31M24 4V8M7 43 10 39M41 43 38 39"/><circle cx="24" cy="12" r="5"/><path d="M24 25V31M21 28H27"/>',
  '<path d="M9 42H39M18 42V37C34 39 43 25 33 15M10 31H27M15 25 11 23 14 18 18 20M13 18 21 5 29 10 21 23ZM20 5 23 2 31 7 29 10"/><circle cx="30" cy="16" r="4"/>',
  '<path d="M8 40 13 19 26 13 35 22 29 35ZM25 12 30 7 41 18 36 23ZM9 39 20 28"/><circle cx="22" cy="26" r="3"/><path d="M10 6V14M6 10H14M36 31V39M32 35H40"/>',
  '<circle cx="24" cy="24" r="6"/><ellipse cx="24" cy="24" rx="21" ry="10" transform="rotate(-32 24 24)"/><ellipse cx="24" cy="24" rx="21" ry="10" transform="rotate(58 24 24)"/><circle cx="41" cy="13" r="3"/><circle cx="13" cy="7" r="2.5"/>'
];
const icone=i=>`<svg viewBox="0 0 48 48" class="symbole" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${classes[i]||''}</svg>`;
function blason(r,div=0){
  if(r<0)return '';
  const n='em'+(++numero),[clair,metal,ombre,haut,bas]=teintes[r],face=faces[r];
  const grad=(k,a,b,c)=>`<linearGradient id="${n+k}" x2=".45" y2="1"><stop stop-color="${a}"/><stop offset=".49" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const m='url(#'+n+'m)',f='url(#'+n+'f)';
  const aile=r<2?'':`<path fill="${m}" stroke="${ombre}" d="M34 42  ${r>=4?'3 21 7 43 12 48 10 55 17 61 17 68 34 80':'9 32 15 55 32 71'}Z"/><path d="M12 42 29 55M17 56 31 67" stroke="${ombre}" fill="none"/>`;
  const hautRelief=r<3?'':`<path d="M31 27 29 11 47 21 60 3 73 21 91 11 89 27" fill="${m}" stroke="${ombre}"/>`;
  return `<svg class="blason" viewBox="0 0 120 116" aria-hidden="true" stroke-linejoin="round">
    <defs>${grad('m',clair,metal,ombre)}${grad('f',haut,haut,bas)}</defs>
    ${aile}<g transform="translate(120) scale(-1 1)">${aile}</g>${hautRelief}
    <path d="${face}" transform="translate(0 3)" fill="${ombre}" stroke="${ombre}" stroke-width="2"/>
    <path d="${face}" fill="${m}" stroke="${ombre}" stroke-width="1.5"/>
    <path d="${face}" transform="translate(6 6) scale(.9)" fill="${f}" stroke="${clair}" stroke-width="1.6"/>
    <path d="${face}" transform="translate(10.8 10.8) scale(.82)" fill="none" stroke="${metal}" opacity=".72"/>
    <path d="M60 25 84 36 81 57 60 92Z" fill="#fff" opacity=".06"/>
    <g fill="${r>3?m:clair}" color="${bas}" stroke="${bas}" stroke-width="1.8" stroke-linecap="round">${motifs[r]}</g>
    ${r>=4?`<path d="M35 32 39 38 35 43 31 38ZM85 32 89 38 85 43 81 38Z" fill="${clair}"/>`:''}
    ${[0,1,2,3].map(i=>`<rect x="${41+10*i}" y="${84-Math.abs(1.5-i)*3}" width="7" height="7" rx="1" transform="rotate(45 ${44.5+10*i} ${87.5-Math.abs(1.5-i)*3})" stroke="${metal}" stroke-width="1.1" fill="${i<=div?clair:bas}"/>`).join('')}
  </svg>`;
}
return {blason,icone};
})();
