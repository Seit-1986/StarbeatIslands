p='engine.js';s=open(p).read()
s="import {raids} from './raids'\n"+s
s=s[:s.index('function wisp')]+s[s.index('export function engine'):]
s=s.replace("swing=0,enemy=null,danger=360+Math.random()*240,shield=3,hurt=0;","swing=0;\n let battle=raids(scene,save,{...io,p,forward,rt,burst,sync,animate(){swing=1}});")
s=s.replace("fp,enemy,shield,near","fp,raid:battle.info(),near")
s=s.replace("Math.abs(p.y)<28","Math.abs(p.y-(m.height||0))<30").replace("2+Math.random()*5,m.z","2+(m.height||0)+Math.random()*5,m.z").replace("id===0?1.86:id===4?2.45:3.98","(m.height||0)+(m.focus??(id===0?1.86:id===4?2.45:3.98))")
s=s.replace("guideBox.visible=marker.visible=!!(helperNear&&remaining.length)","guideBox.visible=marker.visible=!!(helperNear&&remaining.length)")
s=s.replace("if(enemy&&ray.ray.distanceToPoint(enemy.root.position)<1.33&&(!hit||hit.t+1>st.distanceTo(enemy.root.position)))return {entity:1};","let target=battle.pick(ray.ray,(hit?.t??Infinity)+1);if(target)return {entity:1,target};")
s=s.replace("if(enemy&&mid&&!del&&p.distanceTo(enemy.root.position)<6){attack();return}","if(battle.info().total&&mid&&!del){battle.strike();return}").replace("if(hit.entity===1){attack();return}","if(hit.entity===1){battle.strike(hit.target);return}")
s=s.replace("function release(){keys.clear()","function release(){battle.hold(false);keys.clear()")
s=s[:s.index(' function summon()')]+s[s.index(' function render(dt)'):]
s=s.replace('function render(dt){','function render(dt,real=dt){').replace('petMovement(dt);battle(dt);','petMovement(dt);battle.tick(dt,real,yaw);')
s=s.replace("state,attack,pet,banish,release","state,battle,pet,release")
open(p,'w').write(s)
