p='ui.js'
s=open(p).read().replace("const icons={","""const icons={
 music:'<path d="M8 16V6l12-3v11M8 10l12-3"/><ellipse cx="5" cy="17" rx="3" ry="2.6" fill="currentColor"/><ellipse cx="17" cy="14" rx="3" ry="2.6" fill="currentColor"/>',
 loop:'<path d="M5 10V9q0-4 4-4h10m-3-3 3 3-3 3M19 14v1q0 4-4 4H5m3-3-3 3 3 3"/>',
 bolt:'<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',
 moon:'<path d="M19.8 15.1A9 9 0 0 1 8.9 4.2a9 9 0 1 0 10.9 10.9Z" fill="currentColor"/>',
 heart:'<path d="M12 21 3 12C-2 4 7 0 12 6 17 0 26 4 21 12Z" fill="currentColor"/>',
""")
open(p,'w').write(s)
p='main.js';s=open(p).read()
s="""import {tracks,configure,currentSong,setRepeat,skip} from './music'
import {blockImg,assembly,radio,fightSettings} from './extras'
"""+s
s=s[:s.index('function blockImg')]+s[s.index('function hotbar'):]
s=s.replace("function nav(){top.innerHTML=loud()", """const songButton=()=>tool('music','radio','Musik auswählen');
function nav(){top.innerHTML=songButton()+loud()""")
s=s.replace("$('h1').innerHTML=logo();","""$('h1').innerHTML=logo();
let chooseOnStart=false;
$('#home').insertAdjacentHTML('beforeend','<button id="newTour" aria-label="Sechs neue Baupläne">'+icon('star')+'<b>6 neue Baupläne</b></button>');
$('#newTour').onclick=()=>{chooseOnStart=true;start()};
configure(save.song||0,!!save.repeat,i=>{
 save.song=i;persist();
 if(modal==='radio')show('radio');
 else if(playing&&!modal)message('♫  '+tracks[i].title,1800)
});""")
s=s.replace("""<div id="actions">${tool('fly'""","""<div id="actions">${songButton()}${tool('sword','fight','Dämonenwellen')}${tool('fly'""")
s=s.replace(""" <button id="demon" hidden data-do="attack"></button>""",""" <div id="impact"></div><div id="raid" hidden><div id="raidTitle"></div><div id="hearts"></div>
 <div class="fightRow"><button aria-label="Schwertangriff halten" id="demon">${icon('sword')}<small>Q</small></button>
 <button id="blast" aria-label="Sternenschlag" data-do="blast">${icon('star')}<small></small></button></div></div>""")
s=s[:s.index(" $('#demon').hidden")]+""" let raid=s.raid;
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
"""+s[s.index("function start()"):]
s=s.replace('save,{soft,status,','save,{soft,status,hurt,')
s=s.replace(' if(!save.intro){',' if(chooseOnStart){chooseOnStart=false;show("missions")}else if(!save.intro){')
s=s.replace('let title=\'\',body=\'\',s=game?.state();',"""let title='',body='',s=game?.state();panel.dataset.view=name;
 if(name==='radio'){sound(!save.muted);tune(!save.noMusic)}""")
s=s.replace("+row('person','girls','Heldin & Tiger')+row('pin'", "+'<div class=\"options\">'+row('music','radio','Musik')+row('sword','fight','Dämonen')+'</div>'+row('person','girls','Heldin & Tiger')+row('pin'")
s=s.replace("Alle 6 bis 10 Spielminuten kann ein Dämon erscheinen. Drei Treffer mit dem Schwert oder Q vertreiben ihn.", "Zum Kampf hältst du das Schwert oder Q gedrückt. Weiche beim Ausrufezeichen aus. Nach fünf Treffern ist dein Sternenschlag bereit. Über das Schwert im Menü kannst du die Häufigkeit der Angriffe einstellen.")
s=s.replace("""row('sword','peace','Dämonen '+(save.peace?'aus':'selten'))+row('sound','music','Musik '+(save.noMusic?'aus':'an'))""","""(playing?row('sword','fight','Dämonenwellen'):'')+row('music','radio','Musik auswählen')""")
s=s[:s.index(" title='Missionen';")]+""" title='Missionen';body=assembly(game,s)
 }else if(name==='radio'){
 title='Starbeat Radio';body=radio(save)+row('check','close',playing?'Weiterspielen':'Fertig','yellow')
 }else if(name==='fight'){
 title='Dämonenwellen';body=fightSettings(s,save)
"""+s[s.index(" }else if(name==='girls')"):]
s=s.replace("function close(){modal=", "function close(){if(!playing)tune(false);modal=")
s=s.replace("if(a==='music'||a==='peace'||a==='grey'){", """if(a==='loop'){save.repeat=!save.repeat;setRepeat(save.repeat);persist();show('radio')}
 if(a==='music'){
 if(save.muted||save.noMusic){save.muted=false;save.noMusic=false;sound(true);nav()}
 else save.noMusic=true;
 tune(!save.noMusic);persist();show('radio')
 }
 if(a==='grey'){""").replace("let k=a==='music'?'noMusic':a;save[k]=!save[k];","save.grey=!save.grey;")
s=s.replace(" if(a==='peace'&&save.peace)game?.banish();\n if(a==='music')tune(playing&&!save.noMusic);","")
s=s.replace("['help','menu','girls','bag','missions']","['help','menu','girls','bag','missions','fight','radio']")
s=s.replace(" if(a==='attack')game.attack()",""" if(a==='blast')game.battle.special()
 if(a==='wave'){close();if(save.peace)game.battle.mode(1);game.battle.spawn()}""")
s=s.replace("if('hero'in d)select", """if('track'in d){save.noMusic=false;save.muted=false;sound(true);nav();tune(true);skip(+d.track)}
 if('mode'in d){game.battle.mode(+d.mode);persist();show('fight')}
 if('hero'in d)select""")
s=s.replace("if(!['attack','up','down','sound'].includes(d.do)&&button.id!=='assist')","if(!['attack','up','down','sound','blast'].includes(d.do)&&button.id!=='assist'&&button.id!=='demon')")
s=s.replace("hold($('#assist'),", """hold($('#demon'),()=>game.battle.hold(true),()=>game.battle.hold(false));
$('#demon').onclick=e=>{if(!e.detail)game.battle.strike()};
hold($('#assist'),""")
s=s.replace(" if(modal){if((k===", """ if(k==='KeyN'&&!e.repeat&&(modal==='radio'||playing&&!modal)){save.noMusic=false;save.muted=false;sound(true);nav();tune(true);skip();return}
 if(modal){if((k===""")
s=s.replace("if(k==='KeyQ')game.attack();","if(k==='KeyQ')game.battle.hold(true);\n if(k==='KeyG')game.battle.special();")
s=s.replace("if(e.code==='KeyE')game?.helpStop()","if(e.code==='KeyE')game?.helpStop();if(e.code==='KeyQ')game?.battle.hold(false)")
s=s.replace("let dt=Math.min(.21,(t-t0)/1000);","let real=Math.min(1,(t-t0)/1000),dt=Math.min(.21,real);").replace("game.render(dt);","game.render(dt,real);")
open(p,'w').write(s)
