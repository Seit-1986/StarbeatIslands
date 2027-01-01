import {gallery} from "./gallery"
export const newMaterials=[
 ['Neonpink','#fb2387'],['Neonblau','#27baf6'],['Smaragd','#158b7b'],['Samtrot','#b32351'],
 ['Lautsprecher','#282043'],['Schallplatte','#503965'],['Equalizer','#14193d'],['Musiknote','#5c34a4'],
 ['Regenbogen','#ff83b0'],['Tigerpfote','#2981ef'],['Mondlicht','#4137a5'],['Kirschblume','#ff82ac'],
 ['Vanilleholz','#f5cd96'],['Silberstein','#a3accc'],['Kristall','#80ebff'],['Sonnenuntergang','#fe7e68'],['Blitz','#6829a0']
];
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
export const blocks=[
 ['Luft','#ffffff'],['Perlmutt','#fff3ff'],['Pink','#ff459e'],['Flieder','#a36bfa'],['Eisblau','#4bdef7'],['Gold','#ffbf28'],['Mitternacht','#332558'],['Gras','#83d66e'],['Holz','#df955c'],['Sternenlicht','#fff5a2'],['Kirsche','#ec3a5a'],['Mint','#59efbb'],['Saphir','#5371eb'],['Koralle','#ff8d6e'],['Rosa','#ffaad6'],['Lavastein','#624272'],['Sand','#ffe295'],['Erde','#a36060'],['Fels','#827995'],['Stamm','#783e54'],['Kirschblüten','#ff86bc'],['Blätter','#42aa74'],['Ziegel','#c9546a'],['Wolke','#bfc4eb'],['Wasser','#309ded'],['Lavendel','#d8bcff'],['Lichtleiste','#fffbd0'],['Türkis','#179fb0'],['Stern','#ffbf2f'],['Herz','#843486'],['Azurglas','#9decff'],['Nachtblau','#24234b'],...newMaterials
];
export const key=(x,y,z)=>((x+180)*512+z+180)*256+y+72;
export function coords(k){return [(k>>17)-180,(k&255)-72,((k>>8)&511)-180]}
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
 return [jet,stage,gate,mic,hut,...encore(plan),...gallery(plan)]
}
