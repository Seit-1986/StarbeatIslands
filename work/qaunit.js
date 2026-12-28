import {world as prev,missions as oldPlans} from './before/world'
import {world,missions,blocks,coords,key} from './world'
import {engine} from './engine'
import * as T from 'three'
import assert from 'node:assert/strict'
let all=missions(),old=oldPlans(),scene=new T.Scene(),first=prev(scene,{},old);
assert.equal(blocks.length,49);assert.equal(all.length,11);
let changed=world(scene,{},all);
let clashes=0,positions=[];
for(let [k,id]of first.map)if(changed.map.get(k)!==id){clashes++;if(positions.length<12)positions.push(coords(k))}
console.log('Level comparison',first.map.size,changed.map.size,clashes,positions);
let ids=new Set();
for(let [i,m]of all.entries()){
 if(i<5)assert.deepEqual(old[i].data,m.data);
 let clashes=0;
 for(let [k,id]of m.data){
 assert(!ids.has(k));ids.add(k);
 let a=coords(k);assert.equal(key(...a),k);
 assert(id>0&&id<blocks.length);
 if(changed.map.get(k))clashes++;
 }
 console.log(m.name,m.data.size,'overlap',clashes)
}
let save={hero:1,grey:true,edits:[...old[0].data,...Array.from(old[3].data).slice(0,20),[key(-23,2,7),17]],done:[0],earned:[0],current:3},count=0;
const e=engine({render(){}},{},save,{message(){},hurt(){count++},fx(){},save(){},status(){},block(){return 3}});
assert.equal(e.progress(0),115);assert.equal(e.progress(3),20);
const r=e.battle;
assert(r.info().wait>=60&&r.info().wait<=90);
for(let t=0;t<59;t++)e.render(.05,1);
assert.equal(r.info().total,0);
for(let t=0;t<32;t++)e.render(.05,1);
assert.equal(r.info().total,2);
for(let t=0;t<64;t++)e.render(.1);
assert(count>0);console.log('Hearts',r.info().hearts);
for(let n=1;n<=3;n++){
 if(n!==1)r.spawn();
 console.log(r.info());
 if(n===3)assert(r.info().boss);
 r.hold(true);
 for(let t=0;t<180;t++){
 e.render(.1);
 if(r.info().hits===5)r.special();
 if(!r.info().total)break;
 }
 assert.equal(save.victories,n)
}
r.mode(2);
assert(r.info().wait>=30&&r.info().wait<=50);
r.spawn();assert.equal(r.info().total,4);r.mode(0);
for(let i=0;i<100;i++)e.render(.05,1);
assert.equal(r.info().total,0)
for(let i of [5,6,7,8,9,10,3,1,2,4,0]){
 e.choose(i);e.render(.1);assert(e.state().near);
 let n=e.state().count;
 for(let j=0;j<n;j++){e.helpStart();e.helpStop()}
 e.render(.1);assert.equal(e.state().count,0);
 console.log(all[i].name,e.progress(i),save.at?.slice(0,3));
}
e.persist();assert.equal(save.earned.length,11);assert.equal(new Map(save.edits).get(key(-23,2,7)),17)
console.log('PASS',save.earned,save.edits.length)
