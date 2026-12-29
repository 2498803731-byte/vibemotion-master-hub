import React from 'react';
import { Folder } from 'remotion';
import { RemotionRoot as Top40Root } from './suites/top40/Root';
import { RemotionRoot as Hub43Root } from './suites/hub43/Root';
import { RemotionRoot as AiReal12Root } from './suites/aireal12/Root';
import { RemotionRoot as Esther13Root } from './suites/esther13/Root';
import { RemotionRoot as Kae14Root } from './suites/kae14/Root';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="01-GitHub-Top40-Kinetic">
        <Top40Root />
      </Folder>
      <Folder name="02-All-MG-and-Blender3D-43">
        <Hub43Root />
      </Folder>
      <Folder name="03-AI-Real-DualAspect-12">
        <AiReal12Root />
      </Folder>
      <Folder name="04-Esther-Etiquette-Luxury-13">
        <Esther13Root />
      </Folder>
      <Folder name="05-KAE-AutoEdit-Cinema-14">
        <Kae14Root />
      </Folder>
    </>
  );
};
