import * as T from 'three'
import {Geo,spot,group,dispose,PI,clamp} from './blocks'
const V=T.Vector3;
const types=[
 {name:'Flattergeist',life:5,body:'#4b207f',edge:'#bd53ee',eye:'#ff5497',size:.86,delay:5.1,damage:1},
 {name:'Feuergeist',life:7,body:'#ad1c46',edge:'#ff6638',eye:'#ffe463',size:.96,delay:4.6,damage:1},
 {name:'Sturmkönig',life:12,body:'#192873',edge:'#228ad7',eye:'#6dfdff',size:1.26,delay:4.4,damage:2}
];
function creature(kind,level,scene){
 let spec=types[kind],{body,edge,eye}=spec,root=group(scene),g=new Geo(),wings=[],gold='#ffcd4e',ink='#1c1339';
 g.box(0,0,0,1.14,1.02,1,ink);g.box(0,.18,0,1.32,.81,1.04,body);
 for(let d of [-1,1]){
 g.box(d*.51,.69,0,.26,.4,.32,edge);g.box(d*.61,.91,0,.18,.22,.21,'#ffd182');
 g.box(d*.32,.16,.53,.29,.26,.07,eye);g.box(d*.27,.14,.59,.14,.14,.03,'#ffeff2');
 g.box(d*.43,-.33,.5,.1,.19,.09,'#ffffe8');g.box(d*.56,-.52,0,.24,.46,.43,ink);
 g.box(d*.24,.34,.585,.27,.11,.08,ink);
 if(kind===1){
 for(let j=0;j<3;j++){g.box(d*(.14+j*.13),.64+j*.16,-.21,.38,.38,.48,j===2?gold:edge)}
 g.box(.63*d,-.16,.52,.21,.08,.2,gold)
 }
 if(kind===2){
 g.box(.47*d,.62,.49,.5,.24,.31,gold);g.box(.56*d,.82,.48,.21,.29,.24,gold);
 g.box(.61*d,-.56,.36,.33,.31,.56,edge);g.box(.59*d,-.72,.38,.43,.12,.58,gold)
 }
 let wing=group(root,d*.52,.31,0),wg=new Geo();
 for(let j=0;j<5;j++){
 let n=d*(.14+.24*j);
 wg.box(n,j*.16-.1,0,.27,.72-.08*j,.26,j%2?edge:body);
 wg.box(n,j*.125+.19,0,.28,.13,.29,kind===2?gold:edge)
 }
 wg.mesh(wing);wings.push(wing)
 }
 if(kind===2){g.box(0,.61,.48,.55,.29,.33,gold);g.box(0,.96,.48,.24,.47,.3,gold);g.box(0,.63,.66,.2,.24,.14,eye)}
 const mesh=g.mesh(root,new T.MeshBasicMaterial({vertexColors:true}));
 root.scale.setScalar(spec.size);
 let halo=spot(root,0,.1,-.53,3.8,3.8,eye,.44,false);
 const hp=group(root,0,1.38,0),bar=new Geo();
 bar.box(0,0,0,1.96,.2,.09,ink,{flat:true});bar.mesh(hp);
 const health=group(hp,-.91,0,.058);new Geo().box(.91,0,0,1.82,.095,.03,eye,{flat:true}).mesh(health);
 const alert=group(root,0,1.9,0);
 let ag=new Geo();ag.box(0,.11,0,.2,.44,.2,gold);ag.box(0,-.25,0,.2,.16,.2,'#fff78b');ag.mesh(alert);alert.visible=false;
 let max=spec.life+(level===2?2:0);
 return {...spec,root,kind,mesh,wings,halo,health,alert,max,life:max,flash:0,wind:0,dash:0,destination:new V()}
}
export function raids(scene,save,io){
 const {p,forward,rt,burst,fx,message,sync,animate}=io;
 let mobs=[],hits=0,hearts=6,wave=save.wave||0,clock=0,invul=0,cool=0,charging=false,elapsed=0;
 const level=()=>save.peace?0:save.hard?2:1;
 const interval=()=>level()===2?30+Math.random()*20:60+Math.random()*30;
 let until=interval(),shock=null;
 function info(){return {wave,hearts,hits,total:mobs.length,boss:mobs.some(m=>m.kind===2),wait:Math.ceil(until),level:level()}}
 function clear(){
 for(let m of mobs)dispose(m.root);
 if(shock){dispose(shock);shock=null}
 mobs=[];hits=0;hearts=6;elapsed=0;invul=0;cool=0;charging=false;until=interval();sync()
 }
 function mode(i){
 save.peace=i===0;save.hard=i===2;
 if(!i)clear();else{until=interval();sync()}
 }
 function spawn(){
 if(mobs.length||!level())return;
 save.wave=++wave;io.save();
 let boss=wave%3===0;
 let members=boss?[0,2,1]:wave%2===0?[0,1,0]:[1,0];
 if(level()===2)members.push(1);
 mobs=members.map((kind,i)=>{
 let m=creature(kind,level(),scene);
 m.slot=i-.5*(members.length-1);
 m.root.position.copy(p).addScaledVector(forward,11+Math.abs(m.slot)).addScaledVector(rt,4*m.slot+1.55);
 m.root.position.y+=2.66;
 m.next=3.45+i*1.41;return m
 });
 fx('danger');sync();message(boss?'Der Sturmkönig ist da!':'Welle '+wave+' · Halte das Schwert zum Angriff gedrückt!',2300)
 }
 function pick(ray,max){
 let best,dist=max;
 for(let m of mobs){
 let q=m.root.position,t=q.distanceTo(ray.origin);
 if(t<dist&&ray.distanceToPoint(q)<m.root.scale.x*1.18){dist=t;best=m}
 }
 return best
 }
 function finish(){
 for(let m of mobs){
 if(m.life<=0){burst(m.root.position,22,1.54);dispose(m.root)}
 else m.health.scale.x=m.life/m.max
 }
 mobs=mobs.filter(m=>m.life>0);
 if(!mobs.length){
 save.victories=(save.victories||0)+1;io.save();fx('win');message('★  Welle '+wave+' geschafft!');clear()
 }else sync()
 }
 function strike(target,held=false){
 if(cool>0||!mobs.length)return;
 let near=target||mobs.reduce((a,b)=>a.root.position.distanceToSquared(p)<b.root.position.distanceToSquared(p)?a:b);
 if(near.root.position.distanceTo(p)>7.8){if(!held)message('Die Dämonen kommen näher …',800);return}
 cool=.35;animate();fx('swing');burst(near.root.position,7,.9);near.life--;near.flash=.18;
 if(!near.wind&&!near.dash)near.root.position.addScaledVector(forward,.67);
 hits=Math.min(5,hits+1);finish()
 }
 function special(){
 if(!mobs.length||hits<5)return;
 hits=0;hearts=Math.min(6,hearts+1);invul=1.3;
 animate();fx('blast');
 if(shock)dispose(shock);
 shock=new T.Mesh(new T.RingGeometry(.87,1,48),new T.MeshBasicMaterial({color:0xfff099,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}));
 shock.rotation.x=-PI/2;shock.position.copy(p);shock.position.y+=1;shock.scale.setScalar(.24);scene.add(shock);
 for(let m of mobs){m.life-=3;m.flash=.34;m.wind=0;m.dash=0;m.next=Math.max(m.next,1.44);m.root.position.addScaledVector(forward,1.4);burst(m.root.position,16,1.5)}
 finish()
 }
 function tick(dt,real,yaw,aspect,inside){
 clock+=dt;cool=Math.max(0,cool-dt);invul=Math.max(0,invul-dt);
 if(shock){shock.scale.addScalar(dt*16);shock.material.opacity-=dt*1.52;if(shock.material.opacity<=0){dispose(shock);shock=null}}
 if(!mobs.length){if(level()&&(until-=real)<=0)spawn();return}
 elapsed+=dt;
 if(charging)strike(null,true);
 for(let [i,m] of mobs.entries()){
 const q=m.root.position;
 let t=clock*3+m.slot*2;
 m.flash=Math.max(0,m.flash-dt);
 m.mesh.material.color.setRGB(1+8*m.flash,1+6*m.flash,1+4*m.flash);
 m.wings.forEach((v,k)=>v.rotation.z=(k?1:-1)*Math.sin(4*t)*.49);
 m.root.rotation.y=-yaw;
 if(m.dash>0){
 m.dash-=dt;
 q.lerp(m.destination,1-Math.exp(-13*dt));
 if(q.distanceToSquared(p.clone().add(new V(0,1,0)))<2.82&&invul<=0){
 invul=1.13;hearts=Math.max(0,hearts-m.damage);fx('hit');io.hurt();sync()
 }
 }else{
 // On tall screens stack the formation so the outer enemies stay in view.
 let tall=aspect<.94,rows=tall||inside&&mobs.length===4;
 let upper=rows&&i>=2,slot=rows?i%2-(mobs.length===1||upper&&mobs.length===3?0:.5):i-(mobs.length-1)/2;
 let spread=tall?clamp(aspect/.46,.66,1):1;
 let scale=(inside&&tall?.58:rows?.86:1)*spread;
 m.root.scale.setScalar(m.size*scale);
 let goal=p.clone().addScaledVector(forward,(inside?5.12:3.48)+(upper?.58:Math.abs(slot)*.64)+.28*Math.cos(t));
 goal.addScaledVector(rt,(inside?0:tall?Math.min(2.45,aspect*2.39):1.4)+slot*(inside?2.16:3.15)*spread+.22*Math.sin(t*.62));
 goal.y+=(inside?.98:1.55)+.29*Math.sin(t)+(upper?(inside?1.95:2.6):Math.abs(slot)*.4);
 if(m.wind>0){
 m.wind-=dt;
 q.lerp(goal,.024);
 if(m.wind<=0)m.dash=.43
 }else{
 q.lerp(goal,1-Math.exp(-1.41*dt));
 if((m.next-=dt)<=0&&q.distanceTo(p)<8){
 m.wind=.87;m.next=m.delay*(level()===2?.76:1)+i*.22;
 m.destination.copy(p);m.destination.y+=1
 }
 }
 }
 m.alert.visible=m.wind>0;
 m.halo.material.opacity=m.wind>0?.95:.31;
 }
 if(hearts===0||elapsed>55){message(hearts?'Die Dämonen ziehen weiter.':'Schild leer! Dein Tiger bringt dich in Sicherheit.');clear()}
 }
 return {info,mode,spawn,pick,strike,special,tick,hold(v){charging=v;if(v)strike()}}
}
