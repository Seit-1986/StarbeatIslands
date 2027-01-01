import {tiger} from './pet'
import * as T from 'three'
import {dispose,group,spot,Geo,pixel,star,mix,rng,PI,TAU,clamp} from './blocks'
import {idol} from './girls'
import {skyline} from './sky'
function island(seed,ground=false){
 let p=group(),r=rng(seed),g=new Geo(),b=(...a)=>g.box(...a);
 let rad=ground?23:9;
 for(let x=-rad;x<=rad;x++)for(let z=-rad;z<=rad;z++){
 let l=Math.hypot(x,z);
 if(l>=rad+(r()-.5)*(ground?1:2.4))continue;
 let top=ground?(l<13?0:Math.floor((l-12)*.15+r()*.94)):Math.floor((rad-l)*.165+.5),n=Math.floor(r()*2+1);
 if(ground&&l<11)continue;
 b(x,top-.49,z,1.002,1,1.002,mix('#70d796','#b4f1af',r()*.57),{4:mix('#388585','#5cc687',r()),0:'#34718c'});
 b(x,top-1.42-n*.5,z,1,n+1,1,mix('#603460','#b56576',r()));
 if(!ground){let height=1+(rad-l)*.85+r()*2;
 b(x,top-2-n-height/2,z,1,height,1,mix('#433475','#855698',r()));
 if(r()<.4)b(x,top-2.7,z+.5,.4,r()*4,.2,'#326b78');
 }
 if(r()<(ground?.128:.26)&&(l>12||!ground)){
 let c=r()<.5?'#56aa72':'#328484';
 b(x,top+.32,z,.29,.7,.25,c);b(x+.25,top+.22,z,.23,.49,.25,c);
 if(r()<.54){b(x,top+.85,z,.51,.51,.51,r()<.5?'#fff39b':'#ff76bf');b(x,top+1.12,z,.24,.22,.29,'#fff9de')}
 }
 }
 function tree(X,Y,Z,sc){
 let wood='#743961',f=(x,y,z,w,h,d,c)=>b(X+x*sc,Y+y*sc,Z+z*sc,w*sc,h*sc,d*sc,c);
 f(0,2.4,0,1.23,5.3,1.33,wood);f(.41,5,0,1.65,2.66,1.6,wood);
 for(let d of [-1,1]){
 f(1.42*d,3.54,0,2.11,1.18,1.05,wood);
 f(d*2.39,4.27,0,1,2.22,1.06,wood);f(3.41*d,5,.3,2.11,.98,1.18,wood);
 }
 for(let j=0;j<68;j++){
 let a=r()*TAU,d=Math.sqrt(r()),x=d*Math.cos(a)*5.35,z=d*Math.sin(a)*3.63,y=Math.floor(8.15-d*d*3.1+r()*1.76);
 f(Math.round(x),y,Math.round(z),2+~~(r()*2),1.69+r()*1.41,2+~~(r()*2),mix(y>7?'#ff8bcb':'#ea509d',y>7?'#ffdeef':'#ff92bc',r()));
 if(d>.81&&r()<.4)f(x,y-1.65,z,.36,.91+r()*2,.44,'#ff7ac4')
 }}
 if(ground){
 tree(20,1,-1,1.33);tree(-23,2,2,1.06);tree(24,1,-5,1.46);
 } else{
 tree(3,1,-2,1.19);tree(-4,1,-1,.76);
 if(seed%2){let c='#dc3c68';
 for(let d of [-1,1]){b(-2+d*2.68,4.22,4,.72,6.51,.74,c);b(-2+d*2.68,1.76,4,.96,1.42,.96,'#483769')}
 b(-2,6.24,4,8.52,.62,.84,c);b(-2,7.71,4,9.7,.75,1.18,c);b(-2,8.28,4,10.33,.68,1.44,'#492975');b(-2,6.97,4,1.08,1.68,1.04,'#ffbc5f')}
 for(let j=0;j<3;j++){
 let x=j+1;
 let y=18+6*r();
 b(x,-y*.5+.32,8.59,1.01,y+.52,1.02,['#3ba9f1','#80efff','#41cbee'][j]);b(x,.38,6.72,1.03,.86,3.36,'#98eeff');
 for(let k=0;k<7;k++)b(x-.5+r(),-r()*y,9.2,.11,r()*1.6,.1,'#e1ffff')
 }
 }
 g.mesh(p);return p
}
function podium(){
 let p=group(),g=new Geo();
 function ring(y,h,r,color,sides=48){
 for(let i=0;i<sides;i++){
 let a=TAU*i/sides,b=TAU*(i+1)/sides,pt=(ang,Y)=>[Math.cos(ang)*r,Y,Math.sin(ang)*r];
 let k=Math.cos(a);
 g.quad([pt(b,y-h),pt(a,y-h),pt(a,y),pt(b,y)],mix(color,'#43136c',.06+.21*k+.1*Math.cos(a*11)),[.85,.85,1,1]);
 g.quad([[0,y,0],pt(b,y),pt(a,y),[0,y,0]],color)
 }}
 ring(-4.3,2.1,26,'#321454');ring(-3.9,.55,26.4,'#8051eb');ring(-3.4,.51,26.98,'#ff42c4');
 ring(-3.08,.46,27,'#fff2fd');ring(-.51,2.59,26.89,'#55258e');ring(.03,.61,26.87,'#d699ff');
 ring(.065,.19,26.22,'#fff4fa');ring(.1,.19,25.64,'#ff6fd3');
 ring(.161,.19,24.27,'#b353fe');ring(.18,.18,23.34,'#8641d0');ring(.195,.1,22.78,'#f9bfff');
 ring(.211,.1,22.36,'#9b69e6');ring(.24,.1,21.87,'#7556d0');
 ring(.27,.1,19.65,'#bf99ff');ring(.3,.1,19.2,'#ab83f4');
 for(let i=0;i<32;i++){
 let a=i*TAU/32;
 let x=Math.cos(a),z=Math.sin(a);
 let u=group(p,x*26.87,-1.82,z*26.87);
 u.rotation.y=PI/2-a;
 let block=new Geo();
 if(i%4===0){
 pixel(block,0,0,.15,.57,star,{w:'#fffde4',y:'#ffcd44'},.27)
 }else block.box(0,0,.03,3.61,.91,.32,i%2?'#ff75ca':'#ac65ff',{flat:true})
 block.mesh(u)
 }
 for(let i=0;i<10;i++){
 let a=i*PI/5,b=(i+1)*PI/5;
 let q=(a,r)=>[Math.sin(a)*r,.319,Math.cos(a)*r];
 g.quad([[0,.32,0],q(a,i%2?7:19),q(b,i%2?19:7),[0,.32,0]],'#e4beff')
 }
 g.mesh(p);spot(p,0,.41,0,36,31,'#6326a2',.83);spot(p,1,.43,0,24,16,'#2b126c',.95);
 return p
}
function portraits(renderer){
 let cam=new T.OrthographicCamera(-13,13,12,-14,.1,300);
 cam.position.set(0,38.3,90);cam.lookAt(0,37.7,0);let scene=new T.Scene();
 renderer.setPixelRatio(1);renderer.setSize(300,300,false);renderer.setClearColor(0,0);
 return Array.from({length:3},(_,i)=>{
 const girl=idol(i,scene,true);girl.root.rotation.y=[.23,-.27,-.23][i];
 girl.head.rotation.z=i===1?.06:-.04;
 renderer.render(scene,cam);
 const url=renderer.domElement.toDataURL();girl.root.removeFromParent();return url
 })
}
export function home(renderer){
 let pics=portraits(renderer),scene=new T.Scene(),camera=new T.OrthographicCamera(-80,80,40,-40,.1,480);
 let sky=skyline();sky.id='skies';document.body.prepend(sky);
 const back=document.createElement('canvas'),fixed=new T.Scene();sky.after(back);back.id='decor';
 
 let pad=podium(),land=island(21,true),isles=[1,4,5,12].map(i=>island(i)),models=[0,1,2].map(n=>idol(n,scene)),current=0;
 fixed.add(pad,land,...isles);
 fixed.fog=scene.fog=new T.Fog(0xffbfed,217,353);
 let cat;
 function fur(grey){if(cat)dispose(cat.root);cat=tiger(scene,grey);cat.root.scale.setScalar(.83);cat.root.rotation.y=.56}
 fur(false);spot(pad,-15.56,.443,5.73,19,15,'#2b126c',.85);
 let petals=[],r=rng(401),g=new Geo();
 g.box(0,0,0,1,.49,.29,'#ffa0cd',{2:'#ffdde7'});
 let m=g.mesh();for(let j=0;j<75;j++){let q=m.clone();q.userData={x:r(),y:r(),z:r()*90-43,v:1+r()*3};q.scale.setScalar(.3+r()*.91);petals.push(q);scene.add(q)}
 let notes=[];
 for(let j=0;j<3;j++){
 let geo=new Geo(),col=['#ff48b1','#6641c6','#ff78c7'][j],p=group(scene);
 pixel(geo,0,0,0,.65,['..pp....','..pppp..','..ppppp.','..p..ppp','..p....p','..p.....','.pp.....','ppp.....','pp......'],{p:col},.92);
 geo.mesh(p);p.rotation.y=-.32;p.rotation.z=j%2?.29:-.35;notes.push(p)}
 let H,W,pos,ratio,spin=0,happy=0;
 function set(n){current=n;models.forEach((v,i)=>v.root.visible=i===n);spin=0}
 function resize(){
 let ar=innerWidth/innerHeight;ratio=ar;
 let tall=ar<.98;
 H=tall?137:Math.max(83,106/ar);W=H*ar;
 if(tall&&ar<.52){W=71;H=W/ar}
 camera.top=H/2;camera.bottom=-H/2;camera.left=-W/2;camera.right=W/2;camera.updateProjectionMatrix();
 let ang=.196;
 camera.position.set(0,Math.sin(ang)*200,Math.cos(ang)*200);camera.lookAt(0,0,0);
 let px=tall?-.036:.171,py=tall?.551:.794;
 pos=[px*W,(.5-py)*H/Math.cos(ang),0];
 pad.position.set(...pos);cat.root.position.set(pos[0]-15.56,pos[1]+.65,5.73);land.position.set(pos[0],pos[1]-9,-.3);land.scale.set(2.15,2.25,1.78);
 for(let model of models)model.root.position.set(pos[0],pos[1]+.69,0);
 function at(o,x,y,depth,s,rot=0){
 o.position.set((x-.5)*W,((.5-y)*H+Math.sin(ang)*depth)/Math.cos(ang),depth);o.scale.setScalar(s);o.rotation.y=rot}
 at(isles[0],tall?.024:.024,tall?.42:.518,-56,tall?.89:1.55,-.37);
 at(isles[1],tall?.89:.468,tall?.32:.572,-73,tall?.81:.765,.32);
 at(isles[2],.971,tall?.59:.524,-54,1.31,-.27);
 at(isles[3],.883,.292,-89,.546,-.72);
 set(current);
 renderer.render(fixed,camera);back.width=renderer.domElement.width;back.height=renderer.domElement.height;
 back.getContext('2d').drawImage(renderer.domElement,0,0)
 
 }
 function render(t){
 cat.pose(t,0,happy>performance.now()?1:.99*Math.pow(Math.max(0,Math.cos(t*2.16)),22));let model=models[current];model.root.rotation.y=-.376+Math.sin(t*.89)*.061+spin;model.pose(t,0,false,0,true);
 for(let j=0;j<3;j++){
 let q=notes[j];q.position.set(pos[0]+[-19,17,22][j],pos[1]+[34,45,48][j]+Math.sin(t*2+j)*.58,-4);
 q.scale.setScalar([.85,.69,.45][j])
 }
 petals.forEach((q,i)=>{
 let {x,y,z,v}=q.userData;q.position.set((x*W+t*v*.9)%W-W/2,((y*H+t*v*.63)%H-H/2)*-1,z);q.rotation.set(i+t*v,i+t*.84,t+i)
 });
 renderer.render(scene,camera)
 }
 function stroke(x,y){if(Math.abs((x/innerWidth-.5)*W-pos[0]+15.56)<8&&Math.abs((.5-y/innerHeight)*H-pos[1]-6)<9){happy=performance.now()+1450;return true}return false}
 return {pics,sky,back,stroke,fur,resize,render,set,turn:dx=>spin+=dx*.012}
}
