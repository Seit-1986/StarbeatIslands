import * as T from 'three';
export const PI=Math.PI, TAU=2*PI, clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
export function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
export function group(par,x=0,y=0,z=0){let obj=new T.Group();obj.position.set(x,y,z);par?.add(obj);return obj}
export function dispose(o){o.traverse(s=>{if(s.geometry)s.geometry.dispose();if(s.material&&s.material!==solid)s.material.dispose()});o.removeFromParent()}
const colors=new Map();
export function rgb(c){if(Array.isArray(c))return c;if(!colors.has(c)){let a=parseInt(c.replace('#',''),16);colors.set(c,[a>>16,(a>>8)&255,a&255])}return colors.get(c)}
export function mix(a,b,x){a=rgb(a);b=rgb(b);return a.map((v,i)=>v+(b[i]-v)*x)}
const lut=Array.from({length:256},(_,i)=>T.ColorManagement.colorSpaceToWorking(new T.Color(i/255,0,0),T.SRGBColorSpace).r);
export const solid=new T.MeshBasicMaterial({vertexColors:true,side:T.FrontSide});
const faces=[[1,3,7,5],[4,6,2,0],[6,7,3,2],[0,1,5,4],[4,5,7,6],[1,0,2,3]];
export const normals=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const hues=[[64,24,112],[255,166,224],[255,244,251],[46,12,95],[255,166,203],[113,49,169]];
export class Geo{
 constructor(){this.p=[];this.c=[];this.ind=[];this.tint=0;this.tintColor='#f6a4ed';this.shade=1}
 quad(pts,col,light){
 let n=this.p.length/3, a=rgb(col);
 for(let i=0;i<4;i++){this.p.push(...pts[i]);let v=light?light[i]:1;
 for(let j=0;j<3;j++)this.c.push(lut[clamp(Math.round(a[j]*v),0,255)])}
 this.ind.push(n,n+1,n+2,n,n+2,n+3)}
 box(x,y,z,w,h,d,c,opts=0){
 const X=x-w/2,Y=y-h/2,Z=z-d/2,W=x+w/2,H=y+h/2,D=z+d/2,cs=rgb(c),tt=this.tint,tc=rgb(this.tintColor);
 for(let f=0;f<6;f++){
 if(opts.mask&(1<<f))continue;
 const tone=opts.flat?0:([.33,.115,.24,.49,.015,.25][f]*this.shade);
 let fc=opts[f]?rgb(opts[f]):cs;
 let a=fc.map((v,i)=>(v+(hues[f][i]-v)*tone)*(1-tt)+tc[i]*tt);
 let n=this.p.length/3;
 for(let k of faces[f]){
 this.p.push(k&1?W:X,k&2?H:Y,k&4?D:Z);
 let l=opts.ao?opts.ao(f,k):opts.flat?1:k&2?1:.966;
 for(let j=0;j<3;j++)this.c.push(lut[clamp(Math.round(a[j]*l),0,255)])
 }
 this.ind.push(n,n+1,n+2,n,n+2,n+3)
 } return this}
 mesh(parent,mat=solid){
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.ind);
 let m=new T.Mesh(g,mat);parent?.add(m);return m
 }
}
export function plane(tex,w,h,opacity=1){
 let mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,opacity,depthWrite:false}));return mesh
}
export function paint(w,h,draw){
 let can=document.createElement('canvas');can.width=w;can.height=h;draw(can.getContext('2d'),w,h);return can}
export function texture(can){let t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;return t}
export const glowTex=texture(paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.31,'#ffffffaa');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)}))
export function spot(parent,x,y,z,w,h,color,opacity=.55,flat=true){let q=plane(glowTex,w,h,opacity);q.material.color.set(color);q.position.set(x,y,z);if(flat)q.rotation.x=-PI/2;else q.material.blending=T.AdditiveBlending;parent.add(q);return q}
export function pixel(g,x,y,z,s,rows,pal,depth=.12){
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){
 if(pal[row[i]])g.box(x+(i-(row.length-1)/2)*s,y+((rows.length-1)/2-j)*s,z,s+.002,s+.002,depth,pal[row[i]],{flat:true})}})
}
export const star=['...y...','...y...','yywwwyy','.ywwyy.','..yyy..','.yy.yy.','.y...y.'];
export const heart=['.pp.pp.','pwwpppp','pwppppp','ppppppp','.ppppp.','..ppp..','...p...'];
