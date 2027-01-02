import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {buildPage,options} from '../../../Config/spiel.js';
import {createRequire} from 'node:module';
const requireConfig=createRequire(new URL('../../../Config/package.json',import.meta.url));
const {buildSync}=requireConfig('esbuild');
const front=fileURLToPath(new URL('../../Frontend/',import.meta.url));
function load(module){
  const text=buildSync({...options,entryPoints:[front+module+'.ts'],platform:'node',format:'cjs'}).outputFiles[0].text;
  const exports={};new Function('exports','module',text)(exports,exports);return exports.exports;
}
test('Statische Spielseite entspricht dem Build und nutzt dasselbe Katzensymbol wie der Einstieg',()=>{
  const html=fs.readFileSync(front+'index.html','utf8');assert.equal(html,buildPage());
  const icon=fs.readFileSync(front+'../../Assets/StarbeatIslands/rumi-katze.svg').toString('base64');
  const root=fs.readFileSync(front+'../../index.html','utf8');
  assert.match(root,/<link rel="icon"[^>]+href="Assets\/StarbeatIslands\/rumi-katze\.svg"/);
  assert.ok(html.includes('<link rel="icon" href="data:image/svg+xml;base64,'+icon+'"'));assert.match(fs.readFileSync(front+'../../index.html','utf8'),/url=Code\/Frontend\/index.html/);
});
test('Freigabe enthält eine QR-Matrix mit Ruhezone für die direkte Spieladresse',()=>{
  const {qrSvg,sharePanel,VERSION,LIVE_URL}=load('sharing');assert.equal(VERSION,'1.002');assert.equal(LIVE_URL,'https://seit-1986.github.io/StarbeatIslands/');
  const svg=qrSvg();const panel=sharePanel();assert.ok(panel.includes(encodeURIComponent(svg)));assert.ok(panel.includes(`href="${LIVE_URL}"`));assert.match(svg,/viewBox="-4 -4 41 41"/);assert.match(svg,/M0 0h1v1h-1zM1 0h1v1h-1z/);
});
test('Alle 29 Baupläne sind ohne Grafiksystem nutzbar; Blockschlüssel bleiben kompatibel',()=>{
  const {blocks,missions,coords,key}=load('state/plans');const plans=missions(),used=new Set();assert.equal(blocks.length,49);assert.equal(plans.length,29);assert.equal(plans[0].data.size,115);
  for(const plan of plans)for(const [k,id] of plan.data){assert.equal(key(...coords(k)),k);assert.ok(id>0&&id<blocks.length);assert.ok(!used.has(k));used.add(k)}
});
test('Gespeicherte Bauwerke, Missionsfortschritt und Wellen überstehen den Einstieg',()=>{
  const {missions,key}=load('state/plans');const plans=missions(),own=key(-23,2,7);
  globalThis.innerWidth=1280;globalThis.innerHeight=800;
  globalThis.document={addEventListener(){},createElement(){return {getContext(){return {fillRect(){},save(){},restore(){},translate(){},createRadialGradient(){return {addColorStop(){}}}}}}}};
  try {
    const {engine}=load('engine');
    const save={at:[4.5,1,7,0,0,true],hero:1,grey:true,edits:[...plans[0].data,...Array.from(plans[3].data).slice(0,20),[own,17]],done:[0],earned:[0],current:3};
    const game=engine({render(scene){
      const dome=scene.children.find(o=>o.material?.uniforms?.clock);assert.ok(dome.material.uniforms.clock.value>0);
      const grass=scene.children.find(o=>o.material&&Object.hasOwn(o.material,'onBeforeCompile'));
      const shader={uniforms:{},vertexShader:'#include <begin_vertex>'};grass.material.onBeforeCompile(shader);
      assert.equal(shader.uniforms.wind.value,dome.material.uniforms.clock.value);assert.match(shader.vertexShader,/transformed.x/);
    }},{},save,{message(){},hurt(){},fx(){},save(){},status(){},block(){return 3}});
    game.keys.add('KeyW');game.render(.2);game.persist();assert.ok(save.at[2]<7&&save.at[2]>=6.32);game.release();
    assert.equal(game.progress(0),115);assert.equal(game.progress(3),20);
    game.battle.mode(2);game.battle.spawn();assert.equal(game.battle.info().total,3);
    game.battle.mode(0);assert.equal(game.battle.info().total,0);
    game.choose(5);game.render(.05);assert.ok(game.state().near);game.helpStart();game.helpStop();game.persist();
    assert.equal(game.progress(5),1);
    const id=11,m=plans[id];game.choose(id);
    let assembly; const timer=globalThis.setInterval;try{globalThis.setInterval=()=>0;({assembly}=load('extras'))}finally{globalThis.setInterval=timer}game.state().plans.forEach(m=>m.icon='Vorschau');
    const menu=assembly(game,game.state());for(let i=0;i<plans.length;i++)assert.ok(menu.includes(`data-mission="${i}"`));
    for(let level=1;level<=3;level++){
      for(let j=0;j<m.data.size;j++){
        assert.equal(game.state().level,level);assert.equal(game.state().progress,j);
        game.helpStart();game.helpStop();
      }
      assert.equal(game.state().current,id);
      assert.equal(game.state().progress,level===3?m.data.size:0);
    }
    assert.ok(game.state().done.has(id));game.persist();assert.equal(save.levels[id],3);
    assert.equal(new Map(save.edits).get(own),17);
  } finally {delete globalThis.document;delete globalThis.innerWidth;delete globalThis.innerHeight;}
});

test('Nur ein vollständiger Bauplan schaltet ein Folgelevel frei',()=>{
 const {nextLevel,LAST_LEVEL}=load('state/levels');
 for(let level=1;level<=LAST_LEVEL;level++){
 assert.equal(nextLevel(level,1),level);
 assert.equal(nextLevel(level,0),Math.min(level+1,LAST_LEVEL));
 }
});
