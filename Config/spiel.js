import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {buildSync} from 'esbuild';
const config = path.dirname(fileURLToPath(import.meta.url));
const front = path.resolve(config, '../Code/Frontend');
const nodePaths = [path.join(config, 'node_modules')];
try {createRequire(import.meta.url).resolve('qrcode-terminal/vendor/QRCode')} catch {
  nodePaths.push(path.resolve(path.dirname(process.execPath),'../lib/node_modules/npm/node_modules'));
}
export const options = {absWorkingDir:front, bundle:true, nodePaths, write:false, target:'es2020'};
export function buildPage() {
  const script = buildSync({...options, entryPoints:[path.join(front,'main.ts')],minify:true}).outputFiles[0].contents;
  const icon = fs.readFileSync(path.resolve(front,'../../Assets/StarbeatIslands/rumi-katze.svg')).toString('base64');
  const data = gzipSync(script).toString('base64');
  const boot = `const bytes=Uint8Array.from(atob('${data}'),c=>c.charCodeAt(0));const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));new Response(stream).text().then(code=>{const s=document.createElement('script');s.text=code;document.body.append(s)})`;
  return fs.readFileSync(path.join(front,'spiel.template.html'),'utf8')
    .replace('{{ICON}}','data:image/svg+xml;base64,'+icon)
    .replace('/*STYLE*/',()=>fs.readFileSync(path.join(front,'style.css'),'utf8'))
    .replace('/*SCRIPT*/',()=>boot);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) fs.writeFileSync(path.join(front,'index.html'),buildPage());
