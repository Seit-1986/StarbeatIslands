const fs=require('fs'),esbuild=require('esbuild');
const read=f=>fs.readFileSync(f,'utf8');
const lib=esbuild.buildSync({stdin:{contents:"export {logo,icon} from './ui'; export {skyline} from './sky'",resolveDir:process.cwd()},bundle:true,minify:true,write:false,globalName:"art"}).outputFiles[0].text
const fonts=read('style.css').split('\n').slice(0,2).join('\n').replace(/URL\(([^)]+)\)/g,(_,s)=>'url(data:font/woff2;base64,'+fs.readFileSync('node_modules/'+s+'.woff2').toString('base64')+')');
const meta=JSON.parse(read('matrix-meta.json'));
let size=meta.width*8,W=size+104,H=size+268;
const header=`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Starbeat Islands · Android</title><link rel="icon" href="data:,"><meta name="theme-color" content="#593596"><style>${fonts}
*{box-sizing:border-box}body{margin:0;text-align:center;background:linear-gradient(180deg,#6540c7,#ec9cdb 56%,#7536af);color:white;font-family:Nun,system-ui,sans-serif}
#sky{position:absolute;inset:0;object-fit:cover;z-index:-1;width:100%;height:100%}
.logo{filter:drop-shadow(0 5px 0 #46206b50);display:block;height:auto;overflow:visible}
.sparkles{position:absolute;inset:0;pointer-events:none;z-index:-1}
.sparkles i{display:block;position:absolute;clip-path:polygon(50% 0,62% 36%,100% 50%,62% 64%,50% 100%,38% 64%,0 50%,38% 36%);background:#fffadc;aspect-ratio:3/4}
body{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:center;align-items:center}
`;
const background=`<script>${lib}
const sky=art.skyline(12);sky.id='sky';document.body.prepend(sky);
document.querySelector('header').innerHTML=art.logo();
document.querySelector('.sparkles').innerHTML=[[9,10,19],[15,14,9],[18,4,11],[82,9,13],[89,13,22],[92,5,8],[4,32,14],[96,53,13],[4,79,20],[96,75,10],[13,94,12],[88,94,17]].map(([x,y,d])=>'<i style="left:calc('+x+'% - '+d/2+'px);top:'+y+'%;width:'+d+'px"></i>').join('');
</script>`;
let qr=`${header}
body{width:${W}px;height:${H}px;justify-content:start}
header{margin:12px auto 16px}.logo{width:326px}
.qr{width:${size}px;height:${size}px;overflow:hidden;border-radius:26px;box-shadow:0 6px 0 6px #461375,0 0 0 6px #451165,0 18px 22px #41166965}
.qr svg{display:block;width:100%;height:100%}
h1{font:33px Lil;letter-spacing:.1px;margin:29px 0 0;text-shadow:0 3px 0 #401067,0 5px 10px #300934;paint-order:stroke fill;-webkit-text-stroke:5px #411469}
</style></head>
<body><div class="sparkles"></div><header></header><div class="qr">${read('matrix.svg')}</div><h1>Für Android scannen</h1>${background}</body></html>`;
fs.writeFileSync('poster.html',qr);
fs.writeFileSync('size.json',JSON.stringify({width:W,height:H}));
let mobile=`${header}
body{min-height:100vh;min-height:100svh;padding:22px 18px 32px;gap:22px}header{width:min(79vw,360px)}.logo{width:100%}
main{width:min(100%,410px);border:3px solid #fff9fd;border-radius:28px;box-shadow:0 0 0 4px #481675,0 10px 0 3px #371559,0 21px 42px #29045560;padding:24px 20px 20px;background:linear-gradient(155deg,#7646be,#381966 95%)}
h1{font:clamp(25px,7vw,32px) Lil;margin:0 0 12px;text-shadow:0 3px 0 #421574}
p{font-size:16px;line-height:1.43;font-weight:720;margin:14px auto}
#download{position:relative;margin:20px auto 13px;width:100%;display:flex;align-items:center;justify-content:center;gap:9px;font:clamp(18px,5.3vw,23px) Lil;color:#3b125d;text-shadow:0 1px #fffada;background:linear-gradient(#fff788,#ffce30);border:3px solid #fff5bb;border-radius:17px;padding:12px 9px;min-height:58px;box-shadow:0 4px 0 #e8872e,0 7px 0 #361459}
#download:active{transform:translateY(3px)}
a{color:inherit;text-decoration:none}
#download svg{width:1.13em;height:1.13em}
small{font-size:14px;display:block;font-weight:780;color:#ecdeff;margin-bottom:16px}
strong{color:#fff3a7}hr{border:none;border-top:1px solid #ffffff47;margin:19px 0}
.play{display:block;color:#ffefba;font-weight:1000;font-size:16px;text-decoration:underline;text-underline-offset:4px;padding-bottom:5px}
@media (max-height:620px){header{width:180px}body{gap:8px;padding:8px 14px 22px}p{font-size:15px;margin:8px auto}main{padding:16px}hr{margin:10px 0}}
</style></head><body><div class="sparkles"></div><header></header>
<main><h1>Dein Spiel für Android</h1>
<p>Der Download startet automatisch. Falls nichts passiert, tippe auf den gelben Knopf.</p>
<a id="download" href="../index.html" download="Starbeat-Islands.html">Spiel herunterladen</a>
<small>Starbeat-Islands.html · ${Math.round(fs.statSync('../output/index.html').size/1024)} KB</small>
<p>Öffne die Datei unter <strong>Downloads</strong> mit <strong>Chrome</strong>. So kannst du auch offline spielen.</p>
<hr><a class="play" href="../">Direkt im Browser spielen</a></main>
${background}
<script>
const link=document.getElementById('download');
link.insertAdjacentHTML('afterbegin',art.icon('save'));
function begin(){if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',begin);link.click()}}
document.addEventListener('visibilitychange',begin);begin();
</script>
</body></html>`;
fs.writeFileSync('../output/android/index.html',mobile);
fs.writeFileSync('../output/qr/index.html',`<!doctype html><html lang="de"><meta charset="utf-8"><title>Starbeat Islands · QR-Code für Android</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#25103e"><link rel="icon" href="data:,"><style>*{box-sizing:border-box}body{margin:0;background:#25103e;min-height:100vh;min-height:100svh;display:grid;place-content:center;justify-items:center;gap:16px;font:bold 16px system-ui;color:#fff;text-align:center;padding:12px}img{width:min(92vw,580px,59vh);height:auto;max-height:80vh;border-radius:16px;display:block}nav{display:flex;justify-content:center;flex-wrap:wrap;gap:12px}a{color:inherit;text-underline-offset:4px;padding:6px 8px}a:first-child{color:#ffed9c}</style><img alt="QR-Code zum Herunterladen von Starbeat Islands für Android" src="Starbeat-QR.png"><nav><a href="../android/">Zum Download</a><a href="Starbeat-QR.png" download>QR-Code speichern</a></nav></html>`);
