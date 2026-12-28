p='raids.js'
s=open(p).read().replace("function tick(dt,real,yaw)","function tick(dt,real,yaw,aspect,inside)").replace(""" let goal=p.clone().addScaledVector(forward,3.48+Math.abs(m.slot)*.72+.35*Math.cos(t));
 goal.addScaledVector(rt,1.4+m.slot*3.1+.36*Math.sin(t*.62));
 goal.y+=1.75+.39*Math.sin(t)+Math.abs(m.slot)*.41;""",""" // On tall screens stack the formation so the outer enemies stay in view.
 let tall=aspect<.94,rows=tall||inside&&mobs.length===4;
 let upper=rows&&i>=2,slot=rows?i%2-(mobs.length===1||upper&&mobs.length===3?0:.5):i-(mobs.length-1)/2;
 let spread=tall?clamp(aspect/.46,.66,1):1;
 let scale=(inside&&tall?.58:rows?.86:1)*spread;
 m.root.scale.setScalar(m.size*scale);
 let goal=p.clone().addScaledVector(forward,(inside?5.12:3.48)+(upper?.58:Math.abs(slot)*.64)+.28*Math.cos(t));
 goal.addScaledVector(rt,(inside?0:tall?Math.min(2.45,aspect*2.39):1.4)+slot*(inside?2.16:3.15)*spread+.22*Math.sin(t*.62));
 goal.y+=(inside?.98:1.55)+.29*Math.sin(t)+(upper?(inside?1.95:2.6):Math.abs(slot)*.4);""")
s=s.replace("ray.distanceToPoint(q)<m.size*1.18","ray.distanceToPoint(q)<m.root.scale.x*1.18")
open(p,'w').write(s)
p='engine.js';s=open(p).read().replace("battle.tick(dt,real,yaw)","battle.tick(dt,real,yaw,camera.aspect,!hero.root.visible)")
open(p,'w').write(s)
