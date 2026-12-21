import React, {useLayoutEffect, useRef} from 'react';
import {Audio, Composition, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {createStage, makeRenderer} from './kamera';

function Kamera() {
  const canvas = useRef(null);
  const stage = useRef(null);
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  useLayoutEffect(() => {
    const renderer = makeRenderer(canvas.current);
    const model = createStage();
    stage.current = {...model, renderer};
    return () => {
      model.scene.traverse(obj => {
        obj.geometry?.dispose();
        obj.material?.map?.dispose();
        obj.material?.dispose();
      });
      renderer.dispose();
    };
  }, []);

  useLayoutEffect(() => {
    const s = stage.current;
    s.seek(frame / fps);
    s.renderer.render(s.scene, s.camera);
  }, [frame, fps]);

  return <>
    <canvas ref={canvas} width={width} height={height} />
    <Audio src={staticFile('camera.wav')} />
  </>;
}

const Root = () => <Composition id="Kamera" component={Kamera}
  width={720} height={1280} fps={24} durationInFrames={240} />;
registerRoot(Root);
