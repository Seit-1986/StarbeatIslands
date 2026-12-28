let engine,vol,music=false,tick=0;
export function sound(on){
 if(on&&!engine)try{engine=new (window.AudioContext||window.webkitAudioContext)();vol=engine.createGain();vol.connect(engine.destination)}catch{}
 if(!engine)return;
 if(on)engine.resume().catch(()=>{});
 vol.gain.value=on?.26:0
}
function note(freq,dur=.15,delay=0,amp=.32,type='sine',end=null){
 if(!engine||!vol.gain.value)return;
 let t=engine.currentTime+delay,osc=engine.createOscillator(),gain=engine.createGain();
 osc.type=type;osc.connect(gain);gain.connect(vol);osc.frequency.value=freq;
 if(end)osc.frequency.exponentialRampToValueAtTime(end,t+dur*.91);
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(amp,t+.011);gain.gain.exponentialRampToValueAtTime(.0001,t+dur);
 osc.start(t);osc.stop(t+dur+.02)
}
export function fx(which){
 if(which==='win'||which==='start'){[392,494,587,784,988,1175].slice(0,which==='win'?6:4).forEach((n,j)=>note(n,.52,j*.079,.42,'triangle'));return}
 if(which==='cat'){note(630,.15,0,.4,'triangle',870);note(870,.31,.095,.34,'triangle',502);return}
 if(which==='build'){note(243,.128,0,.48,'triangle',123);note(690+Math.random()*180,.16,.023,.24);return}
 if(which==='del'){note(135,.2,0,.47,'square',54);return}
 if(which==='swing'||which==='hit'){note(390,.27,0,.19,'sawtooth',52);return}
 if(which==='jump'){note(222,.21,0,.23,'triangle',515);return}
 if(which==='danger'){[220,165,110].forEach((n,j)=>note(n,.54,j*.13,.21,'sawtooth'));return}
 note(750,.13);note(1080,.18,.07,.29)
}
export function tune(on){music=on}
setInterval(()=>{
 if(!music||!engine||!vol.gain.value||document.hidden)return;
 let bar=Math.floor(tick/16)%4,step=tick%16;
 let chord=[[196,247,294,370],[165,196,247,294],[131,165,196,247],[147,185,220,294]][bar];
 if(step%4===0)note(133,.27,0,.45,'sine',41);
 if([0,3,6,9,12,14].includes(step))note(chord[0]/2,.29,0,.32,'triangle');
 if(step%4===2)chord.slice(1).forEach(n=>note(n,.39,0,.12,'triangle'));
 let seq=[2,0,-1,1,-1,2,-1,-1,3,-1,2,-1,1,2,-1,-1];
 if(seq[step]>=0)note(chord[(seq[step]+Math.floor(tick/64))%4]*2,.51,0,.13);
 tick=(tick+1)%256
},142)
