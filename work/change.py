p='home.js';s=open(p).read()
s=s.replace("let sky=skyline();sky.id='skies';document.body.prepend(sky);","""let sky=skyline();sky.id='skies';document.body.prepend(sky);
 const back=document.createElement('canvas'),fixed=new T.Scene();sky.after(back);back.id='decor';
 """).replace("scene.add(pad,land,...isles);","fixed.add(pad,land,...isles);").replace("scene.fog=new","fixed.fog=scene.fog=new").replace(" set(current)",""" set(current);
 renderer.render(fixed,camera);back.width=renderer.domElement.width;back.height=renderer.domElement.height;
 back.getContext('2d').drawImage(renderer.domElement,0,0)
 """).replace("return {pics,sky,","return {pics,sky,back,")
s=s.replace("let H,W,pos,ratio,spin=0;","let H,W,pos,ratio,spin=0,happy=0;").replace("cat.pose(t,0,.99*Math.pow", "cat.pose(t,0,happy>performance.now()?1:.99*Math.pow").replace("return {pics,sky,back,","""function stroke(x,y){if(Math.abs((x/innerWidth-.5)*W-pos[0]+15.56)<8&&Math.abs((.5-y/innerHeight)*H-pos[1]-6)<9){happy=performance.now()+1450;return true}return false}
 return {pics,sky,back,stroke,""")
open(p,'w').write(s)
p='main.js';s=open(p).read().replace("let main=home(renderer)","""const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info'),soft=info&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
let main=home(renderer)""").replace("1980/Math.max","(soft&&playing?1170:1980)/Math.max").replace("main.sky.hidden=top","main.back.hidden=main.sky.hidden=top").replace("if(!drag.moved&&active())","if(!playing&&!drag.moved&&main.stroke(e.clientX,e.clientY)){sound(!save.muted);fx('cat');message('Miau!  ♥')}\n if(!drag.moved&&active())").replace("let dt=Math.min(.09","let dt=Math.min(.21").replace("game=engine(renderer,main.sky,save,{status","game=engine(renderer,main.sky,save,{soft,status").replace("if(active())game.render(dt)","if(active()&&!document.hidden)game.render(dt)")
s=s.replace("if(a==='grey'){game?.setCat(!!save.grey);main.fur(save.grey);main.resize();main.set(hero);fx('cat')}","if(a==='grey'){game?.setCat(!!save.grey);main.fur(save.grey);if(!playing){main.resize();main.set(hero)}fx('cat')}")
open(p,'w').write(s)
p='world.js';s=open(p).read().replace("[.62,.45,18]","[.74,.346,19.65]").replace("m.anisotropy=4","m.anisotropy=1").replace(".014+.972*", ".024+.952*")
open(p,'w').write(s)
p='engine.js';s=open(p).read().replace("new T.PerspectiveCamera(59,innerWidth/innerHeight,.055,210)","new T.PerspectiveCamera(61,innerWidth/innerHeight,.075,io.soft?91:175)").replace("0xf8bdee,.016","0xf8bdee,.017").replace("new T.SphereGeometry(160,64,48)","new T.SphereGeometry(io.soft?89:161,48,32)").replace("dome.renderOrder=-5","dome.renderOrder=3").replace("cat.root.scale.setScalar(.069)","cat.root.scale.setScalar(.054)").replace("let far=d*Math.max(1,.95/camera.aspect);","let far=Math.min(d*1.29,d*Math.max(1,.93/camera.aspect*.59/Math.tan(camera.fov*PI/360)));").replace("Math.min(1.87,camera.aspect*1.72)","Math.min(2.45,camera.aspect*2.39)").replace("fp?0:5.7","fp?0:6.48").replace("multiplyScalar(-5.7)","multiplyScalar(-6.48)").replace("let target=p.clone().addScaledVector(rt,1.79).addScaledVector(forward,.48);","let target=p.clone().addScaledVector(rt,fp?1.88:camera.aspect<.82?2.36:-1.64).addScaledVector(forward,fp?2.12:.17);").replace("cat.root.rotation.y=-(yaw+.28)+clamp(d,0,1)*PI+.33*Math.sin(time*.91);","cat.root.rotation.y+=(.38-yaw+clamp(d,0,1)*PI+.22*Math.sin(time*.91)-cat.root.rotation.y)*(1-Math.exp(-dt*5.2));").replace("if(fp)cat.root.rotation.y+=.51;","").replace("let ac=catPos.clone().add(new V(0,.68,0));if(ray.ray.distanceToPoint(ac)<.78","let ac=catPos.clone().add(new V(0,.56,0));if(ray.ray.distanceToPoint(ac)<.66")
s=s.replace("function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();updateCamera()}","""function aspect(){camera.aspect=innerWidth/innerHeight;camera.fov=clamp(61/Math.sqrt(camera.aspect),61,85);camera.updateProjectionMatrix()}
 function resize(){aspect();updateCamera()}
 aspect();""").replace("if(assisted&&(holdTime-=dt)<=0){assist();holdTime=.23}","""if(assisted&&(holdTime-=dt)<=0){assist();holdTime=.181}""")
s=s.replace("let bits=[],ghost","let village=[-1,1].map((d,i)=>tiger(scene,!!i));village.forEach(v=>v.root.scale.setScalar(.048));\n let bits=[],ghost").replace("hero.pose(time,walk,fly,Math.sin(swing*PI));","""hero.pose(time,walk,fly,Math.sin(swing*PI));
 village.forEach((v,i)=>{
 let t=time*.52+i*PI,x=i===0?-5:6;
 v.root.visible=p.distanceTo(new V(x,0,44))<37;
 if(v.root.visible){
 v.root.position.set(x+Math.cos(t)*1.75,0,44+Math.sin(t)*2.1);
 v.root.rotation.y=-t;v.pose(time+i,.68)
 }
 });""").replace("let ac=catPos", "let ac=catPos")
s=s.replace("if(!m)","if(!m)")
open(p,'w').write(s)
