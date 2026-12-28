import {spawnSync} from 'node:child_process'
import {readFileSync,existsSync} from 'node:fs'
import {createInterface} from 'node:readline'
const id=process.argv[process.argv.indexOf('--project-id')+1];
if(!id||JSON.parse(readFileSync('.openai/hosting.json')).project_id!==id)throw Error('Project mismatch');
spawnSync('stty',['-echo'],{stdio:'inherit'});
console.log('Ready for Site workflow JSON on stdin (input is hidden).')
const lines=createInterface({input:process.stdin,terminal:false});
lines.once('line',line=>{
 lines.close();
 const {credential:c,commands=[],archivePath}=JSON.parse(line);
 function run(program,args,env={}){
 let r=spawnSync(program,args,{env:{...process.env,...env},encoding:'utf8'});
 if(r.status!==0){
 console.error(r.stderr?.split(c.token).join('[private]').slice(0,350) || 'Command failed');
 process.exit(1)
 }
 return r.stdout.trim()
 }
 let auth={GIT_CONFIG_COUNT:'2',GIT_CONFIG_KEY_0:'http.extraHeader',GIT_CONFIG_VALUE_0:'Authorization: Bearer '+c.token,GIT_CONFIG_KEY_1:'credential.helper',GIT_CONFIG_VALUE_1:'',GIT_TERMINAL_PROMPT:'0'};
 const git=(...args)=>run('git',args);
 if(!existsSync('.git')){git('init','-b',c.branch);git('remote','add','origin',c.remote_url)}
 if(git('remote','get-url','origin')!==c.remote_url)throw Error('Mismatched remote');
 let tip=run('git',['ls-remote','origin','refs/heads/'+c.branch],auth).split(/\s/)[0];
 if(!archivePath){console.log(JSON.stringify({project_id:id,tip}));process.exit(0)}
 if(tip&&git('rev-parse','HEAD')!==tip)throw Error('Please reconcile remote changes first');
 for(let [cmd,...args] of commands)run(cmd,args);
 git('add','.openai/hosting.json','dist');
 if(git('status','--porcelain'))git('-c','user.name=Starbeat Islands','-c','user.email=site@localhost','commit','-m','Publish the standalone game, QR code and Android download');
 let sha=git('rev-parse','HEAD');
 if(tip!==sha)run('git',['push','origin','HEAD:refs/heads/'+c.branch],auth);
 let ref=run('git',['ls-remote','origin','refs/heads/'+c.branch],auth).split(/\s/)[0];
 if(ref!==sha)throw Error('Remote did not match');
 git('archive','--format=tar.gz','--output='+archivePath,sha,'.openai/hosting.json','dist');
 console.log(JSON.stringify({project_id:id,commit_sha:sha,archive:archivePath}));process.exit(0)
})
