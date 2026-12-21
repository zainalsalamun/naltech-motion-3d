import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const tau = Math.PI*2;
export function group(parent,x=0,y=0,z=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
export function stage(bg){
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,9/16,.1,100);
  scene.background=new T.Color(bg);
  scene.add(new T.HemisphereLight(0xfffaf1,0x9d9cbd,1.42));
  for(const [x,y,z,c,i] of [[-4,6,3,0xfff7ea,2.55],[4,1,-3,0xeefaff,4.1],[0,-4,2,0xffebcc,.62]]){
    const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l);
  }
  const root=group(scene);
  return {scene,camera,root};
}
export function mesh(p,geo,c,x,y,z,m=.12){
  const obj=new T.Mesh(geo,c.isMaterial?c:new T.MeshStandardMaterial({color:c,metalness:m,roughness:.38}));
  p.add(obj);obj.position.set(x,y,z);return obj;
}
export const box=(p,c,x,y,z,w,h,d,r=.04,m)=>mesh(p,new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,m);
export function disc(p,c,x,y,z,r,d,m){
  const a=mesh(p,new T.CylinderGeometry(r,r,d,72),c,x,y,z,m);a.rotation.x=Math.PI/2;return a;
}
export function text(p,str,col,x,y,z,w,h){
  const cv=document.createElement('canvas');cv.width=512;cv.height=160;
  const ctx=cv.getContext('2d');ctx.font='bold 112px Arial';ctx.textAlign='center';ctx.fillStyle=col;ctx.fillText(str,256,123,502);
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
  return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z);
}
