import React,{useLayoutEffect,useRef} from 'react';
import {Audio,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {WebGLRenderer} from 'three';
import {build as headphones} from '../examples/headphones/scene';
import {build as keyboard} from '../examples/keyboard/scene';

const models={Headphones:headphones,Keyboard:keyboard};
export function Model({id,options={},sound=true}){
  const el=useRef(null),stage=useRef(null);
  const frame=useCurrentFrame(),{width,height,fps}=useVideoConfig();
  const settings=JSON.stringify(options);
  useLayoutEffect(()=>{
    const renderer=new WebGLRenderer({canvas:el.current,antialias:true,preserveDrawingBuffer:true});
    const model=models[id](JSON.parse(settings));
    stage.current={...model,renderer};
    return ()=>{
      model.scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
      renderer.dispose();
    };
  },[id,settings]);
  useLayoutEffect(()=>{
    const s=stage.current;
    s.seek(frame/fps);
    s.renderer.render(s.scene,s.camera);
  },[frame,fps,id,settings]);
  return <><canvas width={width} height={height} ref={el}/>
    {sound&&<Audio src={staticFile(id+'.wav')}/>}</>;
}
