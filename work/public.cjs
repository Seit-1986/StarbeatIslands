const fs=require('fs'),esbuild=require('esbuild'),{GlobalFonts,createCanvas}=require('@napi-rs/canvas'),sharp=require('sharp');
const dist='../sites/starbeat-islands/dist/';
const standalone=fs.readFileSync('../output/index.html','utf8').replace('Silbergrau wie auf dem Foto','Silbergrau');
fs.writeFileSync(dist+'index.html',standalone);
let mobile=fs.readFileSync('../output/android/index.html','utf8');
mobile=mobile.replace('Dein Spiel für Android','Starbeat für Android').replace('Der Download startet automatisch. Falls nichts passiert, tippe auf den gelben Knopf.','Der Download startet ohne Anmeldung. Falls nichts passiert, tippe auf den gelben Knopf.');
mobile=mobile.replace("function begin(){", "const encoded='"+Buffer.from(standalone).toString('base64')+"';const game=Uint8Array.from(atob(encoded),ch=>ch.charCodeAt(0));link.href=URL.createObjectURL(new Blob([game],{type:'text/html;charset=utf-8'}));function begin(){");
fs.writeFileSync(dist+'android/index.html',mobile);
fs.copyFileSync('../output/qr/index.html',dist+'qr/index.html');
const lib=esbuild.buildSync({stdin:{contents:"export {logo} from './ui'; export {skyline} from './sky'",resolveDir:process.cwd()},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const api={exports:{}};
new Function('module','exports','document',lib)(api,api.exports,{createElement:()=>createCanvas(2,2)});
const {logo,skyline}=api.exports;
GlobalFonts.registerFromPath('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff','Lilita');
async function make(){
 const S=2,size=JSON.parse(fs.readFileSync('matrix-meta.json')).width*8,W=size+104,H=size+274;
 const canvas=createCanvas(W*S,H*S),c=canvas.getContext('2d');c.scale(S,S);
 const sky=skyline(12);
 let sw=sky.height*W/H;c.drawImage(sky,(sky.width-sw)/2,0,sw,sky.height,0,0,W,H);
 const stars=[[9,10,19],[15,14,9],[18,4,11],[82,9,13],[89,13,22],[92,5,8],[4,32,14],[96,53,13],[4,79,20],[96,75,10],[13,94,12],[88,94,17]];
 for(let [x,y,d] of stars){
 c.save();c.translate(x*W/100,y*H/100);c.fillStyle='#fffee2';c.beginPath();
 for(let j=0;j<8;j++){let v=j*Math.PI/4;c.lineTo(Math.cos(v)*d*(j%2?.16:.5),Math.sin(v)*d*(j%2?.23:.67))}c.fill();c.restore()
 }
 let l=logo().replace('<svg ','<svg width="760" height="366" xmlns:xlink="http://www.w3.org/1999/xlink" ').replaceAll(' href="',' xlink:href="').replaceAll('x2="0" y2="1"','x2="0%" y2="100%"');
 let art=await sharp(Buffer.from(l)).resize(680).png().toBuffer();
 const {loadImage}=require('@napi-rs/canvas');
 let lg=await loadImage(art);c.drawImage(lg,W/2-170,9,340,lg.height/2);
 function rounded(x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
 let start=190;
 rounded(46,start-6,size+12,size+18,31,'#46136e');rounded(52,start,size,size,25,'#ffffff');
 const svg=fs.readFileSync('matrix.svg','utf8');
 const qr=await sharp(Buffer.from(svg),{density:288}).resize(size*2,size*2,{kernel:'nearest'}).png().toBuffer();
 c.save();c.beginPath();c.roundRect(52,start,size,size,25);c.clip();c.drawImage(await loadImage(qr),52,start,size,size);c.restore();
 c.font='32px Lilita, "DejaVu Sans"';c.textAlign='center';c.lineJoin='round';c.lineWidth=7;c.fillStyle='#fff';c.strokeStyle='#46136e';
 let title='Android · Ohne Anmeldung';
 c.strokeText(title,W/2,H-23,W-64);c.fillText(title,W/2,H-24,W-64);
 fs.writeFileSync(dist+'qr/Starbeat-QR.png',canvas.toBuffer('image/png'));
 fs.writeFileSync('public-small.png',await sharp(canvas.toBuffer('image/png')).resize(W,H).png().toBuffer())
}
make()
