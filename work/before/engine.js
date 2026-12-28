import * as T from 'three'
import {Geo,spot,texture,group,mix,dispose,clamp,PI,TAU,pixel,heart,star} from './blocks'
import {blocks,missions,world,key,coords} from './world'
import {idol} from './girls'
import {tiger} from './pet'
const V=T.Vector3, center=k=>new V(...coords(k)).addScalar(.5);
function outline(color,width=.028){
 let g=new Geo();
 for(let a of [-.5,.5])for(let b of [-.5,.5]){
 for(let j=0;j<3;j++){
 let p=[0,a,b],d=[1.007,width,width];p.unshift(...p.splice(3-j,j));d.unshift(...d.splice(3-j,j));
 g.box(...p,...d,color,{flat:true})
 }}
 return g.mesh()
}
function wisp(){
 let root=group(),g=new Geo(),wings=[];
 g.box(0,0,0,1.14,1.02,1,'#362057');g.box(0,.18,0,1.32,.81,1.04,'#4e206d');
 for(let d of [-1,1]){
 g.box(d*.51,.69,0,.26,.4,.32,'#df4da7');g.box(d*.61,.91,0,.18,.22,.21,'#ffd182');
 g.box(d*.32,.16,.53,.27,.25,.07,'#ff2277');g.box(d*.28,.14,.59,.14,.14,.03,'#ffeff2');
 g.box(d*.43,-.33,.5,.1,.19,.09,'#ffffe8');g.box(d*.56,-.52,0,.24,.46,.43,'#361252');
 let wing=group(root,d*.52,.31,0),wg=new Geo();
 for(let j=0;j<5;j++)wg.box(d*(.14+.24*j),j*.16-.1,0,.27,.72-.08*j,.26,j%2?'#9e39c5':'#69278f');
 wg.mesh(wing);wings.push(wing)
 }
 g.mesh(root);spot(root,0,.1,-.53,3,3,'#ff3096',.4,false);
 return {root,wings}
}
export function engine(renderer,sky,save,io){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.075,io.soft?91:175);
 scene.fog=new T.FogExp2(0xf8bdee,.017);
 const img=texture(sky);
 const dome=new T.Mesh(new T.SphereGeometry(io.soft?89:161,48,32),new T.ShaderMaterial({
 uniforms:{sky:{value:img}},vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D sky;varying vec3 dir;void main(){
 vec3 n=normalize(dir);float x=abs(fract(atan(n.z,n.x)/6.2831853*2.0)*2.-1.);
 float y=clamp(.489+asin(n.y)*.87,0.,1.);vec3 c=texture2D(sky,vec2(x,y)).rgb;
 c=mix(c,vec3(.39,.17,.73),smoothstep(.2,.8,-n.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,side:T.BackSide,depthWrite:false}));dome.renderOrder=3;scene.add(dome);
 const plans=missions(),land=world(scene,save,plans),p=new V(),camDir=new V(),rt=new V(),forward=new V(),keys=new Set(),stick=new T.Vector2(),cursor=new T.Vector2();
 let current=save.current??0,done=new Set(save.done||[]),earned=new Set(save.earned||[]),heroIndex=-1,hero,cat,catGrey,petTime=0;
 let yaw=0,pitch=.39,walk=0,vel=0,ground=false,fly=true,fp=!!save.fp,time=0,swing=0,enemy=null,danger=360+Math.random()*240,shield=3,hurt=0;
 let village=[-1,1].map((d,i)=>tiger(scene,!!i));village.forEach(v=>v.root.scale.setScalar(.048));
 let bits=[],ghost,remaining=[],progress=0,assisted=false,holdTime=0,dirty=false,clockSave=0,helperNear=true;
 let cursorBox=outline('#fffec9',.034),guideBox=outline('#ffe635',.051),marker=group(scene),guide=new Geo();
 pixel(guide,0,0,0,.148,['yyyyyyy','.yyyyy.','..yyy..','...y...'],{y:'#fff036'});guide.mesh(marker);
 scene.add(cursorBox,guideBox);
 let shadow=spot(scene,0,0,0,2.4,1.91,'#2c1651',.76),pshadow=spot(scene,0,0,0,1.7,1.3,'#270f4c',.67);
 const catPos=new V(),particles=new T.BoxGeometry(.115,.115,.115),effects=['#fff892','#fc50ac','#65f4ff','#ffffff','#b789ff'].map(color=>new T.MeshBasicMaterial({color}));
 const state=()=>({current,plans,done,earned,progress,fly,fp,enemy,shield,near:helperNear,count:remaining.length,catGrey});
 function setHero(i){
 if(heroIndex===i)return;
 if(hero)dispose(hero.root);heroIndex=i;hero=idol(i,scene);hero.root.scale.setScalar(.0416)
 }
 function setCat(grey){
 if(cat)dispose(cat.root);catGrey=grey;cat=tiger(scene,grey);cat.root.scale.setScalar(.054);save.grey=grey
 }
 function persist(){
 Object.assign(save,{current,edits:[...land.edits],done:[...done],earned:[...earned],at:[p.x,p.y,p.z,yaw,pitch,fly],fp});
 io.save();dirty=false
 }
 function mark(){dirty=true}
 function sync(){io.status(state())}
 function near(){let m=plans[current];return m&&Math.hypot(p.x-m.x,p.z-m.z)<32&&Math.abs(p.y)<28}
 function updatePlan(celebrate=false){
 if(ghost){dispose(ghost);ghost=null}
 remaining=[];let m=plans[current];
 if(m){
 let g=new Geo();
 for(let [k,id]of m.data)if(land.map.get(k)!==id){
 remaining.push(k);let [x,y,z]=coords(k);
 let mask=0;for(let [f,d]of [131072,-131072,1,-1,256,-256].entries())if(m.data.has(k+d))mask|=1<<f;
 let c=mix(blocks[id][1],'#59e8ff',.46);g.box(x+.5,y+.5,z+.5,1,1,1,c,{mask});
 }
 progress=m.data.size-remaining.length;
 if(remaining.length){
 done.delete(current);
 let mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.58,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 ghost=g.mesh(scene,mat);ghost.renderOrder=1;
 let edgeG=new T.EdgesGeometry(ghost.geometry,13);
 let lines=new T.LineSegments(edgeG,new T.LineBasicMaterial({color:0xbfffff,transparent:true,opacity:.85,depthWrite:false}));lines.renderOrder=2;ghost.add(lines);
 }else{
 let newly=!done.has(current);done.add(current);earned.add(current);
 if(newly&&celebrate){
 io.fx('win');for(let j=0;j<6;j++)burst(new V(m.x-4+Math.random()*9,2+Math.random()*5,m.z+Math.random()*4-2),24,2.6);
 io.message('★  '+m.name+' fertig!',3200)
 }
 }
 }else progress=0;
 helperNear=!!near();sync()
 }
 function teleport(id=current){
 let m=plans[id<0?0:id];
 if(id<0){
 p.set(.5,2.2,12.5);pitch=.18;yaw=0
 }else{
 let [a,h,d]=m.view;
 pitch=h;yaw=-a;
 direction();
 let far=Math.min(d*1.29,d*Math.max(1,.93/camera.aspect*.59/Math.tan(camera.fov*PI/360)));
 p.set(m.x+.5,id===0?1.86:id===4?2.45:3.98,m.z+.5).addScaledVector(camDir,-far+(fp?0:6.48)).addScaledVector(rt,fp?0:-side());
 p.y-=fp?1.78:2.55
 }
 fly=true;vel=0;release();unstuck();catPos.copy(p).add(new V(1.7,.1,.3));updateCamera();sync();mark()
 }
 function choose(id){
 current=id;updatePlan();
 if(id>=0)teleport(id);else sync();persist()
 }
 function side(){return Math.min(2.45,camera.aspect*2.39)}
 function direction(){rt.set(Math.cos(yaw),0,Math.sin(yaw));forward.set(Math.sin(yaw),0,-Math.cos(yaw));camDir.copy(forward).multiplyScalar(Math.cos(pitch));camDir.y=-Math.sin(pitch)}
 function isSolid(pos){
 for(let x=Math.floor(pos.x-.32);x<=pos.x+.32;x++)for(let y=Math.floor(pos.y+.01);y<=pos.y+1.97;y++)for(let z=Math.floor(pos.z-.32);z<=pos.z+.32;z++)if(land.get(x,y,z))return true;
 return false
 }
 function unstuck(){let n=0;while(isSolid(p)&&n++<100)p.y=Math.floor(p.y+1)}
 function trace(start,dir,range,plan=false){
 let sc=[start.x,start.y,start.z],dc=[dir.x,dir.y,dir.z],cells=sc.map(Math.floor),sign=dc.map(x=>Math.sign(x)),dt=dc.map(a=>1/Math.abs(a||1e-10));
 let next=sc.map((v,i)=>Math.abs((cells[i]+(dc[i]>0?1:0))-v)*dt[i]);
 let t=0,prev;
 for(let j=0;j<145&&t<=range;j++){
 let k=key(...cells),id=land.map.get(k),desired=plan?plans[current]?.data.get(k):null;
 if(id||desired)return {k,prev,t,id,desired,ghost:desired&&id!==desired};
 let ax=next[0]<next[1]?next[0]<next[2]?0:2:next[1]<next[2]?1:2;
 t=next[ax];next[ax]+=dt[ax];prev=k;cells[ax]+=sign[ax]
 }
 return null
 }
 function updateCamera(){
 direction();camera.rotation.set(-pitch,-yaw,0,'YXZ');
 let from=p.clone();from.y+=1.77;camera.position.copy(from);
 let hide=fp;
 if(!fp){
 let d=camDir.clone().multiplyScalar(-6.48).addScaledVector(rt,side());d.y+=.78;
 let len=d.length();d.normalize();
 let o=trace(from,d,len+.25);
 if(o)len=Math.max(0,o.t-.34);
 if(len<2.1)hide=true;else camera.position.addScaledVector(d,len)
 }
 hero.root.visible=!hide;hero.root.position.copy(p);
 hero.root.rotation.y=PI-yaw;
 camera.updateMatrixWorld();dome.position.copy(camera.position)
 }
 function setCursor(x,y){cursor.set(x/innerWidth*2-1,1-y/innerHeight*2)}
 function look(dx,dy){yaw+=dx*3.46/Math.max(500,innerHeight);pitch=clamp(pitch+dy*3.34/Math.max(500,innerHeight),-1.42,1.47);mark()}
 function aim(mid=false,plan=true){
 let ray=new T.Raycaster();ray.setFromCamera(mid?{x:0,y:0}:cursor,camera);
 let dir=ray.ray.direction,st=camera.position;
 let hit=trace(st,dir,fp?33:34,plan);
 if(enemy&&ray.ray.distanceToPoint(enemy.root.position)<1.33&&(!hit||hit.t+1>st.distanceTo(enemy.root.position)))return {entity:1};
 let ac=catPos.clone().add(new V(0,.56,0));if(ray.ray.distanceToPoint(ac)<.66&&(!hit||hit.t+.6>st.distanceTo(ac)))return {entity:2};
 return hit
 }
 function burst(pos,count=10,size=1){
 for(let i=0;i<count;i++){
 let m=new T.Mesh(particles,effects[Math.floor(Math.random()*effects.length)]);
 scene.add(m);m.position.copy(pos);
 let v=new V(Math.random()-.5,.12+Math.random()*.91,Math.random()-.5).multiplyScalar(3.21*size);
 m.rotation.set(v.z,v.x,v.y);bits.push({m,v,life:(.3+Math.random()*.49)*Math.sqrt(size)})
 }}
 function place(k,id,fromPlan=false){
 let [x,y,z]=coords(k);
 if(Math.abs(x)>100||Math.abs(z)>100||y< -28||y>77){io.message('Hier endet dein Baubereich.');return false}
 if(id&&p.x+.32>x&&p.x-.32<x+1&&p.z+.32>z&&p.z-.32<z+1&&p.y+1.98>y&&p.y<y+1){
 if(!fromPlan){io.message('Geh einen Schritt zur Seite.');return false}
 p.y=y+1.01;unstuck()
 }
 let old=land.map.get(k)||0;if(old===id)return false;
 land.set(x,y,z,id);mark();
 if(plans[current]?.data.has(k))updatePlan(true);
 for(let i of done)if(plans[i].data.has(k)&&plans[i].data.get(k)!==id)done.delete(i);
 swing=1;burst(center(k),id?5:10);io.fx(id?'build':'del');return true
 }
 function act(del=false,mid=false){
 if(enemy&&mid&&!del&&p.distanceTo(enemy.root.position)<6){attack();return}
 let hit=aim(mid,!del);
 if(!hit){io.message('Ziele auf einen Block in deiner Nähe.');return}
 if(hit.entity===1){attack();return}
 if(hit.entity===2){pet();return}
 if(del)place(hit.k,0);
 else if(hit.ghost)place(hit.k,hit.desired,true);
 else if(hit.prev!=null)place(hit.prev,io.block())
 }
 function pet(){
 petTime=1.44;io.fx('cat');let c=catPos.clone();c.y+=1.75;burst(c,11);io.message('Miau!  ♥')
 }
 function assist(){
 if(current<0||!remaining.length)return;
 if(!near()){teleport();holdTime=.65;return}
 let k=remaining[0];place(k,plans[current].data.get(k),true)
 }
 function toggleFly(){fly=!fly;vel=0;mark();sync();io.message(fly?'Flugmodus an':'Flugmodus aus')}
 function toggleCam(){fp=!fp;mark();sync();updateCamera();io.message(fp?'Ich-Perspektive':'Außenansicht')}
 function release(){keys.clear();stick.set(0,0);assisted=false;holdTime=0;cursor.set(0,0)}
 function move(dt){
 let axis=(a,b)=>+keys.has(a)-keys.has(b),x=axis('KeyD','KeyA')+axis('ArrowRight','ArrowLeft')+stick.x,z=axis('KeyW','KeyS')+axis('ArrowUp','ArrowDown')-stick.y;
 let v=rt.clone().multiplyScalar(x).addScaledVector(forward,z);if(v.length()>1)v.normalize();
 walk+=(v.length()-walk)*Math.min(1,dt*11);v.multiplyScalar(fly?8.8:5.65);
 let up=keys.has('Space'),down=keys.has('ShiftLeft')||keys.has('ShiftRight');
 if(fly)v.y=(+up-(+down))*6.67;
 else{if(up&&ground){ground=false;vel=8.04;io.fx('jump')}vel=Math.max(-28,vel-21*dt);v.y=vel}
 if(v.lengthSq())mark();
 ground=false;
 for(let a of ['x','z','y']){
 let delta=v[a]*dt;if(!delta)continue;
 let next=p.clone();next[a]+=delta;
 if(!isSolid(next))p.copy(next);
 else if(a==='y'){
 if(delta<0){p.y=Math.floor(p.y+.02);ground=true}
 vel=0
 }else if(!fly&&vel<=0){
 next.y=Math.floor(p.y+.015)+1.005;
 if(!isSolid(next)&&!isSolid(new V(p.x,next.y,p.z)))p.copy(next)
 }
 }
 p.x=clamp(p.x,-97,97);p.z=clamp(p.z,-97,97);p.y=Math.min(75,p.y);
 if(p.y< -23){teleport();io.message('Zurück auf der Insel!')}
 }
 function foot(pos,sh){
 let y=Math.floor(pos.y+.02);
 for(;y>pos.y-19;y--)if(land.get(Math.floor(pos.x),y-1,Math.floor(pos.z)))break;
 sh.visible=pos.y-y<16;sh.position.set(pos.x,y+.018,pos.z);
 sh.material.opacity=.77/(1+(pos.y-y)*.3);
 return y
 }
 function petMovement(dt){
 let target=p.clone().addScaledVector(rt,fp?1.9:camera.aspect<.82?2.31:1.55).addScaledVector(forward,fp?2.12:-.03);
 if(fly)target.y+=.39+Math.sin(time*2.95)*.16;
 if(!fly){
 let hit=trace(target.clone().add(new V(0,1.7,0)),new V(0,-1,0),3.6);
 if(hit)target.y=coords(hit.k)[1]+1
 }
 if(isSolid(target))target.y+=1.18;
 let d=target.distanceTo(catPos);
 if(d>10)catPos.copy(target);
 catPos.lerp(target,1-Math.exp(-dt*5.61));
 cat.root.position.copy(catPos);
 cat.root.rotation.y+=(.165-yaw+clamp(d-.13,0,1)*PI+.16*Math.sin(time*.91)-cat.root.rotation.y)*(1-Math.exp(-dt*5.2));
 
 petTime=Math.max(0,petTime-dt);
 cat.pose(time,Math.min(1,d*1.9),Math.min(petTime*2,1));foot(catPos,pshadow)
 }
 function summon(){
 if(enemy||save.peace)return;
 enemy=wisp();scene.add(enemy.root);
 enemy.root.position.copy(p).addScaledVector(forward,10).addScaledVector(rt,2);enemy.root.position.y+=2.53;
 Object.assign(enemy,{life:3,t:0,cool:0,last:0});
 io.fx('danger');sync();io.message('Ein Dämon! Triff ihn mit dem Schwert.',3000)
 }
 function banish(){
 if(enemy){burst(enemy.root.position,25,2);dispose(enemy.root);enemy=null}
 danger=360+Math.random()*240;shield=3;sync()
 }
 function attack(){
 if(swing>.44)return;
 swing=1;io.fx('swing');
 if(!enemy)return;
 let e=enemy.root.position;if(e.distanceTo(p)>7.8){io.message('Der Dämon ist noch zu weit weg.');return}
 burst(e,17,1.6);enemy.life--;enemy.cool=.38;enemy.last=1.37;e.addScaledVector(forward,1.48);
 if(enemy.life<=0){banish();io.fx('win');io.message('Dämon vertrieben!  ★');return}
 sync()
 }
 function battle(dt){
 hurt=Math.max(0,hurt-dt*1.6);
 if(!enemy){if(!save.peace&&(danger-=dt)<=0)summon();return}
 enemy.t+=dt;enemy.cool-=dt;enemy.last-=dt;
 let q=enemy.root.position,goal=p.clone().addScaledVector(forward,2.32).addScaledVector(rt,1.06);
 goal.y+=1.23+.46*Math.sin(3*time);
 if(enemy.cool<0)q.lerp(goal,1-Math.exp(-1.04*dt));
 enemy.root.rotation.y=-yaw;
 enemy.wings.forEach((v,i)=>v.rotation.z=(i?1:-1)*Math.sin(11*time)*.54);
 if(q.distanceTo(p)<3.25&&enemy.last<0){enemy.last=4;shield--;hurt=1;io.fx('hit');sync()}
 if(enemy.t>32||shield===0){banish();io.message('Der Dämon ist weitergezogen.')}
 }
 function render(dt){
 time+=dt;swing=Math.max(0,swing-dt*3.28);direction();
 for(let i=0;i<Math.ceil(dt*70);i++)move(dt/Math.ceil(dt*70));
 updateCamera();hero.pose(time,walk,fly,Math.sin(swing*PI));
 village.forEach((v,i)=>{
 let t=time*.52+i*PI,x=i===0?-5:6;
 v.root.visible=p.distanceTo(new V(x,0,44))<37;
 if(v.root.visible){
 v.root.position.set(x+Math.cos(t)*1.75,0,46.38+Math.sin(t)*1.17);
 v.root.rotation.y=-t;v.pose(time+i,.68)
 }
 });foot(p,shadow);petMovement(dt);battle(dt);
 if(assisted&&(holdTime-=dt)<=0){assist();holdTime=.181}
 if(!!near()!==helperNear){helperNear=!helperNear;sync()}
 land.flush();
 let hit=aim();
 cursorBox.visible=!!(hit&&!hit.entity);
 if(cursorBox.visible)cursorBox.position.copy(center(hit.k));
 guideBox.visible=marker.visible=!!(helperNear&&remaining.length);
 if(guideBox.visible){
 guideBox.position.copy(center(remaining[0]));
 guideBox.scale.setScalar(1.035+Math.sin(time*4)*.03);
 marker.position.copy(guideBox.position);marker.position.y+=1.37+.18*Math.sin(time*4);
 marker.quaternion.copy(camera.quaternion)
 }
 if(ghost)ghost.material.opacity=.615+.061*Math.sin(time*2.8);
 bits=bits.filter(o=>{
 o.life-=dt;if(o.life<0){o.m.removeFromParent();return false}
 o.v.y-=6*dt;o.m.position.addScaledVector(o.v,dt);o.m.rotateX(dt*5);o.m.scale.setScalar(Math.min(1,o.life*3));return true
 });
 if(dirty&&(clockSave-=dt)<0){persist();clockSave=1.5}
 renderer.render(scene,camera)
 }
 function aspect(){camera.aspect=innerWidth/innerHeight;camera.fov=clamp(61/Math.sqrt(camera.aspect),61,85);camera.updateProjectionMatrix()}
 function resize(){aspect();updateCamera()}
 aspect();
 setHero(save.hero||0);setCat(!!save.grey);updatePlan();
 if(save.at&&save.at.slice(0,5).every(Number.isFinite)){
 p.set(...save.at);yaw=save.at[3];pitch=save.at[4];fly=save.at[5];unstuck();catPos.copy(p).add(new V(1.4,0,.4))
 }else teleport();
 resize();
 return {progress:i=>[...plans[i].data].filter(([k,id])=>land.map.get(k)===id).length,render,resize,keys,stick,setCursor,look,setHero,setCat,act,toggleFly,toggleCam,choose,teleport,state,attack,pet,banish,release,persist,
 helpStart(){if(!assisted){assisted=true;holdTime=.45;assist()}},helpStop(){assisted=false}}
}
