import {Geo,group,pixel,star,spot,PI} from './blocks'
export function tiger(par,grey=false){
 const root=group(par),body=group(root),head=group(body,0,9,5);
 let base=grey?'#9895a8':'#3299fa',dark=grey?'#625f7d':'#1b3995',mid=grey?'#74738f':'#2660c9',light=grey?'#c3bace':'#7ee5ff',white='#fff6ed',black='#17112b',pink='#ff8da8',amber='#ffb238',gold='#ffd454';
 let g=new Geo(),b=(...p)=>g.box(...p),eyes=[],ears=[],paws=[],tail=[];
 b(0,6,-.4,9,7.66,13,base);b(0,6.35,-1,8.35,8.16,11,base);
 b(0,4,.9,8.16,4.6,10,light);
 for(let j=0;j<3;j++){
 b(0,9.95,j*3.1-4.9,8.69,.99,1.35,dark);
 for(let d of [-1,1])b(d*4.29,8.44,j*3.1-4.9,1,3.83-(j%2),1.31,dark)}
 b(0,5.75,4.78,9.62,1.39,3.51,'#fe527b');b(0,4.7,6.72,2.1,2.04,.83,gold);
 b(0,4.84,7.2,.92,.61,.27,'#fffcc1');g.mesh(body);g=new Geo();
 b(0,3.21,0,13,9.34,10,base);b(0,2.2,0,14.01,5.76,9.41,base);b(0,7,0,11.1,2.86,8.98,base);
 b(0,6.91,5,1.35,2.07,.26,dark);b(0,8.28,.6,1.35,.72,8.28,dark);
 b(0,-.8,2.81,8.92,2.39,5.15,white);
 for(let d of [-1,1]){
 b(d*2.39,7.22,5,1.18,1.37,.35,dark);b(d*2.39,8.31,.09,1.18,.74,8.99,dark);
 b(d*5.91,3.86,4.81,2.06,1.11,1.1,dark);b(d*6.41,4.05,0,1.56,1,8.99,dark);
 b(d*6.25,1.85,4.71,2.18,1.12,1.21,dark);b(d*6.4,1.84,0,1.65,1.18,9.02,dark);
 b(d*4.91,.39,4.21,3.61,2.16,2.22,light);
 b(d*1.83,.12,5.03,4.1,2.2,2.15,white);
 b(d*4.29,1.01,5.56,2,1.07,.77,white);
 b(d*4.84,1.2,6.13,1.49,.62,.18,pink);
 for(let j=0;j<2;j++){b(d*(5.8+j*.71),.58-j*.92,6.2,4.95,.205,.28,white);b(d*2.43,.68-j*.85,6.17,.33,.32,.15,mid)}
 b(d*.72,-.61,6.21,1.34,.32,.24,black);b(d*1.49,-.41,6.21,.38,.43,.24,black)
 }
 b(0,-.17,6.3,.32,.84,.42,black);b(0,.66,6.45,1.76,.92,.95,'#70304f');b(0,.94,6.98,1.37,.51,.23,pink);
 g.mesh(head);
 for(let d of [-1,1]){
 let ear=group(head,4.69*d,7.18,-.43);ears.push(ear);g=new Geo();
 b(0,.94,0,4.33,2.71,3.5,mid);b(.48*d,2.89,0,3.36,1.68,3,mid);b(d,4,0,2.25,1.1,2.25,dark);
 b(0,1.16,1.79,2.96,2.08,.46,pink);b(d*.47,2.59,1.56,1.99,1.12,.28,'#ffc1ca');g.mesh(ear);
 let eye=group(head,3.1*d,3.46,5.11);eyes.push(eye);g=new Geo();
 b(0,0,0,3.62,3.57,.57,black);b(0,-.04,.35,3.18,2.95,.28,amber);
 b(0,-1.23,.57,2.72,.63,.24,'#ffec6e');b(-.11,0,.62,1.49,2.81,.42,black);
 b(-.72,.78,.9,.95,1.03,.22,white);b(.63,-.44,.95,.44,.49,.21,white);
 b(.51*d,1.85,0,2.8,.52,.33,dark);g.mesh(eye);eye.rotation.z=.093*d;
 for(let j of [-1,1]){
 let paw=group(root,2.61*d,4.34,4.32*j);paws.push(paw);g=new Geo();
 b(0,-1.21,0,3.31,4.34,3.51,base);b(0,-1.57,0,3.44,.76,3.61,mid);
 b(0,-3.39,.38,3.54,1.96,4.1,white);g.mesh(paw)}
 }
 let prev=body;for(let i=0;i<8;i++){
 let part=group(prev,i===0?1:0,i===0?5.8:1.75,i===0?-5.75:0);tail.push(part);prev=part;
 g=new Geo();b(0,.72,0,2.26,2.36,2.19,i===7?white:i%2?dark:base);g.mesh(part)}
 const pose=(t,moving=0,purr=0)=>{
 let a=Math.sin(t*2.25);
 body.position.y=a*.13+Math.abs(Math.sin(t*9.5))*.46*moving;
 head.rotation.y=.138*Math.sin(t*1.58);head.rotation.z=.06+.07*Math.sin(t*.86)+purr*.21;head.rotation.x=.037*a-.13-.29*purr;
 ears.forEach((v,i)=>v.rotation.z=(i?1:-1)*(-.115+.28*Math.pow(Math.max(Math.sin(t*2+i),0),18)));
 eyes.forEach(e=>e.scale.y=1-.94*Math.max(Math.pow(Math.max(0,Math.sin(t*1.56)),100),purr));
 paws.forEach((v,i)=>v.rotation.x=([0,3].includes(i)?1:-1)*moving*Math.cos(t*9.5)*.51);
 tail.forEach((v,i)=>{v.rotation.x=[-1.42,.09,.26,.4,.32,.38,.24,.31][i]+Math.sin(t*2.96-i*.41)*.074;v.rotation.z=(i===0?-.63:-.038)+.21*Math.sin(t*2.19-i*.4)})
 };
 pose(0);
 return {root,pose}
}
