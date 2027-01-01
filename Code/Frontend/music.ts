// Original arrangements. Each phrase is a set of pitches and note lengths in sixteenths.
export const tracks=[
 {title:'Neon Heart',genre:'Dance-Pop',bpm:124,color:'#ff69bc',accent:'#7339cf',
 chords:[[53,57,60,64],[55,59,62,69],[57,60,64,67],[52,55,59,64]],
 hook:['76:2 76:2 79:3 76:1 72:3 69:1 72:2 -:2','74:3 71:1 74:2 79:2 -:2 81:2 79:4','76:2 76:2 81:3 79:1 76:3 72:1 69:4','71:2 72:2 76:4 -:2 74:1 72:1 71:2 67:2',
 '76:2 76:2 79:3 76:1 72:2 81:2 79:4','74:3 71:1 74:2 79:2 83:2 81:2 79:4','81:4 84:3 83:1 81:2 79:2 76:4','74:2 76:6 -:2 71:2 72:2 74:2'],
 verse:['-:2 69:3 72:1 76:4 72:2 69:2 -:2','67:2 71:4 -:2 74:2 72:2 71:4','69:4 -:2 72:2 76:4 79:4','76:3 74:1 71:4 -:4 67:2 64:2']},
 {title:'Midnight Rush',genre:'Electro-Trap',bpm:148,color:'#946aff',accent:'#272168',
 chords:[[50,53,57,64],[46,53,57,62],[48,55,60,64],[45,52,55,61]],
 hook:['74:2 -:1 74:1 77:3 76:1 74:2 -:1 69:1 72:2 74:2','70:4 74:3 77:1 81:4 77:2 74:2','72:2 -:1 72:1 76:3 79:1 81:2 -:1 79:1 76:4','76:3 77:1 76:2 73:2 69:3 -:1 69:2 73:2',
 '74:2 -:1 74:1 77:3 76:1 74:2 81:2 84:4','82:4 81:3 77:1 74:4 72:2 70:2','72:3 76:1 79:2 81:4 79:2 76:4','73:4 76:2 81:2 -:4 73:4'],
 verse:['62:2 62:1 -:3 69:3 -:2 65:1 64:2 62:2','65:4 62:2 -:2 70:3 69:1 65:4','67:1 -:2 67:1 67:2 64:2 72:3 -:1 72:2 67:2','69:3 64:1 61:4 -:4 64:2 61:2']},
 {title:'Peach Sky',genre:'Dream-Pop',bpm:99,color:'#ffab61',accent:'#e44b96',
 chords:[[51,55,58,62],[50,53,57,60],[48,51,55,58],[53,57,60,67]],
 hook:['70:3 72:1 74:6 70:2 67:4','69:3 65:1 69:4 74:4 72:2 69:2','67:4 63:2 67:2 70:3 72:1 74:4','72:6 69:2 65:4 -:2 67:2',
 '70:3 72:1 74:6 77:2 79:4','77:3 74:1 72:4 69:4 65:4','67:4 70:2 72:2 75:3 74:1 72:4','69:3 70:1 72:8 -:2 65:2'],
 verse:['-:2 62:2 67:3 70:1 74:4 -:4','69:4 -:2 65:2 62:6 60:2','63:4 67:4 70:3 67:1 63:4','65:6 -:2 69:4 67:4']}
];
for(let song of tracks)for(let part of ['hook','verse'])song[part]=song[part].map(line=>{
 const seq=[];let s=0;
 for(let n of line.split(' ')){let [pitch,len]=n.split(':');if(pitch!=='-')seq[s]=[+pitch,+len];s+=+len}
 return seq
})
const hz=n=>440*Math.pow(2,(n-69)/12);
let ctx,bus,buffer,master,track=0,tick=0,next=0,running=false,musicOn=false,enabled=false,repeat=false,changed;
export function currentSong(){return track}
export function audioSetup(engine,output,active){
 ctx=engine;master=output;enabled=active;
 if(!buffer){
 buffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
 let data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 }
 update()
}
export function configure(n,loop,callback){track=n;repeat=loop;changed=callback}
export function playMusic(on){musicOn=on;update()}
export function setRepeat(on){repeat=on}
export function skip(n=(track+1)%tracks.length){
 stop();track=n;tick=0;update();changed?.(track)
}
function stop(){
 if(!running)return;
 let old=bus;
 old.gain.cancelScheduledValues(ctx.currentTime);old.gain.setTargetAtTime(.00001,ctx.currentTime,.028);
 setTimeout(()=>old.disconnect(),250);running=false
}
function update(){
 if(!ctx||!enabled||!musicOn||document.hidden){stop();return}
 if(running)return;
 running=true;
 bus=ctx.createGain();bus.gain.value=.78;
 let limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-16;limiter.knee.value=12;limiter.ratio.value=5;limiter.attack.value=.005;limiter.release.value=.15;
 bus.connect(limiter);limiter.connect(master);
 next=ctx.currentTime+.04;tick-=tick%4;pump()
}
function env(output,t,len,amp,attack,tail){
 let gain=ctx.createGain(),v=gain.gain;gain.connect(output);
 v.setValueAtTime(.0001,t);v.linearRampToValueAtTime(amp,t+attack);
 v.exponentialRampToValueAtTime(amp*.54,t+Math.max(attack+.001,len));
 v.exponentialRampToValueAtTime(.0001,t+len+tail);
 return gain
}
function tone(t,pitch,len,amp,wave='sine',color=0,attack=.011,tail=.19,shift=0,pan=0){
 let out=bus;
 if(pan&&ctx.createStereoPanner){let stereo=ctx.createStereoPanner();stereo.pan.value=pan;stereo.connect(out);out=stereo}
 let gain=env(out,t,len,amp,attack,tail),o=ctx.createOscillator();
 if(color){
 let f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(color,t);f.frequency.exponentialRampToValueAtTime(Math.max(340,color*.35),t+len+.08);f.Q.value=.52;
 o.connect(f);f.connect(gain)
 }else o.connect(gain);
 o.type=wave;o.frequency.value=hz(pitch);o.detune.value=shift;o.start(t);o.stop(t+len+tail+.01)
}
function air(t,d,v,f,type='highpass',attack=.003){
 let o=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
 o.buffer=buffer;filter.type=type;filter.frequency.value=f;filter.Q.value=.64;
 o.connect(filter);filter.connect(env(bus,t,d*.16,v,attack,d*.84));
 o.start(t,Math.random()*.16);o.stop(t+d)
}
function kick(t,h){
 let osc=ctx.createOscillator();osc.frequency.setValueAtTime(166,t);osc.frequency.exponentialRampToValueAtTime(54,t+.054);osc.frequency.exponentialRampToValueAtTime(42,t+.24);
 osc.connect(env(bus,t,.061,h,.002,.25));osc.start(t);osc.stop(t+.32);air(t,.036,.16,2800)
}
function clap(t,g){
 tone(t,54,.028,.25*g,'triangle',0,.002,.13);
 for(let i=0;i<3;i++)air(t+i*.011,i===2?.22:.052,.43*g,1720+i*330,'bandpass')
}
const bassPatterns=[[0,3,6,8,11,14],[0,6,9,12,15],[0,5,8,12,14]];
const drumPatterns=[[0,4,8,12],[0,3,7,10,14],[0,6,8,11]];
function schedule(index,count,at){
 let song=tracks[index],bar=Math.floor(count/16),s=count%16,unit=15/song.bpm;
 let chorus=bar>=12&&bar<20||bar>=24,bridge=bar>=20&&bar<24,build=bar>=8&&bar<12,breaks=[11,23,31].includes(bar)&&s>=12;
 let soft=index===2,trap=index===1;
 let chord=song.chords[(bar+(bridge?2:0))%4],now=at+(soft&&s%2?unit*.17:0);
 let start=bar<2||bridge;
 if(!breaks){
 if((!start||s===0)&&drumPatterns[index].includes(s))kick(now,soft?.65:.87);
 if(!start&&(trap?s===8:s===4||s===12))clap(now,soft?.68:1);
 if(((!start&&s%2===0)||s%4===2||trap&&(s===13||s===15))&&bar>0)air(now,s%4===2?.125:.062,(s%4===2?.15:.073)*(soft?.72:1),7500);
 if((start?[0,10]:bassPatterns[index]).includes(s)){
 let bass=chord[0]-12+(s===14&&index===0?12:0);
 let length=unit*(start?5:trap?3.4:1.75);
 tone(now,bass,length,.43,'sine',0,.013,.12);
 tone(now,bass,length,.19,'sawtooth',trap?420:270,.014,.1)
 }
 }
 if(s===0||!start&&(chorus?s===6||s===10:s===8)){
 let len=(chorus?3.5:6.4)*unit;
 chord.forEach((v,i)=>{
 tone(now+i*.007,v+(!i?12:0),len,soft?.087:.066,soft?'triangle':'sawtooth',chorus?2050:920,start?.084:.021,.42,(i-1)*3.2,(i-1.5)*.32);
 if(soft)tone(now+i*.007,v+12,len*.38,.044,'sine',0,.006,.42,0,-.43)
 })
 }
 if((chorus||build||bridge)&&s%2===0){
 const n=chord[[0,2,1,3,1,3,2,1][s/2]]+12;
 tone(now,n,.045,.086,'triangle',0,.004,.26,0,s%4?.54:-.54)
 }
 let line=chorus?song.hook[(bar+(bar<20?4:0))%8]:song.verse[bar%4],lead=line[s];
 if(lead&&!breaks){
 let [n,l]=lead,d=unit*l*.81;
 if(build&&bar>9)n+=12;
 if(bridge)n-=12;
 tone(now,n,d,soft?.175:.136,soft?'sine':trap?'square':'sawtooth',soft?0:trap?1540:2520,.018,.2,0,-.15);
 tone(now,n,d,.11,'triangle',0,.02,.28,7,.21);
 if(chorus)tone(now,n-12,d,.089,'sawtooth',1650,.018,.14,-5,.17);
 tone(now+unit*3,n,d*.6,.05,'sine',0,.009,.29,0,.62)
 }
 if((build&&s%4===0)||(bar===11||bar===23)&&s>=8||bar%8===7&&s===14)clap(now,.44);
 if(s===0&&(bar===12||bar===24||bar===0))air(now,.79,.19,5450);
 if(breaks&&s===12)air(now,.44,.17,3200,'bandpass',.062)
}
function pump(){
 if(!running)return;
 if(next<ctx.currentTime-.05)next=ctx.currentTime+.02;
 while(next<ctx.currentTime+.48){
 if(tick===512){tick=0;if(!repeat){track=(track+1)%tracks.length;changed?.(track)}}
 schedule(track,tick++,next);
 next+=15/tracks[track].bpm
 }
}
setInterval(pump,72);
document.addEventListener('visibilitychange',update);
