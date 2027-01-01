import {VERSION,qrSvg,sharePanel} from './sharing'
import {tracks,configure,currentSong,setRepeat,skip} from './music'
import {blockImg,assembly,radio,fightSettings} from './extras'
import * as T from 'three'
import {home} from './home'
import {$,all,heroCards,logo,icon} from './ui'
import {cast} from './girls'
import {engine} from './engine'
import {blocks,missions} from './world'
import {sound,tune,fx} from './sounds'
const storage='starbeat.islands.v1';
let save={},storageOK=true;
try{save=JSON.parse(localStorage.getItem(storage))||{}}catch{}
function persist(){try{localStorage.setItem(storage,JSON.stringify(save))}catch{if(storageOK){storageOK=false;message('Dein Browser hat das Speichern blockiert.')}}}
let screen=$('#screen'),renderer;
try{renderer=new T.WebGLRenderer({canvas:screen,alpha:true,antialias:true,powerPreference:'high-performance'})}
catch{document.body.innerHTML='<div style="max-width:500px;margin:12vh auto;padding:24px"><h2>Starbeat Islands</h2>Zum Spielen brauchst du WebGL 2. Öffne das Spiel in einem aktuellen Browser mit eingeschalteter Grafikbeschleunigung.</div>';throw new Error('WebGL 2 fehlt')}
const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info'),soft=info&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
let main=home(renderer),hero=save.hero||0,playing=false,game=null,busy=false,modal='',bar=save.bar||[1,2,3,4,5,6,7],slot=save.slot||0;
let toastTimer,drag,joystick,press,t0=0,lastSpace=-500;
const layer=$('#game'),top=$('#top'),panel=$('#panel'),cover=$('#modal');
function message(label,duration=2100){
 let el=$('#toast');el.hidden=false;el.innerText=label;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,duration)
}
function tool(k,id,text,cl=''){return '<button class="tool '+cl+'" data-do="'+id+'" aria-label="'+text+'" title="'+text+'">'+icon(k)+'</button>'}
const loud=()=>tool(save.muted?'mute':'sound','sound',save.muted?'Ton an':'Ton aus'),full=()=>tool('full','full','Vollbild');
const songButton=()=>tool('music','radio','Musik auswählen');
function nav(){top.innerHTML=songButton()+loud()+tool('help','help','Hilfe und Einstellungen')+full()}
$('h1').innerHTML=logo();
const share = document.querySelector<HTMLButtonElement>('#share')!;
share.innerHTML = qrSvg() + '<span>Version ' + VERSION + '</span>';
let chooseOnStart=false;
$('#home').insertAdjacentHTML('beforeend','<button id="newTour" aria-label="18 neue Baupläne">'+icon('star')+'<b>18 neue Baupläne</b></button>');
$('#newTour').onclick=()=>{chooseOnStart=true;start()};
configure(save.song||0,!!save.repeat,i=>{
 save.song=i;persist();
 if(modal==='radio')show('radio');
 else if(playing&&!modal)message('♫  '+tracks[i].title,1800)
});
function select(n){
 hero=n;save.hero=n;persist();main.set(n);game?.setHero(n);
 all('[data-hero]').forEach(a=>a.setAttribute('aria-pressed',+a.dataset.hero===n));face()
}
function face(){if(!$('#face'))return;$('#face').style.background=cast[hero].pal[1];$('#face').innerHTML='<img alt="'+cast[hero].name+'" src="'+main.pics[hero]+'">'}
$('.cards').innerHTML=heroCards(main.pics,hero);
$('#start').innerHTML=icon('play')+(save.at?'WEITERSPIELEN':'SPIELEN');
nav();
$('#specks').innerHTML=[[7,24],[38,16],[47,32],[50,68],[55,41],[57,19],[83,20],[86,42],[90,64],[91,82],[35,80],[68,13],[60,66],[27,44],[6,64],[93,36]].map(([x,y],i)=>'<i class="glint" style="left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.472+'s"></i>').join('');
function resize(){
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio,(soft&&playing?1170:1980)/Math.max(innerWidth,innerHeight)));
 renderer.setSize(innerWidth,innerHeight,false);
 if(playing)game.resize();else{main.resize();main.set(hero)}
}
if(save.grey)main.fur(true);addEventListener('resize',resize);resize();
function hotbar(){
 $('.bar').innerHTML=bar.map((id,i)=>`<button data-slot="${i}" title="${blocks[id][0]}" aria-label="${blocks[id][0]}" class="slot ${i===slot?'chosen':''}">${blockImg(id)}<b>${i+1}</b></button>`).join('')+'<button class="slot" data-do="bag" title="Alle Blöcke (B)" aria-label="Alle Blöcke">'+icon('bag')+'</button>';
 save.bar=bar;save.slot=slot
}
layer.innerHTML=`
 <div id="profile"><button id="face" data-do="girls" title="Heldin wechseln"></button><button id="task" data-do="missions"></button></div>
 <div id="actions">${songButton()}${tool('sword','fight','Dämonenwellen')}${tool('fly','fly','Fliegen (F)')}${tool('cam','cam','Ansicht wechseln (C)')}${tool('menu','menu','Menü (Esc)')}</div>
 <i id="aim"></i><div id="tips"><kbd>WASD</kbd> Laufen &nbsp;·&nbsp; Ziehen zum Drehen<br>Linksklick baut &nbsp;·&nbsp; Rechtsklick baut ab</div>
 <button id="assist"></button><button id="free" data-do="missions"></button><div class="bar"></div>
 <div id="stick"><i></i></div><div id="rise">${tool('up','up','Hoch oder springen (Leertaste)')}${tool('down','down','Runter (Umschalttaste)')}</div>
 <div id="impact"></div><div id="raid" hidden><div id="raidTitle"></div><div id="hearts"></div>
 <div class="fightRow"><button aria-label="Schwertangriff halten" id="demon">${icon('sword')}<small>Q</small></button>
 <button id="blast" aria-label="Sternenschlag" data-do="blast">${icon('star')}<small></small></button></div></div>`;
