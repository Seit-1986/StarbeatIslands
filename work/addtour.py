p='world.js';s=open(p).read()
s="import {newMaterials,pattern,encore} from './tour'\n"+s
s=s.replace("['Nachtblau','#24234b']","['Nachtblau','#24234b'],...newMaterials")
s=s.replace('x,z,view){','x,z,view,height=0){').replace('key(x+i,j,z+k)','key(x+i,j+height,z+k)').replace('return [jet,stage,gate,mic,hut]','return [jet,stage,gate,mic,hut,...encore(plan)]')
s=s.replace('function atlas(){','let art;\nexport function tiles(){\n if(art)return art;').replace(" let m=texture(can);"," return art=can\n}\nfunction atlas(){\n let m=texture(tiles());")
s=s.replace(" if(!raw){"," if(i>=32)pattern(i,px);\n if(!raw){")
s=s.replace('plans.slice(1)','plans.slice(1,5)').replace('[9,26,28].includes','[9,26,28,32,33,38,39,42,46,48].includes')
s=s.replace(' decals.mesh(scene);', ''' // Generate extra islands last to keep the original random terrain and old save data stable.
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
 decals.mesh(scene);''')
open(p,'w').write(s)
