import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  AdaptiveStage,
  AspectMode,
  easeSpring,
  FONT_MONO,
  FONT_SANS,
  getSafeZone,
  GridDraftingBackground,
} from '../components/shared';
import { MG01BlueprintCursorSwap, mg01DefaultProps } from './MG01BlueprintCursorSwap';
import { MG02DeskStoryboardPrompt, mg02DefaultProps } from './MG02DeskStoryboardPrompt';
import { MG03SplitFlapPricing4K, mg03DefaultProps } from './MG03SplitFlapPricing4K';
import { MG04PinboardColorCompare, mg04DefaultProps } from './MG04PinboardColorCompare';
import { MG05BinderArenaLeaderboard, mg05DefaultProps } from './MG05BinderArenaLeaderboard';
import { MG06DualTabletTechHUD, mg06DefaultProps } from './MG06DualTabletTechHUD';
import { Blender3DShowcase } from './Blender3DShowcase';

export const masterShowreelSchema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  title: z.string().default('被 AI “真实了！”'),
  tagline: z.string().default('REMOTION 4.0 + BLENDER 4.2 · 复刻样片'),
  accentLime: z.string().default('#B8E858'),
  include3D: z.boolean().default(true),
  showSafeZone: z.boolean().default(false),
});

export type MasterShowreelProps = z.infer<typeof masterShowreelSchema>;

export const masterShowreelDefaultProps: MasterShowreelProps = {
  aspect: '9:16',
  title: '被 AI “真实了！”',
  tagline: 'REMOTION 4.0 + BLENDER 4.2 · 复刻样片',
  accentLime: '#B8E858',
  include3D: true,
  showSafeZone: false,
};

// Intro (60f) + 6 MG clips (120f each = 720f) + 4 Blender 3D clips (90f each = 360f) = 1140 frames (38.0s @ 30fps)
export const MASTER_DURATION = 1140;

const IntroBumper: React.FC<{ aspect: AspectMode; title: string; tagline: string; accentLime: string; showSafeZone: boolean }> = ({
  aspect,
  title,
  tagline,
  accentLime,
  showSafeZone,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = aspect === '9:16';
  const sz = getSafeZone(aspect);
  const pop = easeSpring(frame, fps, 4, 14, 145);

  return (
    <AdaptiveStage aspect={aspect} showSafeZone={showSafeZone}>
      <GridDraftingBackground bg="#0E1118" lineColor="rgba(255,255,255,0.06)" size={32} />
      <div
        style={{
          position: 'absolute',
          top: sz.top,
          bottom: sz.bottom,
          left: sz.left,
          right: sz.right,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: FONT_SANS,
          transform: `scale(${0.86 + 0.14 * pop})`,
          opacity: pop,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13.5,
            fontWeight: 800,
            color: '#0E1118',
            backgroundColor: accentLime,
            padding: '5px 16px',
            borderRadius: 99,
            letterSpacing: 2,
            marginBottom: 20,
          }}
        >
          VIBE RECREATION · {aspect} EDITION
        </div>
        <div style={{ fontSize: isV ? 58 : 78, fontWeight: 900, color: '#FFFFFF', letterSpacing: 2 }}>
          {title}
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: isV ? 16 : 20, color: '#9BA5BE', marginTop: 18 }}>
          {tagline}
        </div>
      </div>
    </AdaptiveStage>
  );
};

export const MasterShowreel: React.FC<MasterShowreelProps> = (props) => {
  const asp = props.aspect as AspectMode;
  const szFlag = props.showSafeZone;

  return (
    <>
      {/* 0:00 - 0:02 Intro */}
      <Sequence from={0} durationInFrames={60}>
        <IntroBumper aspect={asp} title={props.title} tagline={props.tagline} accentLime={props.accentLime} showSafeZone={szFlag} />
      </Sequence>

      {/* 0:02 - 0:06 MG01 Blueprint Cursor Swap ("render -> 渲染") */}
      <Sequence from={60} durationInFrames={120}>
        <MG01BlueprintCursorSwap {...mg01DefaultProps} aspect={asp} showSafeZone={szFlag} accentLime={props.accentLime} />
      </Sequence>

      {/* 0:06 - 0:09 3D-01 Translucent VHS -> Portable Deck */}
      {props.include3D && (
        <Sequence from={180} durationInFrames={90}>
          <Blender3DShowcase aspect={asp} selectedSceneIndex={0} showHudOverlay={false} hudAccent={props.accentLime} showSafeZone={szFlag} />
        </Sequence>
      )}

      {/* 0:09 - 0:13 MG02 Flat-Lay Storyboard & Prompt */}
      <Sequence from={270} durationInFrames={120}>
        <MG02DeskStoryboardPrompt {...mg02DefaultProps} aspect={asp} showSafeZone={szFlag} accentLime={props.accentLime} />
      </Sequence>

      {/* 0:13 - 0:17 MG03 4K Prime + Split-Flap Pricing Counter */}
      <Sequence from={390} durationInFrames={120}>
        <MG03SplitFlapPricing4K {...mg03DefaultProps} aspect={asp} showSafeZone={szFlag} />
      </Sequence>

      {/* 0:17 - 0:21 MG04 Pinboard Color Compare */}
      <Sequence from={510} durationInFrames={120}>
        <MG04PinboardColorCompare {...mg04DefaultProps} aspect={asp} showSafeZone={szFlag} />
      </Sequence>

      {/* 0:21 - 0:24 3D-02 Retro Rangefinder Camera + Cyan/Orange Filter Peel */}
      {props.include3D && (
        <Sequence from={630} durationInFrames={90}>
          <Blender3DShowcase aspect={asp} selectedSceneIndex={1} showHudOverlay={false} hudAccent={props.accentLime} showSafeZone={szFlag} />
        </Sequence>
      )}

      {/* 0:24 - 0:28 MG05 Spiral Ring-Binder Arena Leaderboard */}
      <Sequence from={720} durationInFrames={120}>
        <MG05BinderArenaLeaderboard {...mg05DefaultProps} aspect={asp} showSafeZone={szFlag} />
      </Sequence>

      {/* 0:28 - 0:32 MG06 Dual Tech Blueprint Tablets + Calendar */}
      <Sequence from={840} durationInFrames={120}>
        <MG06DualTabletTechHUD {...mg06DefaultProps} aspect={asp} showSafeZone={szFlag} />
      </Sequence>

      {/* 0:32 - 0:35 3D-03 Motorized Model Drawer Opening */}
      {props.include3D && (
        <Sequence from={960} durationInFrames={90}>
          <Blender3DShowcase aspect={asp} selectedSceneIndex={2} showHudOverlay={false} hudAccent={props.accentLime} showSafeZone={szFlag} />
        </Sequence>
      )}

      {/* 0:35 - 0:38 3D-04 Outro Mechanical Keycaps (点赞/收藏/转发) */}
      {props.include3D && (
        <Sequence from={1050} durationInFrames={90}>
          <Blender3DShowcase aspect={asp} selectedSceneIndex={3} showHudOverlay={false} hudAccent={props.accentLime} showSafeZone={szFlag} />
        </Sequence>
      )}
    </>
  );
};
