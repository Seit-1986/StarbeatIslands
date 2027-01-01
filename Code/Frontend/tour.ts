import {paint,mix,rgb} from './blocks'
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
