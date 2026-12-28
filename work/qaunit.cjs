global.innerWidth=1280;global.innerHeight=800;
global.document={createElement(){return {getContext(){return {fillRect(){},save(){},restore(){},translate(){},createRadialGradient(){return {addColorStop(){}}}}}}}}
require('esbuild').buildSync({entryPoints:['qaunit.js'],bundle:true,platform:'node',outfile:'unit.cjs'})
require('./unit.cjs')
