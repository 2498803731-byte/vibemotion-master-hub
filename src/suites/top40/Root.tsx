import React from 'react';
import { Composition, Folder } from 'remotion';
import { LANDSCAPE_EFFECTS, PORTRAIT_EFFECTS } from './catalog';
import { effectPropsSchema } from './shared/types';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Landscape-16x9-20">
        {LANDSCAPE_EFFECTS.map((effect) => (
          <Composition
            key={effect.id}
            id={effect.id}
            component={effect.component}
            durationInFrames={effect.durationInFrames}
            fps={effect.fps}
            width={effect.width}
            height={effect.height}
            schema={effectPropsSchema}
            defaultProps={effect.defaultProps}
          />
        ))}
      </Folder>
      <Folder name="Portrait-9x16-20">
        {PORTRAIT_EFFECTS.map((effect) => (
          <Composition
            key={effect.id}
            id={effect.id}
            component={effect.component}
            durationInFrames={effect.durationInFrames}
            fps={effect.fps}
            width={effect.width}
            height={effect.height}
            schema={effectPropsSchema}
            defaultProps={effect.defaultProps}
          />
        ))}
      </Folder>
    </>
  );
};
