import {paint,rng,TAU,PI} from './blocks'
export function skyline(seed=9,city=true){
return paint(1920,1080,(c,W,H)=>{
 let r=rng(seed),R=(a,b)=>a+r()*(b-a),rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))};
 function grad(y,end,colors){let p=c.createLinearGradient(0,y,0,end);colors.forEach((s,i)=>p.addColorStop(i/(colors.length-1),s));return p}
 function haze(x,y,rad,color){
 let g=c.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');rect(x-rad,y-rad,rad*2,rad*2,g)}
 rect(0,0,W,H,grad(0,H,['#6854d9','#9279f8','#c99dff','#ffb9da','#ffdc99','#ffaaba','#f98ec8','#b977ed','#7365df']));
 haze(1000,460,851,'#ffb3cfad');haze(1010,570,370,'#fff789ea');
 // early evening
 for(let k=0;k<200;k++){
 let x=r()*1920,y=r()*650,s=r()*2.9;
 rect(x,y,s,s,'#fff4e5ac');if(r()>.859){rect(x-2*s,y,s*5,s,'#ffffffaa');rect(x,y-2*s,s,5*s,'#ffffffaa');haze(x,y,13,'#fff2e983')}}
 for(let k=0;k<12;k++){
 let x=r()*1920,y=r()*470;
 c.beginPath();c.moveTo(x,y);c.lineTo(x+170,y-80);c.lineTo(x+12,y);c.closePath();c.fillStyle='#ffcbf234';c.fill()}
 c.beginPath();c.arc(1035,578,95,0,TAU);c.fillStyle='#fffdd4';c.fill();
 haze(1035,574,206,'#fffbddcc');
 function cloud(x,y,w,h,near){
 let p=near?['#ea94dd','#ffa4da','#ffbed6','#ffdbd9','#fff1d7']:['#ffc1bf','#ffd0c7','#ffdbce','#ffe8cb','#fff2c7'];
 let grid=near?10:6;
 let humps=[];for(let i=0;i<10;i++)humps.push([r()*.87+.065,R(.11,.29),R(.19,.89)]);
 let step=Math.floor(w/grid);
 for(let i=0;i<step;i++){
 let n=i/step,ht=Math.max(...humps.map(([m,d,v])=>v*Math.sqrt(Math.max(0,1-((m-n)/d)**2))))*Math.sin(n*PI)**.54;
 let xx=x+i*grid,hh=Math.ceil(ht*h/grid)*grid;
 for(let j=4;j>=0;j--){
 let H=Math.round((hh*(.38+j*.147)+Math.cos(i*.36+j)*grid*.72+j*grid*.63)/grid)*grid;
 if(hh>1)rect(xx,y-H,grid+1,H,p[j])}
 }
 for(let i=0;i<12;i++){
 let xx=x+R(-.12,.96)*w,yy=y-R(0,.27)*h;
 rect(xx,yy,R(21,190),R(3,10),r()>.5?'#ffcdced6':'#fffad696')}
 }
 for(let i=0;i<8;i++)cloud(i*266-145,582+r()*46,320+r()*157,98+r()*186,false);
 cloud(-175,415,740,290,true);cloud(1580,402,690,363,true);cloud(555,528,367,110,true);
 cloud(-188,574,998,203,true);cloud(1190,561,930,216,true);
 for(let j=0;j<90;j++){let x=r()*W,y=470+r()*180;rect(x,y,r()*195,1+r()*5,'#fff6b85d')}
 function ridges(y,height,col,scale){
 for(let x=0;x<W;x+=12){
 let v=TAU*x/W,dh=Math.sin(v*4+scale)*.4+Math.sin(v*10+scale)*.24+Math.cos(v*18)*.14+r()*.115;
 let yy=Math.round((y+dh*height)/10)*10;rect(x,yy,13,H-yy,col)
 }}
 ridges(649,138,'#f793ba',3);ridges(690,194,'#db84c7',1);ridges(750,169,'#bd73cf',7);
 rect(0,548,W,353,grad(548,900,['#ffabbd00','#ffe2d592','#ff9ed7']));
 if(!city)return;
 function tower(x,y,w,pal,i){
 let {a,b,d,l}=pal,fw=Math.ceil(w*.62),q=6+i;
 rect(x,y,w,1080-y,a);rect(x+fw,y,w-fw,1080-y,b);rect(x,y,fw,4,d);
 if(r()>.45){rect(x+w*.16,y-10,w*.6,10,a);rect(x+w*.62,y-10,w*.15,10,b);rect(x+w*.21,y-20,2,12,a)}
 if(r()>.72)rect(x+w*.12,y+6,3,1060-y,l);
 let style=r();
 for(let j=y+10;j<H;j+=q*1.61){
 if(style>.55){if(r()>.41)rect(x+3,j,fw-6,3,r()>.65?l:d)}
 else for(let u=3;u<fw-2;u+=q)if(r()>.3)rect(x+u,j,q*.44,q*.84,r()>.36?d:l)
 for(let u=fw+3;u<w-3;u+=q)if(r()>.45)rect(x+u,j,q*.5,q*.8,r()>.8?l:a)
 }}
 let pals=[
 {a:'#e891cc',b:'#d581ca',d:'#fdadd4',l:'#ffe6b4'},
 {a:'#bc78cc',b:'#ab68c7',d:'#e499ea',l:'#ffcd96'},
 {a:'#8858bd',b:'#7149ac',d:'#b873ed',l:'#ffadd8'},
 {a:'#6643a6',b:'#50328d',d:'#9055d0',l:'#ff86ce'}];
 for(let i=0;i<4;i++){let p=pals[i],y=701+86*i;
 for(let x=-13;x<1920;){let w=18+R(8,29)+i*13;tower(x,y-r()*124,w,p,i);x+=w+r()*8}
 if(i===1){
 let X=1145;
 for(let [w,y,h,s] of [[22,494,259,p.a],[8,494,262,p.b],[45,470,43,p.a],[53,488,16,p.b],[55,485,4,'#ffe7b0'],[32,457,15,p.b],[11,414,45,p.a],[4,371,60,p.b],[6,394,26,'#ff9ea9'],[7,376,6,white()]])rect(X-w/2,y,w,h,s)
 function white(){return '#ffefe3'}
 }}
 rect(0,650,W,430,grad(650,1080,['#f492f000','#ef88eb55','#7154d95e','#49287ddb']));
 haze(1010,614,239,'#ffd7abb3');
})
}
