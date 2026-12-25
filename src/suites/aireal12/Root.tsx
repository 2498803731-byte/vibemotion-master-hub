import React from 'react';
import { Composition } from 'remotion';
import { ASPECT_CONFIG, FPS } from './components/shared';
import { MG01BlueprintCursorSwap, mg01Schema, mg01DefaultProps } from './compositions/MG01BlueprintCursorSwap';
import { MG02DeskStoryboardPrompt, mg02Schema, mg02DefaultProps } from './compositions/MG02DeskStoryboardPrompt';
import { MG03SplitFlapPricing4K, mg03Schema, mg03DefaultProps } from './compositions/MG03SplitFlapPricing4K';
import { MG04PinboardColorCompare, mg04Schema, mg04DefaultProps } from './compositions/MG04PinboardColorCompare';
import { MG05BinderArenaLeaderboard, mg05Schema, mg05DefaultProps } from './compositions/MG05BinderArenaLeaderboard';
import { MG06DualTabletTechHUD, mg06Schema, mg06DefaultProps } from './compositions/MG06DualTabletTechHUD';
import { Blender3DShowcase, blenderShowcaseSchema, blenderShowcaseDefaultProps } from './compositions/Blender3DShowcase';
import { MasterShowreel, masterShowreelSchema, masterShowreelDefaultProps, MASTER_DURATION } from './compositions/MasterShowreel';

const V = ASPECT_CONFIG['9:16'];
const H = ASPECT_CONFIG['16:9'];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ===== MASTER SHOWREELS (9:16 & 16:9) ===== */}
      <Composition
        id="MasterShowreel-9x16"
        component={MasterShowreel}
        durationInFrames={MASTER_DURATION}
        fps={FPS}
        width={V.canvasW}
        height={V.canvasH}
        schema={masterShowreelSchema}
        defaultProps={{ ...masterShowreelDefaultProps, aspect: '9:16' }}
      />
      <Composition
        id="MasterShowreel-16x9"
        component={MasterShowreel}
        durationInFrames={MASTER_DURATION}
        fps={FPS}
        width={H.canvasW}
        height={H.canvasH}
        schema={masterShowreelSchema}
        defaultProps={{ ...masterShowreelDefaultProps, aspect: '16:9' }}
      />

      {/* ===== INDIVIDUAL MG TEMPLATES (BOTH 9:16 & 16:9) ===== */}
      <Composition id="MG01-BlueprintCursorSwap-9x16" component={MG01BlueprintCursorSwap} durationInFrames={120} fps={FPS} width={V.canvasW} height={V.canvasH} schema={mg01Schema} defaultProps={{ ...mg01DefaultProps, aspect: '9:16' }} />
      <Composition id="MG01-BlueprintCursorSwap-16x9" component={MG01BlueprintCursorSwap} durationInFrames={120} fps={FPS} width={H.canvasW} height={H.canvasH} schema={mg01Schema} defaultProps={{ ...mg01DefaultProps, aspect: '16:9' }} />

      <Composition id="MG02-DeskStoryboardPrompt-9x16" component={MG02DeskStoryboardPrompt} durationInFrames={120} fps={FPS} width={V.canvasW} height={V.canvasH} schema={mg02Schema} defaultProps={{ ...mg02DefaultProps, aspect: '9:16' }} />
      <Composition id="MG02-DeskStoryboardPrompt-16x9" component={MG02DeskStoryboardPrompt} durationInFrames={120} fps={FPS} width={H.canvasW} height={H.canvasH} schema={mg02Schema} defaultProps={{ ...mg02DefaultProps, aspect: '16:9' }} />

      <Composition id="MG03-SplitFlapPricing4K-9x16" component={MG03SplitFlapPricing4K} durationInFrames={120} fps={FPS} width={V.canvasW} height={V.canvasH} schema={mg03Schema} defaultProps={{ ...mg03DefaultProps, aspect: '9:16' }} />
      <Composition id="MG03-SplitFlapPricing4K-16x9" component={MG03SplitFlapPricing4K} durationInFrames={120} fps={FPS} width={H.canvasW} height={H.canvasH} schema={mg03Schema} defaultProps={{ ...mg03DefaultProps, aspect: '16:9' }} />

      <Composition id="MG04-PinboardColorCompare-9x16" component={MG04PinboardColorCompare} durationInFrames={120} fps={FPS} width={V.canvasW} height={V.canvasH} schema={mg04Schema} defaultProps={{ ...mg04DefaultProps, aspect: '9:16' }} />
      <Composition id="MG04-PinboardColorCompare-16x9" component={MG04PinboardColorCompare} durationInFrames={120} fps={FPS} width={H.canvasW} height={H.canvasH} schema={mg04Schema} defaultProps={{ ...mg04DefaultProps, aspect: '16:9' }} />

      <Composition id="MG05-BinderArenaLeaderboard-9x16" component={MG05BinderArenaLeaderboard} durationInFrames={120} fps={FPS} width={V.canvasW} height={V.canvasH} schema={mg05Schema} defaultProps={{ ...mg05DefaultProps, aspect: '9:16' }} />
      <Composition id="MG05-BinderArenaLeaderboard-16x9" component={MG05BinderArenaLeaderboard} durationInFrames={120} fps={FPS} width={H.canvasW} height={H.canvasH} schema={mg05Schema} defaultProps={{ ...mg05DefaultProps, aspect: '16:9' }} />

      <Composition id="MG06-DualTabletTechHUD-9x16" component={MG06DualTabletTechHUD} durationInFrames={120} fps={FPS} width={V.canvasW} height={V.canvasH} schema={mg06Schema} defaultProps={{ ...mg06DefaultProps, aspect: '9:16' }} />
      <Composition id="MG06-DualTabletTechHUD-16x9" component={MG06DualTabletTechHUD} durationInFrames={120} fps={FPS} width={H.canvasW} height={H.canvasH} schema={mg06Schema} defaultProps={{ ...mg06DefaultProps, aspect: '16:9' }} />

      {/* ===== BLENDER 3D SHOWCASES (BOTH 9:16 & 16:9) ===== */}
      <Composition id="Blender3DShowcase-9x16" component={Blender3DShowcase} durationInFrames={360} fps={FPS} width={V.canvasW} height={V.canvasH} schema={blenderShowcaseSchema} defaultProps={{ ...blenderShowcaseDefaultProps, aspect: '9:16' }} />
      <Composition id="Blender3DShowcase-16x9" component={Blender3DShowcase} durationInFrames={360} fps={FPS} width={H.canvasW} height={H.canvasH} schema={blenderShowcaseSchema} defaultProps={{ ...blenderShowcaseDefaultProps, aspect: '16:9' }} />
    </>
  );
};
