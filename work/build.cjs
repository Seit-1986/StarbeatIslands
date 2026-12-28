const fs=require('fs'), esbuild=require('esbuild');
const read=f=>fs.readFileSync(f,'utf8');
let script=esbuild.buildSync({entryPoints:['main.js'],bundle:true,minify:true,write:false,legalComments:'inline'}).outputFiles[0].text;
let css=read('style.css').replace(/URL\(([^)]+)\)/g,(_,s)=>'url(data:font/woff2;base64,'+fs.readFileSync('node_modules/'+s+'.woff2').toString('base64')+')');
let doc=read('index.html').replace('/*STYLE*/',()=>css).replace('/*SCRIPT*/',()=>script.replaceAll('</script','<\\/script'));
fs.writeFileSync('../output/index.html',doc+'\n<!--\n'+read('node_modules/three/LICENSE')+'\n'+['@fontsource-variable/nunito','@fontsource/lilita-one'].map(f=>read('node_modules/'+f+'/LICENSE')).join('\n')+'\n-->');