hotbar();face();
function status(s){
 let m=s.plans[s.current],finished=m&&s.done.has(s.current);
 $('#task').innerHTML=icon(!m?'build':finished?'star':s.current===0?'plane':'mission')+'<span><em>'+(m?m.name:'Freies Bauen')+'</em><small>'+(m?`Level ${s.level} · `+s.progress+' / '+m.data.size:'Missionen')+'</small>'+(m?'<span class="track"><i style="width:'+100*s.progress/m.data.size+'%"></i></span>':'')+'</span>';
 $('#assist').hidden=!m||finished;
 $('#assist').innerHTML=s.near?icon('build')+'<em>Block setzen</em><kbd>E</kbd><small>halten</small>':icon('pin')+'<em>Zum Bauplatz</em>';
 $('#free').hidden=!!m;
 $('#free').innerHTML=icon('mission')+(m?'Level abgeschlossen':'Missionen');
 $('[data-do=fly]').classList.toggle('active',s.fly);$('[data-do=down]').hidden=!s.fly;
 let raid=s.raid;
 $('#raid').hidden=!raid.total;
 if(raid.total){
 $('#raidTitle').textContent=raid.boss?'Sturmkönig':'Welle '+raid.wave+' · '+raid.total+' übrig';
 $('#hearts').innerHTML='<b>'+'♥'.repeat(raid.hearts)+'</b>'+'♥'.repeat(6-raid.hearts);
 $('#blast').disabled=raid.hits<5;$('#blast small').textContent=raid.hits===5?'G':raid.hits+'/5'
 }
}
function hurt(){
 $('#impact').animate([{opacity:1},{opacity:0}],{duration:480})
}
function start(){
 if(busy||playing)return;
 busy=true;sound(!save.muted);fx('start');$('#loading').hidden=false;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
 try{
 if(!game)game=engine(renderer,main.sky,save,{soft,status,hurt,save:persist,fx,message,block:()=>bar[slot]});
 game.setHero(hero);playing=true;game.release();status(game.state());resize();
 main.back.hidden=main.sky.hidden=top.hidden=$('#home').hidden=true;layer.hidden=false;
 game.render(0);tune(!save.noMusic);
 if(chooseOnStart){chooseOnStart=false;show("missions")}else if(!save.intro){message(matchMedia('(pointer:coarse)').matches?'Tippe auf die Vorlage oder halte „Block setzen“ gedrückt.':'Klicke auf die Vorlage oder halte E zum Bauen.',5300);save.intro=true}
 }catch(err){console.error(err);message('Die Inseln konnten nicht geladen werden. Bitte lade die Seite neu.')}
 busy=false;$('#loading').hidden=true
 }))
}
$('#start').onclick=start;
function back(){
 close();game.persist();playing=false;layer.hidden=true;main.back.hidden=main.sky.hidden=top.hidden=$('#home').hidden=false;nav();resize();tune(false);$('#start').innerHTML=icon('play')+'WEITERSPIELEN'
}
const row=(k,id,label,extra='')=>`<button class="row ${extra}" data-do="${id}">${icon(k)}${label}</button>`;
function show(name){
 release();if(game&&playing)game.persist();modal=name;cover.hidden=false;$('#toast').hidden=true;
 let title='',body='',s=game?.state();panel.dataset.view=name;
 if(name==='radio'){sound(!save.muted);tune(!save.noMusic)}
 if(name==='share'){
 title='Auf dem Handy spielen';body=sharePanel();
 }else if(name==='menu'){
 title='Spielpause';body=row('play','close','Weiterspielen','yellow')+row('mission','missions','Missionen & freies Bauen')+'<div class="options">'+row('music','radio','Musik')+row('sword','fight','Dämonen')+'</div>'+row('person','girls','Heldin & Tiger')+row('pin','return','Zurück zum Bauplatz')+row('help','help','Hilfe & Einstellungen')+row('back','home','Zum Startbildschirm')+'<div class="bottom">'+loud()+tool('cam','cam','Ansicht wechseln')+full()+'</div><p>'+(storageOK?'In diesem Browser automatisch gespeichert.':'Speichern ist in diesem Browser gesperrt.')+'</p>'
 }else if(name==='help'){
 title='So spielst du';
 body=`<div class="guide"><div><b>Bauen</b> · Tippe oder klicke auf einen Block. Halte den Finger länger darauf oder klicke rechts, um ihn abzubauen.</div>
 <div><b>Umsehen</b> · Ziehe über die Welt. Bewege dich mit WASD, den Pfeiltasten oder dem Steuerkreis.</div>
 <div><b>Fliegen</b> · Die Feder oder F schaltet den Flugmodus um. Mit Leertaste und Umschalttaste oder den Pfeilknöpfen geht es hoch und runter. C wechselt die Ansicht.</div>
 <div><b>Missionen</b> · Tippe oben links auf den Auftrag oder drücke M. Klicke auf die Vorlage oder halte E oder „Block setzen“ gedrückt. Nach dem letzten Block beginnt das nächste Level mit derselben, wieder leeren Vorlage. Nach Level 3 bleibt dein Bauwerk stehen. Für eigene Bauwerke wähle „Freies Bauen“ und öffne den Rucksack mit B.</div>
 <div><b>Tiger & Dämonen</b> · Tippe auf den Tiger, um ihn zu streicheln. Zum Kampf hältst du das Schwert oder Q gedrückt. Weiche beim Ausrufezeichen aus. Nach fünf Treffern ist dein Sternenschlag bereit. Über das Schwert im Menü kannst du die Häufigkeit der Angriffe einstellen. Deine Bauten bleiben sicher.</div></div>`;
 body+=(playing?row('sword','fight','Dämonenwellen'):'')+row('music','radio','Musik auswählen')+row('person','girls','Heldin & Tiger')+row('cam','share','QR-Code zum Spiel')+(/^https?:$/.test(location.protocol)?'<a class="row" href="./index.html" download="Starbeat-Islands.html">'+icon('save')+'Spiel herunterladen</a>':'')+row('check','close','Alles klar','yellow')
 }else if(name==='missions'){
 title='Missionen';body=assembly(game,s)
 }else if(name==='radio'){
 title='Starbeat Radio';body=radio(save)+row('check','close',playing?'Weiterspielen':'Fertig','yellow')
 }else if(name==='fight'){
 title='Dämonenwellen';body=fightSettings(s,save)
 }else if(name==='girls'){
 title='Heldin & Tiger';body='<div class="cards">'+heroCards(main.pics,hero)+'</div><p>Welches Fell soll dein Tiger haben?</p>'+row('star','grey',save.grey?'Silbergrau':'Blauer Tiger')+row('check','close','Fertig','yellow')
 }else if(name==='bag'){
 title='Deine Blöcke';body='<p id="chosen">'+blocks[bar[slot]][0]+' · Platz '+(slot+1)+'</p><div class="grid">'+blocks.slice(1).map(([name],i)=>'<button data-block="'+(i+1)+'" class="slot '+(bar[slot]===i+1?'chosen':'')+'" title="'+name+'" aria-label="'+name+'">'+blockImg(i+1)+'</button>').join('')+'</div><p>Wähle einen Block für deine Leiste.</p>'
 }
 panel.innerHTML='<button data-do="close" class="close" aria-label="Schließen">'+icon('close')+'</button><h2>'+title+'</h2>'+body;panel.scrollTop=0;panel.querySelector('button').focus({preventScroll:true})
}
function close(){if(!playing)tune(false);modal='';cover.hidden=true;panel.innerHTML='';release()}
function release(){drag=null;joystick=null;clearTimeout(press);game?.release();$('#stick i').style.transform='none'}
function pick(i){slot=i;hotbar();message(blocks[bar[i]][0],870);persist()}
function action(a){
 if(a==='sound'){save.muted=!save.muted;sound(!save.muted);nav();if(modal)show(modal);if(!save.muted)fx('tap');persist()}
 if(a==='loop'){save.repeat=!save.repeat;setRepeat(save.repeat);persist();show('radio')}
 if(a==='music'){
 if(save.muted||save.noMusic){save.muted=false;save.noMusic=false;sound(true);nav()}
 else save.noMusic=true;
 tune(!save.noMusic);persist();show('radio')
 }
 if(a==='grey'){
 save.grey=!save.grey;

 if(a==='grey'){game?.setCat(!!save.grey);main.fur(save.grey);if(!playing){main.resize();main.set(hero)}fx('cat')}
 let pos=panel.scrollTop;persist();show(modal);panel.scrollTop=pos
 }
 if(a==='full')try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>message('Vollbild ist hier nicht verfügbar.'))}catch{message('Vollbild ist hier nicht verfügbar.')}
 if(['share','help','menu','girls','bag','missions','fight','radio'].includes(a))show(a);
 if(a==='close')close();
 if(a==='home')back();
 if(a==='cam'){close();game.toggleCam()}
 if(a==='fly')game.toggleFly();
 if(a==='return'){close();game.teleport()}
 if(a==='blast')game.battle.special()
 if(a==='wave'){close();if(save.peace)game.battle.mode(1);game.battle.spawn()}
}
document.addEventListener('click',e=>{
 let button=e.target.closest('button');
 if(e.target===cover){close();return}
 if(!button||busy)return;
 let d=button.dataset;
 if(!['attack','up','down','sound','blast'].includes(d.do)&&button.id!=='assist'&&button.id!=='demon'){sound(!save.muted);fx('tap')}
 if('track'in d){save.noMusic=false;save.muted=false;sound(true);nav();tune(true);skip(+d.track)}
 if('mode'in d){game.battle.mode(+d.mode);persist();show('fight')}
 if('hero'in d)select(+d.hero);
 if('slot'in d)pick(+d.slot);
 if('mission'in d){game.choose(+d.mission);close();message(+d.mission===-1?'Freies Bauen · Wähle einen Block.':game.state().plans[+d.mission].desc)}
 if('block'in d){bar[slot]=+d.block;pick(slot);close()}
 if(d.do)action(d.do)
});
document.oncontextmenu=e=>e.preventDefault();
const active=()=>playing&&!modal&&!busy;
screen.addEventListener('pointerdown',e=>{
 if(modal||busy||drag||e.button===1)return;
 screen.setPointerCapture(e.pointerId);
 let x=e.clientX,y=e.clientY;drag={id:e.pointerId,x,y,x0:x,y0:y,del:e.button===2,moved:false};
 if(active()){game.setCursor(x,y);if(e.pointerType!=='mouse')press=setTimeout(()=>{if(drag&&!drag.moved){game.act(true);drag.moved=true}},465)}
});
screen.onpointermove=e=>{
 if(!drag){if(active()&&e.pointerType==='mouse')game.setCursor(e.clientX,e.clientY);return}
 if(e.pointerId!==drag.id)return;
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;
 if(Math.hypot(drag.x0-drag.x,drag.y0-drag.y)>5){drag.moved=true;clearTimeout(press)}
 if(!playing)main.turn(dx);else if(drag.moved){game.look(dx,dy);game.setCursor(innerWidth/2,innerHeight/2)}
};
screen.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 clearTimeout(press);
 if(!playing&&!drag.moved&&main.stroke(e.clientX,e.clientY)){sound(!save.muted);fx('cat');message('Miau!  ♥')}
 if(!drag.moved&&active()){game.setCursor(e.clientX,e.clientY);game.act(drag.del)}
 drag=null
};
screen.onpointercancel=()=>{clearTimeout(press);drag=null};
screen.onwheel=e=>{if(active()){pick((slot+(e.deltaY>0?1:6))%7)}};
function hold(el,start,end){
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);start(e)};
 el.onpointerup=el.onlostpointercapture=el.onpointercancel=end;
}
hold($('#demon'),()=>game.battle.hold(true),()=>game.battle.hold(false));
$('#demon').onclick=e=>{if(!e.detail)game.battle.strike()};
hold($('#assist'),()=>game.helpStart(),()=>game.helpStop());
for(let [n,k] of [['up','Space'],['down','ShiftLeft']])hold($('[data-do='+n+']'),()=>game.keys.add(k),()=>game.keys.delete(k));
let stick=$('#stick');
function control(e){
 if(joystick!==e.pointerId)return;
 let r=stick.getBoundingClientRect(),v=game.stick;
 v.set((e.clientX-r.left-r.width/2)/r.width*2.7,(e.clientY-r.top-r.height/2)/r.height*2.7);
 if(v.length()>1)v.normalize();$('#stick i').style.transform='translate('+v.x*r.width*.29+'px,'+v.y*r.height*.29+'px)'
}
hold(stick,e=>{joystick=e.pointerId;control(e)},()=>{joystick=null;game.stick.set(0,0);$('#stick i').style.transform='none'});stick.onpointermove=control;
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||busy)return;
 let k=e.code;
 if(k==='Escape'&&!e.repeat){if(modal)close();else if(playing)show('menu');return}
 if(k==='KeyN'&&!e.repeat&&(modal==='radio'||playing&&!modal)){save.noMusic=false;save.muted=false;sound(true);nav();tune(true);skip();return}
 if(modal){if((k==='KeyB'&&modal==='bag'||k==='KeyM'&&modal==='missions')&&!e.repeat)close();return}
 if(e.repeat){if(k==='Space')e.preventDefault();return}
 if(!playing){if(k==='ArrowRight'||k==='ArrowLeft'){select((hero+(k==='ArrowLeft'?2:1))%3);e.preventDefault()}if(k==='Enter'&&document.activeElement===document.body)start();return}
 if(k==='Space'||k.startsWith('Arrow'))e.preventDefault();
 game.keys.add(k);
 if(k==='KeyF')game.toggleFly();
 if(k==='Space'){let now=performance.now();if(now-lastSpace<295)game.toggleFly();lastSpace=now}
 if(k==='KeyQ')game.battle.hold(true);
 if(k==='KeyG')game.battle.special();
 if(k==='KeyC')game.toggleCam();
 if(k==='KeyB')show('bag');
 if(k==='KeyM')show('missions');
 if(k==='KeyH')show('help');
 if(k==='KeyE')game.helpStart();
 if(k==='KeyR')game.teleport();
 if(k==='KeyX')game.act(true,true);if(k==='KeyV')game.act(false,true);
 if(/^Digit[1-7]/.test(k))pick(+k.at(-1)-1)
});
addEventListener('keyup',e=>{game?.keys.delete(e.code);if(e.code==='KeyE')game?.helpStop();if(e.code==='KeyQ')game?.battle.hold(false)});
addEventListener('blur',release);addEventListener('pagehide',()=>game?.persist());
document.onvisibilitychange=()=>{release();if(document.hidden)game?.persist()};
function animate(t){
 let real=Math.min(1,(t-t0)/1000),dt=Math.min(.21,real);t0=t;
 if(active()&&!document.hidden)game.render(dt,real);else if(!playing&&!modal&&!busy)main.render(t/1000);
 requestAnimationFrame(animate)
}
animate(0)
