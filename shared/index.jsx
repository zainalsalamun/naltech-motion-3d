import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Model} from './Model';
const Root=()=>['Headphones','Keyboard'].map(id=><Composition key={id} id={id} component={Model}
  defaultProps={{id}} width={720} height={1280} fps={24} durationInFrames={144}/>);
registerRoot(Root);
