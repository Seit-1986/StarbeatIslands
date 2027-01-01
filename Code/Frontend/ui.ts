import {cast} from './girls'
export const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const icons={
 music:'<path d="M8 16V6l12-3v11M8 10l12-3"/><ellipse cx="5" cy="17" rx="3" ry="2.6" fill="currentColor"/><ellipse cx="17" cy="14" rx="3" ry="2.6" fill="currentColor"/>',
 loop:'<path d="M5 10V9q0-4 4-4h10m-3-3 3 3-3 3M19 14v1q0 4-4 4H5m3-3-3 3 3 3"/>',
 bolt:'<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',
 moon:'<path d="M19.8 15.1A9 9 0 0 1 8.9 4.2a9 9 0 1 0 10.9 10.9Z" fill="currentColor"/>',
 heart:'<path d="M12 21 3 12C-2 4 7 0 12 6 17 0 26 4 21 12Z" fill="currentColor"/>',

 sound:'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/>',
 mute:'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 2.4m0 3.1v.1"/>',
 full:'<path d="M8 4H4v4m12-4h4v4m0 8v4h-4m-8 0H4v-4"/>',
 check:'<path d="m4 12 5 5 11-11" stroke-width="4"/>',
 play:'<path fill="currentColor" d="M6 4q0-2 2-1l13 8q1 1 0 2L8 21Q6 22 6 20z"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 fly:'<path d="M4 20 20 4M7 17C3 9 9 5 21 3c-1 12-6 18-14 14m6-6h5"/>',
 up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
 down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
 build:'<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',
 del:'<path d="m3 21 13-13M7 3q10 1 14 14L7 3ZM9 15l-2-2"/>',
 mission:'<path d="M6 21V4q4-3 7 0t7 0v10q-4 3-7 0t-7 0"/>',
 plane:'<path d="m2 14 8-5V4q2-4 4 0v5l8 5v2l-8-2v4l2 2v1l-4-1-4 1v-1l2-2v-4l-8 2z" fill="currentColor"/>',
 sword:'<path d="m7 13 10-10 4 0 0 4-10 10M5 11l8 8m-4-4-6 6"/>',
 bag:'<path d="M4 20V10a8 7 0 0 1 16 0v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm5-17q3-4 6 0M8 21v-7h8v7M10 9h4"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 cam:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="currentColor"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 person:'<circle cx="12" cy="7" r="4"/><path d="M4 21q0-7 8-7t8 7z"/>',
 pin:'<path d="M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13Z"/><circle cx="12" cy="9" r="2"/>'
};
export const icon=(id)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[id]+'</svg>';
export function logo(){
 const chars={
 S:'M7 0V2.3H2.5V3.7H6L7 4.7V9L6 10H0V7.7H4.5V6.1H1L0 5.1V1L1 0Z',
 T:'M0 0H7V2.4H4.85V10H2.15V2.4H0Z',
 A:'M1.5 0H5.5L7.2 10H4.5L4.25 8H2.75L2.5 10H-.2ZM3.55 2.3L2.96 5.9H4.05Z',
 R:'M0 0H5.9L7 1.1V5.2L5.65 6.35L7.33 10H4.46L3.19 6.7H2.6V10H0ZM2.6 2.3V4.5H4.37V2.3Z',
 B:'M0 0H5.9L7 1.1V4.18L6.18 4.96L7 5.75V8.9L5.9 10H0ZM2.58 2.12V3.96H4.42V2.12ZM2.58 6.04V7.87H4.42V6.04Z',
 E:'M0 0H7V2.3H2.6V3.85H6.28V6.11H2.6V7.68H7V10H0Z',
 I:'M0 0H3V10H0Z',L:'M0 0H2.68V7.6H6.91V10H0Z',
 N:'M0 0H2.46L4.61 4.86V0H7V10H4.54L2.42 5.17V10H0Z',
 D:'M0 0H5.4L7 1.6V8.4L5.4 10H0ZM2.6 2.3V7.7H4.4V2.3Z'
 };
 function word(str,id){
 let x=0,out='';
 for(let ch of str){out+='<path d="'+chars[ch]+'" transform="translate('+x+' 0)"/>';x+=ch==='I'?3.88:7.84}
 let base='<g id="'+id+'" stroke-linejoin="round" fill-rule="evenodd">'+out+'</g>';
 let layers='';
 for(let [y,stroke,fill,sw] of [[2.03,'#361262','#3e105c',1.8],[.9,'#461579','#421574',1.8],[0,'#381365','#3d135c',1.61],[1.56,'#401373',id==='A'?'#9465f6':'#cb288f',.78],[.91,'#542191',id==='A'?'#b4a1ff':'#ff78cc',.43],[.06,'#502289','#ffffff',.65],[0,'#ffffff','url(#'+id+'fill)',.15]]){
 layers+='<use href="#'+id+'" y="'+y+'" stroke="'+stroke+'" stroke-width="'+sw+'" fill="'+fill+'"/>'}
 return '<defs>'+base+'</defs>'+layers
 }
 const glint=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 -28 Q3 -4 22 0 Q3 4 0 28 Q-3 4 -22 0 Q-3 -4 0 -28" fill="white"/></g>';
 return `<svg class="logo" role="img" aria-label="Starbeat Islands" viewBox="0 0 760 366" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="Afill" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".54" stop-color="#fff"/><stop offset=".56" stop-color="#f8f6ff"/><stop offset="1" stop-color="#ded0ff"/></linearGradient>
 <linearGradient id="Bfill" x2="0" y2="1"><stop stop-color="#ffdcfa"/><stop offset=".24" stop-color="#ffa4e0"/><stop offset=".58" stop-color="#ff7bd5"/><stop offset=".59" stop-color="#ff67c2"/><stop offset="1" stop-color="#ff379a"/></linearGradient>
 <linearGradient id="spark" x2="0" y2="1"><stop stop-color="#fff995"/><stop offset=".78" stop-color="#ffc62b"/><stop offset="1" stop-color="#ff8815"/></linearGradient>
 <path id="star" d="M0-42L12-15 42-11 20 10 25 39 0 25-26 39-21 10-42-11-12-15Z" stroke-linejoin="round"/>
 </defs>
 <g transform="rotate(-5 380 155) skewX(-8)">
 <g transform="translate(63 75) scale(10.85 10.83)">${word("STARBEAT","A")}</g>
 <g transform="translate(131 194) scale(11.62 11.46)">${word('ISLANDS','B')}</g>
 <g transform="translate(90 231) rotate(-17)"><use href="#star" stroke="#351567" stroke-width="15" y="6"/><use href="#star" stroke="#53228b" stroke-width="9" fill="url(#spark)"/><use href="#star" stroke="#fff4b1" stroke-width="3" fill="url(#spark)"/></g>
 <g transform="translate(733 204) rotate(19) scale(.93)"><use href="#star" stroke="#351567" stroke-width="15" y="6"/><use href="#star" stroke="#53228b" stroke-width="9" fill="url(#spark)"/><use href="#star" stroke="#fff4b1" stroke-width="3" fill="url(#spark)"/></g>
 ${glint(169,75,.9)+glint(592,61,.64)+glint(520,305,.67)+glint(301,198,.65)+glint(91,232,.5)+glint(693,109,.42)+glint(77,51,.39)}
 </g></svg>`
}
export function heroCards(pics,no){
 return cast.map(({name,pal:p},i)=>`<button data-hero="${i}" aria-pressed="${i===no}" style="--c1:${p[0]};--c2:${p[1]};--c3:${p[2]}"><img draggable="false" alt="" src="${pics[i]}"><span>${name}</span><b>${icon('check')}</b></button>`).join('')
}
