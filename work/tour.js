import {paint,mix,rgb} from './blocks'
export const newMaterials=[
 ['Neonpink','#fb2387'],['Neonblau','#27baf6'],['Smaragd','#158b7b'],['Samtrot','#b32351'],
 ['Lautsprecher','#282043'],['Schallplatte','#503965'],['Equalizer','#14193d'],['Musiknote','#5c34a4'],
 ['Regenbogen','#ff83b0'],['Tigerpfote','#2981ef'],['Mondlicht','#4137a5'],['Kirschblume','#ff82ac'],
 ['Vanilleholz','#f5cd96'],['Silberstein','#a3accc'],['Kristall','#80ebff'],['Sonnenuntergang','#fe7e68'],['Blitz','#6829a0']
];
export function pattern(i,px){
 const c='#fffad5',b='#191332',p='#ff52ad',y='#ffda47',a='#67faff';
 const matrix=(rows,col)=>rows.forEach((s,j)=>[...s].forEach((z,k)=>{if(col[z])px(k*2,j*2,2,2,col[z])}));
 function disc(x,z,r,col){for(let j=0;j<16;j++)for(let k=0;k<16;k++)if((j-x)**2+(k-z)**2<r*r)px(j,k,1,1,col)}
 if(i===32||i===33){px(0,4,16,8,i===32?'#b4167e':'#065cb3');px(0,5,16,6,i===32?'#fd59af':'#45edff');px(0,7,16,2,'#fff5ff')}
 if(i===34||i===35){for(let j=0;j<4;j++){px(0,j*4,16,.7,'#170c3b63');px(2+j%2*8,j*4,.7,4,'#170c3b63')}}
 if(i===36||i===37){[7.4,6.42,5.6,4.55,3.8,2.4,1].forEach((r,j)=>disc(7.5,7.5,r,[b,i===36?'#abaacf':'#7a73ab','#222144','#473c6a',b,i===37?p:a,'#fff3d4'][j]));if(i===36)for(let x of [1,14])for(let z of [1,14])px(x,z,1,1,c)}
 if(i===38)for(let [n,h] of [2,4,6,3,5].entries())for(let j=0;j<h;j++)px(1+3*n,13-2*j,2,1.52,[a,'#61efb3','#96ed7c',y,'#ff7677',p][j]);
 if(i===39)matrix(['........','..xxxxX.','..x...x.','..x...x.','..x..xx.','.xx..xx.','.xx.....','........'],{x:a,X:c});
 if(i===40)for(let [j,col] of [p,'#ff926b',y,'#5be49f','#49c9ff','#a17bf7'].entries())px(0,16*j/6,16,3,col);
 if(i===41)matrix(['........','..x..x..','..x..x..','.x....x.','...xx...','..xxxx..','..xxxx..','........'],{x:c});
 if(i===42){disc(7,8,6,y);disc(9.8,5.8,5.5,'#4137a5');px(11,4,3,1,c);px(12,3,1,3,c)}
 if(i===43)matrix(['...xx...','..xxxx..','.xxxxxx.','xxxyyxxx','xxxyyxxx','.xxxxxx.','..xxxx..','...xx...'],{x:'#ffedf2',y:'#ffb022'});
 if(i===44||i===45)for(let j=0;j<3;j++){px(0,5*j,16,.65,'#35274442');px(j%2*9+1,5*j,.6,5,'#35274442');px(0,5*j+.8,16,.3,'#fff6d85b')}
 if(i===46)matrix(['...ww...','..wwaa..','.wwaaab.','wwaaaabb','waaaabbb','.aaabbb.','..abbb..','...bb...'],{w:c,a:'#44d1ff',b:'#7a7dea'});
 if(i===47)for(let [j,col]of ['#8c47b9','#d760b4','#fc7282','#ff9477','#ffcf7e'].entries())px(0,j*3,16,4,col);
 if(i===48)matrix(['....xx..','...xx...','..xx....','.xxxxxx.','....xx..','...xx...','..xx....','..x.....'],{x:y});
}
export function encore(plan){
 let projects=[];
 function project(name,desc,x,z,view,height=0,focus=4){
 let m=plan(name,desc,x,z,view,height);m.height=height;m.focus=focus;projects.push(m);return m.add
 }
 let a=project('Tourbus','Schicke die Band mit dem Nachtbus auf Tour.',32,32,[.62,.31,18],0,2.7);
 for(let x=-6;x<=6;x++)for(let z=-2;z<=2;z++){
 if(Math.abs(x)!==6&&Math.abs(z)!==2){a(x,1,z,45);a(x,5,z,1);continue}
 if(z===2&&x===4)continue;
 for(let h=1;h<=5;h++){
 let wheel=h===1&&Math.abs(x)===4;
 let id=wheel?36:h===1?6:h===2?32:h===5?1:Math.abs(x)===6||x%3?30:14;
 if(Math.abs(z)===2&&h===2&&x===0)id=29;
 if(x===6&&h===2&&Math.abs(z)===1)id=9;
 a(x,h,z,id)
 }}
 for(let d of [-1,1]){
 for(let x of [-4,4])a(x,0,2*d,31);
 a(4,5,d*2,1);a(6,4,d*3,6);a(-6,2,d,10);a(-6,5,d,5);
 for(let x=-3;x<=3;x++)a(x,5,d,3)
 }
 a(4,0,2,45);a(4,0,3,45);a(6,2,0,28);a(0,6,0,39);
 a=project('Katzenkopfhörer','Baue riesige Kopfhörer mit leuchtenden Katzenohren.',-32,-32,[-.27,.23,20],0,5.8);
 for(let d of [-1,1]){
 for(let x=3;x<=6;x++)for(let y=0;y<6;y++)for(let z=-1;z<=1;z++){
 if((x===3||x===6)&&(y===0||y===5))continue;
 a(d*x,y,z,x===3?6:x===6?32:z===1&&y===2?41:14)
 }
 for(let y=4;y<9;y++){a(d*6,y,0,6);a(d*5,y,0,3)}
 for(let j=0;j<3;j++){a(d*(5-j),9+j,0,6);a(d*(4-j),9+j,0,3)}
 for(let x=3;x<=6;x++)for(let j=0;j<=x-3;j++)a(x*d,10+j,0,j===x-3||x===6?2:14);
 a(d*6,9,0,2);a(d*5,10,1,9);a(d*4,3,1,41)
 }
 for(let x=-2;x<=2;x++){a(x,11,0,6);a(x,10,0,3)}
 a=project('Bubble-Tea-Café','Baue eine Teebar mit Markise und Riesenbecher.',-32,32,[.32,.27,20],0,5.2);
 for(let x=-5;x<=5;x++)for(let z=-3;z<=3;z++){
 let wall=Math.abs(x)===5;
 for(let h=0;h<5;h++){
 if(z===-3||wall&&(z===3||z===-2))a(x,h,z,h===0?44:h===4?34:z===-3?11:1);
 else if(z===2&&h<2&&x!==-4)a(x,h,z,h===1?44:Math.abs(x)%2?43:2);
 }
 if(Math.abs(x)<5||Math.abs(z)<3)a(x,5,z,14)
 }
 for(let x=-5;x<=5;x++){a(x,5,3,x%2?1:2);a(x,4,4,x%2?1:2)}
 for(let y=6;y<11;y++)for(let x=-2;x<=2;x++)if(y>7||Math.abs(x)<2)a(x,y,0,y===10?1:y<8?(x+y)%2?6:44:47);
 a(0,8,1,29);a(1,11,0,27);a(1,12,0,27);a(2,13,0,27);
 for(let d of [-1,1]){a(d*3,2,2,43);a(d*4,3,-2,39)}
 a=project('Riesenrad','Setze acht bunte Gondeln an das Rad.',32,-32,[.21,.18,25],0,8);
 for(let x=-6;x<=6;x++)for(let z=-1;z<=1;z++)a(x,0,z,x%2?6:33);
 for(let d of [-1,1])for(let y=1;y<=8;y++)for(let z of [1,-1])a(d*Math.round((8-y)*.57),y,z,45);
 for(let j=0;j<8;j++){
 let t=j*Math.PI/4;
 for(let k=1;k<=7;k++)a(Math.round(Math.sin(t)*k),8+Math.round(Math.cos(t)*k),0,j%2?25:1);
 for(let k=0;k<15;k++){let v=t+k*Math.PI/60;a(Math.round(Math.sin(v)*7),8+Math.round(Math.cos(v)*7),0,j%2?33:32)}
 let x=Math.round(Math.sin(t)*7),y=8+Math.round(Math.cos(t)*7);
 for(let i=-1;i<=1;i++){a(x+i,y,1,[2,4,5,11,10,3,27,13][j]);a(x+i,y+2,1,1)}
 a(x-1,y+1,1,30);a(x+1,y+1,1,30)
 }
 a(0,8,2,28);a(0,8,1,5);
 a=project('Blitzgitarre','Stimme eine E-Gitarre aus Neonblöcken.',-72,20,[-.27,.24,21],22,6);
 for(let [j,r] of ['....aaa..','...aaab..','...baa...','....aa...','....aa...','....aa...','....aa...','.r..aa.r.','.rr.aa.rr','.rrrrrrr.','..rrbrr..','.rrrbrrr.','rrrrrrrrr','rrrrrrrrr','.rrrrrrr.','..rrrrr..'].entries()){
 for(let [i,c] of [...r].entries())if(c!=='.'){
 a(i-4,15-j,0,c==='r'?10:c==='a'?6:5);
 if(c==='r')a(i-4,15-j,-1,35)
 }}
 for(let y=2;y<=13;y++)a(0,y,1,y===3?48:y<6?1:45);
 for(let d of [-1,1]){a(d*2,4,1,26);a(d*6,0,0,36);a(d*6,1,0,36);a(d*6,2,0,38);a(d*6,3,0,39)}
 a=project('Kristallschloss','Baue drei Türme und ein Tor für die Königin.',72,-20,[-.43,.27,24],22,6);
 for(let i=-3;i<=3;i++)for(let y=0;y<=5;y++)if(Math.abs(i)>1||y>3)a(i,y,2,y===5?3:25);
 for(let i of [-2,0,2])a(i,6,2,i===0?28:46);
 for(let x of [-5,0,5]){
 let h=x===0?11:7,z=x===0?-2:2;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 for(let y=0;y<h;y++)if(Math.abs(i)+Math.abs(j)>0)a(i+x,y,z+j,j===1&&i===0&&(y===h-2||y===h-3)?33:y%4===0?3:1);
 a(i+x,h,z+j,46);a(i+x,h+1,z+j,12)
 }
 a(x,h+2,z,12);a(x,h+3,z,5);a(x,h+4,z,28)
 }
 for(let d of [-1,1])for(let z=-2;z<=1;z++)a(d*4,0,z,45);
 return projects
}
// An isometric thumbnail drawn from the actual building plan.
export function miniature(project,materials,coords){
 let pts=[...project.data].map(([k,id])=>{
 let [x,y,z]=coords(k);x-=project.x;y-=project.height||0;z-=project.z;
 return {h:x*.48+z*.88+y*.37,u:x*.88-z*.48,v:.35*(x*.48+z*.88)-y,id}
 }).sort((a,b)=>a.h-b.h);
 let xs=pts.map(p=>p.u),ys=pts.map(p=>p.v),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 return paint(184,132,c=>{
 let s=Math.min(172/(w+1.6),124/(h+1.8));c.translate(92,66);c.scale(s,s);c.translate(-x-w/2,-y-h/2);c.lineJoin='round';c.lineWidth=.04;
 for(let {u,v,id}of pts){
 c.save();c.translate(u,v);
 for(let [face,a] of [[[0,1,2,3],.22],[[1,2,5,4],0],[[2,3,6,5],-.29]]){
 c.fillStyle=c.strokeStyle='rgb('+mix(materials[id][1],a>0?'#ffffff':'#321752',Math.abs(a)).join(',')+')';
 c.beginPath();for(let i of face)c.lineTo(...[[-.20,-.74],[-.68,-.43],[.20,-.26],[.68,-.57],[-.68,.57],[.20,.74],[.68,.43]][i]);c.closePath();c.fill();c.stroke()
 }c.restore()
 }
 }).toDataURL()
}
