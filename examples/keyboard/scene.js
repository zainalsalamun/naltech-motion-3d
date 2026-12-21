import {group,stage,box,text,tau} from '../../shared/stage';
import {setting} from './setting';

export function build(options={}){
  const {nama,latar,bodi,tombol,aksen}={...setting,...options};
  const {scene,camera,root}=stage(latar);
  const keys=[];
  box(root,bodi,0,0,-.24,7.02,4.81,.6,.21);
  box(root,0x121b20,0,0,.053,6.67,4.43,.14,.13);
  box(root,aksen,0,-2.402,-.19,4.8,.022,.075,.011);
  const rows=['QWERTY','ASDFGH','ZXCVBN',['Fn','Alt',nama,'+','↵']];
  rows.forEach((letters,row)=>{
    let edge=-3.21;
    Array.from(letters).forEach((ch,col)=>{
      const wide=row===3 && col===2;
      const w=wide?2.14:1.07,x=edge+w/2,y=1.605-row*1.07;edge+=w;
      const g=group(root,x,y,.49);
      const accent=(row===0 && col===0)||(row===3 && col>=2);
      const color=accent?aksen:row===3?bodi:tombol;
      box(root,0x596369,x,y,.26,.56,.56,.37,.055);
      box(root,aksen,x,y,.47,.26,.26,.35,.035);
      box(g,color,0,0,0,w-.065,1,.455,.105);
      box(g,color,0,0,.19,w-.17,.885,.14,.068);
      text(g,ch,row===3||accent?'#ffffff':bodi,0,0,.266,wide?1.34:1.17,.42);
      keys.push({g,x,y,row,col});
    });
  });
  camera.position.z=28.9;
  return {scene,camera,seek(t){
    const a=t*tau/6;
    root.rotation.set(-.65+.31*Math.cos(a),.29*Math.sin(a),.39+.41*Math.sin(a));
    for(const {g,x,y,row,col} of keys){
      const pulse=(center,r)=>Math.max(0,1-((t-center)/r)**2)**3;
      g.position.z=.49+1.61*pulse(1.48+.21*x-.15*y,.73)-.132*pulse(3.45+.086*(row*6+col),.172);
    }
  }};
}
