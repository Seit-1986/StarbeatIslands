import {icon} from './ui'
import {blocks,coords,tiles} from './world'
import {miniature} from './tour'
import {tracks,currentSong} from './music'
import {paint} from './blocks'
const cubes=new Map();
export function blockImg(id){
 if(!cubes.has(id)){
 const tex=tiles();
 let pic=paint(96,108,c=>{
 function side(i,a,b,u,v,x,y,shade){
 c.save();c.transform(a,b,u,v,x,y);
 c.drawImage(tex,(i%8)*64,Math.floor(i/8)*64,64,64,0,0,64,64);
 c.fillStyle=shade;c.fillRect(0,0,64,64);c.restore()
 }
 let edge=id===7?0:id;
 side(id,.72,.36,-.72,.36,48,1,'#ffecff21');
 side(edge,.72,.36,0,.91,1.92,24,'#00000005');
 side(edge,.72,-.36,0,.91,48,47,'#1500354a')
 });
 cubes.set(id,'<i class="block"><img alt="" draggable="false" src="'+pic.toDataURL()+'"></i>')
 }
 return cubes.get(id)
}
export function assembly(game,s){
 const byId=[...s.plans.keys()].slice(11).concat([5,6,7,8,9,10,0,1,2,3,4]);
 return '<div class="plans">'+byId.map(i=>{
 let m=s.plans[i],n=game.progress(i);
 m.icon??=miniature(m,blocks,coords);
 let top=s.done.has(i)?icon('star'):i>=5&&!s.earned.has(i)?'<i>NEU</i>':'';
 return `<button class="project ${s.current===i?'selected':''}" data-mission="${i}" title="${m.desc}">${top}<img src="${m.icon}" draggable="false" alt=""><b>${m.name}</b><small>${n} / ${m.data.size}</small></button>`
 }).join('')+`<button class="project ${s.current===-1?'selected':''}" data-mission="-1"><span>${icon('build')}</span><b>Freies Bauen</b><small>Ohne Vorlage</small></button></div><p class="stars">${icon('star')} ${s.earned.size} / ${s.plans.length} Sterne</p>`
}
export function radio(save){
 return '<div class="songs">'+tracks.map((m,i)=>{
 let selected=currentSong()===i,on=selected&&!save.noMusic&&!save.muted;
 return `<button class="row ${selected?'selected':''}" data-track="${i}" style="--c:${m.color};--d:${m.accent}">
 <b class="album">${icon(['heart','bolt','moon'][i])}</b>
 <span><strong>${m.title}</strong><small>${m.genre} · ${m.bpm} BPM</small></span>
 ${on?'<b class="equal"><i></i><i></i><i></i><i></i></b>':icon('play')}</button>`
 }).join('')+`</div><div class="options"><button data-do="music" class="row">${icon(save.noMusic||save.muted?'play':'pause')}${save.noMusic||save.muted?'Musik an':'Musik aus'}</button><button data-do="loop" class="row ${save.repeat?'selected':''}">${icon('loop')}${save.repeat?'Ein Lied':'Alle Lieder'}</button></div>
 <p>${save.repeat?'Dein gewähltes Lied läuft in Dauerschleife.':'Die drei Songs wechseln automatisch.'} N springt zum nächsten Song.</p>`
}
export function fightSettings(s,save){
 let r=s.raid;
 return `<div class="modes">${[['Aus','In Ruhe bauen'],['Normal','60–90 Sek.'],['Wild','30–50 Sek.']].map(([n,h],i)=>'<button data-mode="'+i+'" class="row '+(r.level===i?'selected':'')+'"><strong>'+n+'</strong><small>'+h+'</small></button>').join('')}</div>
 <p>${r.level?(r.total?'Welle '+r.wave+' läuft.':('Nächste Welle in '+r.wait+' Spielsekunden.')):'Die Dämonen lassen dich in Ruhe.'} Siege · ${save.victories||0}</p>
 <div class="guide"><div>${icon('sword')} <b>Angriff</b> · Halte die Schwerttaste oder Q gedrückt. Tippe auf einen Dämon, um ihn gezielt zu treffen.</div>
 <div>${icon('bolt')} <b>Ausweichen</b> · Beim Ausrufezeichen schnell zur Seite! In jeder dritten Welle kommt der Sturmkönig. Seine Treffer kosten zwei Herzen.</div>
 <div>${icon('star')} <b>Sternenschlag</b> · Nach fünf Treffern kannst du mit dem Stern oder G alle Dämonen treffen und ein Herz zurückholen.</div></div>
 <p>Deine Bauten bleiben immer sicher.</p>
 <button class="row yellow" data-do="${r.total?'close':'wave'}">${icon('sword')}${r.total?'Weiterkämpfen':r.level?'Welle '+(r.wave+1)+' jetzt starten':'Dämonen aktivieren & kämpfen'}</button>`
}
