import * as T from 'three';
import {group,stage,box,disc,mesh,text,tau} from '../../shared/stage';
import {setting} from './setting';

export function build(options={}){
  const {nama,latar,bodi,aksen,busa}={...setting,...options};
  const {scene,camera,root}=stage(latar);
  const metal=0xa8b1c2;
  // Flat arch with a padded underside, built along a semicircle.
  function arch(inner,outer,depth,c,offset){
    const path=new T.Shape();
    path.absarc(0,0,outer,0,Math.PI,false);
    path.absarc(0,0,inner,Math.PI,0,true);path.closePath();
    mesh(root,new T.ExtrudeGeometry(path,{depth,curveSegments:56,bevelThickness:.035,bevelSize:.035,bevelSegments:4}),c,0,offset,-depth/2);
  }
  arch(1.58,1.70,.55,bodi,.22);arch(1.44,1.52,.48,busa,.25);
  const cups=[];
  for(const s of [-1,1]){
    box(root,metal,s*1.64,-.085,0,.14,.71,.27,.04,.58);
    box(root,bodi,s*1.64,.14,0,.27,.58,.62,.075);
    box(root,aksen,s*1.64,.06,0,.28,.055,.63,.02);
    const hinge=group(root,s*1.64,-.40,0);
    const p=group(hinge);p.rotation.y=s*Math.PI/2;
    disc(p,busa,0,0,.05,.135,.2);
    const cup=group(p,0,-.45,-.31);
    cup.scale.y=1.13;
    disc(cup,bodi,0,0,0,.94,.38);
    disc(cup,metal,0,0,.21,.885,.06,.47);
    disc(cup,busa,0,0,.25,.81,.044);
    disc(cup,bodi,0,0,.279,.76,.055);
    const ring=(r,d,z,c)=>mesh(cup,new T.TorusGeometry(r,d,20,84),c,0,0,z);
    ring(.87,.071,-.16,bodi);ring(.68,.224,-.43,busa);ring(.685,.025,-.646,0x393946);
    disc(cup,0x131a27,0,0,-.246,.61,.11);
    text(cup,nama,busa,0,-.35,.312,1.05,.188);
    const bars=[];
    for(let j=-3;j<=3;j++) bars.push(box(cup,aksen,j*.092,.083,.321,.054,.36,.034,.015));
    for(let j=-5;j<=5;j++)disc(cup,busa,j*.062,.476,.315,.014,.014);
    cups.push({hinge,bars,s});
  }
  camera.position.z=15.4;
  return {scene,camera,seek(t){
    const a=t*tau/6;
    root.rotation.set(.12+.19*Math.sin(a),-.81+1.72*(1-Math.cos(a))/2,-.17*Math.cos(a));
    root.position.y=.13*Math.sin(2*a);
    for(const {hinge,bars,s} of cups){
      hinge.rotation.y=-s*.19*(1-Math.cos(2*a));
      bars.forEach((b,j)=>b.scale.y=.23+.94*(.5+.5*Math.cos(8*a-j*.83))*(1-.13*Math.abs(j-3)));
    }
  }};
}
