import {newMaterials,pattern,encore} from './tour'
import * as T from 'three'
import {Geo,normals,group,paint,texture,mix,rgb,rng,PI,TAU} from './blocks'
export const blocks=[
 ['Luft','#ffffff'],['Perlmutt','#fff3ff'],['Pink','#ff459e'],['Flieder','#a36bfa'],['Eisblau','#4bdef7'],['Gold','#ffbf28'],['Mitternacht','#332558'],['Gras','#83d66e'],['Holz','#df955c'],['Sternenlicht','#fff5a2'],['Kirsche','#ec3a5a'],['Mint','#59efbb'],['Saphir','#5371eb'],['Koralle','#ff8d6e'],['Rosa','#ffaad6'],['Lavastein','#624272'],['Sand','#ffe295'],['Erde','#a36060'],['Fels','#827995'],['Stamm','#783e54'],['Kirschblüten','#ff86bc'],['Blätter','#42aa74'],['Ziegel','#c9546a'],['Wolke','#bfc4eb'],['Wasser','#309ded'],['Lavendel','#d8bcff'],['Lichtleiste','#fffbd0'],['Türkis','#179fb0'],['Stern','#ffbf2f'],['Herz','#843486'],['Azurglas','#9decff'],['Nachtblau','#24234b'],...newMaterials
];
export const key=(x,y,z)=>((x+180)*512+z+180)*256+y+72;
export function coords(k){return [(k>>17)-180,(k&255)-72,((k>>8)&511)-180]}
const DEL=[131072,-131072,1,-1,256,-256];
export function missions(){
 function plan(name,desc,x,z,view,height=0){
 let data=new Map(),add=(i,j,k,id)=>data.set(key(x+i,j+height,z+k),id);
 return {name,desc,x,z,add,data,view}}
 let jet=plan('Tourflugzeug','Baue den Jet für die Welttournee.',0,0,[.74,.346,19.65]),
 stage=plan('Pop-Bühne','Baue die Bühne mit ihrem großen Leuchtherz.',-45,4,[.18,.34,16]),
 gate=plan('Sternentor','Schütze die Inseln mit einem magischen Sternentor.',44,-1,[-.3,.28,15]),
 mic=plan('Goldenes Mikro','Baue das goldene Mikrofon der Band.',0,-42,[.41,.23,18]);
 let a=jet.add;
 for(let z of [4,-2])for(let x of z===4?[0]:[-1,1])a(x,0,z,6);
 for(let z=-6;z<=6;z++){
 a(0,1,z,z===6?1:2);if(z!==6)a(0,2,z,z===5?4:1);
 if(Math.abs(z)<5)for(let d of [-1,1]){a(d,1,z,1);a(d,2,z,z%2===0?4:14)}
 }
 for(let d of [-1,1]){
 for(let k=2;k<8;k++){let z=1-Math.floor((k-2)*.61);
 for(let j=0;j<(k>5?2:3);j++)a(k*d,1,z-j,k===7?2:j===0?14:1);
 if(k===7)a(k*d,2,z-1,2)}
 for(let k=1;k<=3;k++)a(k*d,2,-6,k===3?2:1);
 a(4*d,0,1,6);a(4*d,0,0,3);a(4*d,0,-1,2);
 }
 a(0,3,-5,2);a(0,3,-6,2);a(0,4,-6,28);a(0,4,-7,2);a(0,5,-7,2);
 a=stage.add;
 for(let i=-5;i<=5;i++)for(let z=-2;z<=1;z++)a(i,0,z,z===1?(i%2===0?3:2):6);
 for(let d of [-1,1])for(let y=1;y<=7;y++){a(5*d,y,-2,y%2===0?4:3);if(y<4)a(4*d,y,1,y===2?29:6)}
 for(let x=-5;x<=5;x++)a(x,8,-2,x%2?9:2);
 for(let [j,row] of ['0110110','1111111','1111111','0111110','0011100','0001000'].entries())for(let [i,v] of [...row].entries())if(v==='1')a(i-3,7-j,-2,i===1&&j===1?1:j===5?28:2);
 a=gate.add;
 for(let d of [-1,1]){for(let y=0;y<7;y++)a(d*3,y,0,[6,3,4,3,4,3,5][y]);for(let i=-1;i<=1;i++)a(d*3,0,i,6);a(d*5,7,0,2);a(d*4,7,0,3);a(d*5,8,0,28)}
 for(let i=-4;i<=4;i++)a(i,5,0,i?3:28);
 for(let i=-3;i<=3;i++)a(i,7,0,i%2?4:5);
 for(let d of [-1,1]){a(d*2,8,0,9);a(d,8,0,5);a(d,9,0,9)}a(0,8,0,28);a(0,9,0,5);a(0,10,0,9);
 a=mic.add;
 for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)if(Math.abs(x)+Math.abs(z)<4)a(x,0,z,Math.abs(x)+Math.abs(z)===3?5:6);
 for(let i=1;i<=6;i++){a(0,i,0,i===5?28:i%2?5:6);if(i>2)a(1,i,0,5)}
 for(let j=0;j<=4;j++)for(let x=-2;x<=2;x++)for(let z=-1;z<=1;z++)if(Math.abs(x)+Math.abs(j-2)+Math.abs(z)<=4&&Math.abs(x)+Math.abs(j-2)<=3)a(x,7+j,z,j===0||j===4?5:(x+z+j)%2===0?9:5);
 let hut=plan('Tigerhäuschen','Baue im Katzendorf ein Zuhause für deinen Tiger.',0,44,[.14,.28,14]);
 a=hut.add;
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 for(let y=0;y<3;y++)if((Math.abs(i)===2||Math.abs(j)===2)&&!(j===2&&Math.abs(i)<2&&y<2))a(i,y,j, y===1&&j===0?4:y===0?12:30);
 a(i,3,j,12)
 }
 for(let d of [-1,1]){a(2*d,4,2,4);a(d,4,2,14);a(2*d,5,2,12);a(2*d,2,2,5)}
 a(0,2,2,29);
 return [jet,stage,gate,mic,hut,...encore(plan)]
}
let art;
export function tiles(){
 if(art)return art;
 let can=paint(512,512,c=>{
 let r=rng(529);
 for(let [i,[name,co]] of blocks.entries()){
 let x0=i%8*64,y0=Math.floor(i/8)*64;
 c.save();c.translate(x0,y0);
 let px=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x*4,y*4,w*4,h*4)};
 px(0,0,16,16,co);let raw=[7,8,17,18,19,20,21,24,0].includes(i);
 for(let k=0;k<(raw?67:13);k++){
 let x=~~(16*r()),y=~~(16*r()),s=i===19?1:~~(r()*3+1),t=i===19?6:1+~~(r()*2);
 px(x,y,Math.min(s,16-x),Math.min(t,16-y),r()>.5?(raw?'#26004e26':'#5306770b'):(raw?'#ffffdd36':'#ffffff1d'))
 }
 if(i===0){px(0,0,16,16,'#a7645b');for(let j=0;j<52;j++)px(~~(r()*15),~~(r()*15),2,2,r()<.5?'#ce8669':'#8c4f53');
 for(let x=0;x<16;x++){let hh=4+~~(r()*3);px(x,0,1,hh+1,'#674c4a');px(x,0,1,hh,r()<.4?'#64b957':'#72c45c');px(x,0,1,2,'#90dc73')}}
 if(i===8||i===22)for(let j=0;j<4;j++){px(0,j*4,16,1,'#58153e4a');px(j%2*8+2,j*4,1,4,'#58153e54')}
 if([4,30,24].includes(i))for(let j=0;j<9;j++){px(j+2,11-j,2,1,'#ffffff7b');px(j+6,14-j,1,1,'#ffffff6b')}
 if(i===28||i===29){
 let a=i===28?['...x...','...x...','xxxxxxx','.xxxxx.','..xxx..','.xx.xx.','.x...x.']:['.xx.xx.','xxxxxxx','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'];
 a.forEach((v,j)=>[...v].forEach((w,k)=>{if(w==='x')px(1+k*2,1+j*2,2,2,i===28?'#fffbd1':'#ff79bc')}))}
 if(i>=32)pattern(i,px);
 if(!raw){px(0,0,16,.5,'#ffffff8a');px(0,0,.5,16,'#ffffff4d');px(0,15.5,16,.5,'#3f004733');px(15.5,0,.5,16,'#3f00472e')}
 c.restore()
 }
 });
 return art=can
}
function atlas(){
 let m=texture(tiles());m.magFilter=T.NearestFilter;m.minFilter=T.NearestMipmapLinearFilter;m.anisotropy=1;return m
}
const faces=[[1,3,7,5],[4,6,2,0],[6,7,3,2],[0,1,5,4],[4,5,7,6],[1,0,2,3]];
export function world(scene,save,plans){
 const map=new Map(),edits=new Map(save.edits||[]),chunks=new Map(),dirty=new Set(),top=new Map();
 let mat=new T.MeshBasicMaterial({map:atlas(),vertexColors:true});
 const get=(x,y,z)=>map.get(key(x,y,z))||0,idx=(x,z)=>Math.floor(x/16)*100+Math.floor(z/16)+50;
 const put=(x,y,z,b)=>{
 let k=key(x,y,z);if(b)map.set(k,b);else map.delete(k)
 };
 let r=rng(50493);
 function tree(x,y,z,leaf=20){
 let n=4+~~(r()*3);
 for(let j=0;j<=n;j++)put(x,y+j,z,19);
 for(let d of [-1,1]){put(x+d,y+n-2,z,19);put(x+2*d,y+n-1,z,19);put(x+1*d,y+n-1,z,19)}
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let l=-1;l<=3;l++){
 let d=Math.hypot(i,j,(l-.4)*1.6)+r()*.89;
 if(d<4.52&&r()>.052&&!get(i+x,y+n+l,j+z))put(x+i,y+n+l,z+j,leaf===20&&r()<.21?14:leaf)
 }
 }
 let decals=new Geo();
 function flowers(x,y,z){
 let b=(...args)=>decals.box(...args),col=['#ff629c','#fff483','#e2a8ff','#fff1e0'][~~(4*r())];
 for(let i=0;i<3;i++){let px=x+r()*.7+.13,pz=z+r()*.7+.13;
 b(px,y+.18,pz,.085,.38,.085,'#2ba761');b(px-.05,y+.14,pz,.2,.17,.1,'#5cbc63');
 if(i===0){b(px,y+.4,pz,.23,.22,.2,col);b(px,y+.51,pz,.08,.08,.08,'#fff7ab')}}
 }
 function island(x,z,rad,base,main=false){
 for(let i=-rad-1;i<=rad+1;i++)for(let j=-rad-1;j<=rad+1;j++){
 let l=Math.hypot(i,j),v=Math.sin(.48*(x+i))+Math.cos(.6*(j+z))+r()*.67;
 if(l>rad+v)continue;
 let t=base+Math.floor(Math.max(0,l/rad-.62)*Math.max(0,v+1.6)*2.8),depth=~~(3+r()*3+(rad-l)*.38);
 for(let y=t-1;y>=base-depth;y--){
 put(x+i,y,z+j,y===t-1?7:y>=t-3?17:r()<.18?15:18)}
 if(l>rad*.62&&r()<.095)flowers(x+i,t,z+j);
 }
 if(!main){tree(x,base,z);for(let i=0;i<2;i++)for(let j=0;j<23;j++)put(x+i,base-j-1,z+rad,24)}
 }
 island(0,0,27,0,true);
 for(let m of plans.slice(1,5))island(m.x,m.z,13,0,true);
 for(let j=0;j<14;j++){let a=TAU*(j+.41)/14,d=65+~~(r()*15);island(~~(Math.cos(a)*d),~~(Math.sin(a)*d),4+~~(r()*6),~~(r()*25-12))}
 function pad(x,z,w,d){
 for(let i=-w;i<=w;i++)for(let j=-d;j<=d;j++){
 let e=Math.abs(i)===w||Math.abs(j)===d;if(Math.abs(i)+Math.abs(j)>w+d-2)continue;
 put(x+i,-1,z+j,e?((i+j)%3===0?26:3):Math.abs(i)===w-1||Math.abs(j)===d-1?14:23);
 put(x+i,0,z+j,0)
 }
 }
 pad(0,0,10,12);
 for(let i=-9;i<=9;i++)for(let j=-11;j<=11;j++){
 if(Math.abs(i)+Math.abs(j)>18)continue;
 let side=Math.abs(i);
 put(i,-1,j,side===9?1:side===8?3:side===0&&(j+13)%5<3?26:Math.abs(j)===10&&side<6&&side%2?1:6)}
 for(let m of plans.slice(1,5)){pad(m.x,m.z,8,6);
 for(let d of [-1,1]){tree(m.x+d*8,0,m.z-7);tree(m.x+10*d,0,m.z+4,21)}}
 for(let d of [-1,1]){
 for(let j=0;j<5;j++)tree((16+~~(r()*4))*d,0,j*7-14,j===2?21:20);
 for(let j=0;j<2;j++)tree((6+8*j)*d,0,-20);
 tree(9*d,0,20);tree(14*d,0,17,21);
 for(let j=-10;j<=10;j+=5){
 for(let k=0;k<2;k++)put(d*11,k,j,6);put(d*11,2,j,9);put(d*11,3,j,2)
 }}
 // Leave the flight path and the viewing angle over the runway clear.
 for(let x=6;x<24;x++)for(let z=8;z<=24;z++)for(let y=0;y<14;y++){
 if([19,20,14,21].includes(get(x,y,z)))put(x,y,z,0)
 }
 // an entrance arch with chimes and a heart-shaped light sign
 function arch(X,Z){
 for(let d of [-1,1]){
 for(let j=0;j<9;j++){put(X+d*5,j,Z,j<2?6:j===6?5:10)}
 for(let i=0;i<3;i++)put(X+d*7,8-i,Z,[6,5,9][i]);
 put(X+8*d,10,Z,6);put(X+7*d,10,Z,6)
 }
 for(let i=-7;i<=7;i++){put(X+i,8,Z,10);put(X+i,9,Z,6);if(Math.abs(i)<7)put(X+i,6,Z,10)}
 for(let [j,s] of ['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'].entries())for(let i=0;i<7;i++)if(s[i]==='x')put(X+i-3,13-j,Z+1,j===1&&i===1?9:2);
 put(X,7,Z,28)
 }
 arch(0,-16);
 for(let j=13;j<=21;j++)for(let i=-3;i<=3;i++)put(i,-1,j,Math.abs(i)===3?1:8);
 for(let m of plans.slice(1,5)){
 let xdir=Math.sign(m.x),zdir=xdir?0:Math.sign(m.z);
 for(let u=22;u<36;u++)for(let v=-2;v<=2;v++){
 let x=xdir?u*xdir:v,z=xdir?v:zdir*u;
 put(x,-1,z,Math.abs(v)===2?3:8);
 if(Math.abs(v)===2){put(x,0,z,6);if(u%4===0)put(x,1,z,9)}
 else for(let j=0;j<=3;j++)put(x,j,z,0)
 }}
 for(let d of [-1,1]){
 let x=6*d,z=42;
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 for(let y=0;y<4;y++)if((Math.abs(i)===2||Math.abs(j)===2)&&!(j===2&&Math.abs(i)<2&&y<3))put(x+i,y,z+j,y===2&&j===0?4:y===0?8:1);
 put(x+i,4,z+j,d>0?3:2)
 }
 for(let v of [-1,1]){
 put(x+v*2,5,z+2,14);put(x+v*2,6,z+2,d>0?3:2);put(x+v,5,z+2,14);put(x+v*2,3,z+2,9)}
 put(x,3,z+2,29)
 }
 // rehearsal pavilion
 for(let x=-5;x<=5;x++)for(let z=18;z<=24;z++){
 for(let j=0;j<7;j++)put(x,j,z,0);
 put(x,-1,z,8);put(x,5,z,6);put(x,6,z,3);
 if((Math.abs(x)===4||z===23)&&z>=19){
 for(let j=0;j<=4;j++)put(x,j,z,z===19||Math.abs(x)===4&&z===23?2:j===2||j===3?4:1)}
 if(Math.abs(x)===5||z===18)put(x,5,z,2)
 }
 for(let i=-3;i<=3;i++)put(i,4,18,i%2?9:28);
 // city towers on distant islands
 for(let j=0;j<48;j++){
 let a=j*TAU/48,d=91+18*r(),x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d),h=1+~~(r()*24),w=3+~~(r()*5);
 let base=r()<.5?'#7752c7':'#5652b2';
 decals.box(x,h*.5-21,z,w,h+42,w,base);decals.box(x,h,z,w+.14,.71,w+.14,'#fa78d2');
 if(r()<.6)decals.box(x,h+1.6,z,w*.67,3,w*.67,'#724dad');
 for(let i=0;i<13;i++)if(r()>.3)decals.box(x,h-2-i*1.72,z,w+.05,.32,w+.05,r()<.5?'#f0abfa':'#63e2f6')
 }
 // Generate extra islands last to keep the original random terrain and old save data stable.
 for(let [j,m] of plans.slice(5).entries()){
 let {x,z,height:h}=m,accent=[2,3,11,32,10,46][j];
 for(let u=-13;u<=13;u++)for(let v=-13;v<=13;v++){
 let radius=Math.hypot(u,v);
 if(radius>13.2+.65*Math.sin(u*2+v*.45))continue;
 for(let k=1;k<=3+Math.floor((13-radius)*.35+r()*1.7);k++) {
 let id=k===1?7:k===2?17:r()<.25?18:15;
 if(k===1&&Math.abs(u)<=9&&Math.abs(v)<=6){
 let edge=Math.abs(u)===9||Math.abs(v)===6;
 id=edge?((u+v)%4===0?26:accent):j===2?44:j===4?6:j===5?23:25
 }
 put(x+u,h-k,z+v,id)
 }
 if(radius>11&&r()<.12)flowers(x+u,h,z+v)
 }
 for(let d of [-1,1]){
 tree(x+8*d,h,z-8,j%2?20:21);
 for(let n=0;n<3;n++)put(x+d*10,h+n,z+2,n===2?9:n===1?accent:6);
 if(h)for(let n=1;n<22;n++)put(x+d*9,h-n,z+10,24)
 }
 }
 decals.mesh(scene);
 for(let [k,id]of edits){if(id)map.set(k,id);else map.delete(k)}
 for(let k of map.keys()){
 let [x,y,z]=coords(k),id=idx(x,z);
 if(!chunks.has(id))chunks.set(id,{data:new Set()});chunks.get(id).data.add(k);
 let a=k>>8;top.set(a,Math.max(y,top.get(a)??-90))
 }
 // exposed surfaces with corner shadows and a pixel texture atlas
 function rebuild(id){
 let ch=chunks.get(id);if(!ch)return;
 if(ch.mesh){ch.mesh.geometry.dispose();scene.remove(ch.mesh)}
 let geo=new Geo(),uv=[];
 for(let k of ch.data){
 let [x,y,z]=coords(k),c=map.get(k);
 if(!c)continue;
 let noise=1+Math.sin(k*447.039)*.034;
 let shade=(top.get(k>>8)>y+1?.85:1)*noise;
 for(let f=0;f<6;f++){
 let k2=k+DEL[f];if(map.has(k2))continue;
 let id=c===7?f===2?7:f===3?17:0:c,u=id%8,v=~~(id/8),axis=f>>1;
 let n=geo.p.length/3,values=[.71,.89,1,.46,.86,.75],lit=values[f]*shade;
 if([9,26,28,32,33,38,39,42,46,48].includes(c))lit=.98;
 for(let j of faces[f]){
 let i=j&1,p=(j>>1)&1,q=j>>2;
 geo.p.push(x+i,y+p,z+q);
 let cu=axis===2?(f===4?i:1-i):axis===0?(f===0?1-q:q):i,cv=axis===1?q:1-p;
 uv.push((u+.024+.952*cu)/8,1-(v+.024+.952*cv)/8);
 let dx=(i?1:-1)*131072,dy=p?1:-1,dz=(q?1:-1)*256,l=axis===0?dy:dx,r=axis===2?dy:dz;
 let count= +map.has(k2+l)+map.has(k2+r)+map.has(k2+l+r);
 let light=lit*(1-count*.088);
 geo.c.push(light*(f===2?1:.94),light*(f===2?.99:.91),light*1.07)
 }
 geo.ind.push(n,n+1,n+2,n,n+2,n+3)
 }
 }
 ch.mesh=geo.mesh(scene,mat);ch.mesh.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 }
 for(let id of chunks.keys())rebuild(id);
 function set(x,y,z,b){
 let k=key(x,y,z),id=idx(x,z),a=k>>8;
 put(x,y,z,b);edits.set(k,b);if(!chunks.has(id))chunks.set(id,{data:new Set()});
 if(b)chunks.get(id).data.add(k);else chunks.get(id).data.delete(k);
 if(b&&y>(top.get(a)??-100))top.set(a,y);
 else if(!b&&y===top.get(a)){let h=y;while(h>-66&&!get(x,h,z))h--;top.set(a,h)}
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)dirty.add(idx(x+i,z+j))
 }
 function flush(){for(let id of dirty)rebuild(id);dirty.clear()}
 return {map,edits,get,set,flush}
}
