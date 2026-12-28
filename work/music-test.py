from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page()
 p.on('pageerror',lambda e: print(e))
 js=Path('music.js').read_text().replace('export ','')
 for i in range(3):
  report=p.evaluate("""async n=>{"""+js+"""
  const rate=24000,t=15/tracks[n].bpm,seconds=512*t+1;
  let offline=new OfflineAudioContext(2,Math.ceil(seconds*rate),rate),masterBus=offline.createGain();
  masterBus.gain.value=.26;
  masterBus.connect(offline.destination);configure(n,false,null);audioSetup(offline,masterBus,true);
  playMusic(true);running=false;
  for(let k=tick;k<512;k++)schedule(n,k,.04+k*t);
  let stream=await offline.startRendering(),l=stream.getChannelData(0),r=stream.getChannelData(1);
  let peak=0,power=0,stereo=0,lowest=1;
  for(let j=0;j<l.length;++j){
   peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]));stereo+=Math.abs(l[j]-r[j]);power+=l[j]*l[j];
  }
  for(let j=0;j+rate<l.length-rate;j+=rate){
   let p=0;for(let i=j;i<j+rate;i++)p+=l[i]*l[i];lowest=Math.min(lowest,Math.sqrt(p/rate))
  }
  return {song:tracks[n].title,duration:stream.duration,peak,rms:Math.sqrt(power/l.length),stereo:stereo/l.length,lowest}
  }""",i)
  print(report,flush=True)
  assert report['peak']<1 and report['lowest']>.001 and report['stereo']>.0001
