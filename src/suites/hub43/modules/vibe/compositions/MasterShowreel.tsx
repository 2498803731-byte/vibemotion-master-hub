import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';
import { MG01CalendarNotebook, mg01DefaultProps } from './MG01CalendarNotebook';
import { MG02GlassFolderFan, mg02DefaultProps } from './MG02GlassFolderFan';
import { MG03TimelineCompare, mg03DefaultProps } from './MG03TimelineCompare';
import { MG04EditorialNewspaper, mg04DefaultProps } from './MG04EditorialNewspaper';
import { MG05GlowingSplinePath, mg05DefaultProps } from './MG05GlowingSplinePath';
import { MG06KineticPortraitType, mg06DefaultProps } from './MG06KineticPortraitType';
import { MG07PromptTerminalUI, mg07DefaultProps } from './MG07PromptTerminalUI';
import { Blender3DShowcase } from './Blender3DShowcase';

export const masterShowreelSchema = z.object({
  title: z.string(),
  tagline: z.string(),
  accentColor: z.string(),
  include3D: z.boolean(),
  showSafeZone: z.boolean().optional(),
});

export type MasterShowreelProps = z.infer<typeof masterShowreelSchema>;

export const masterShowreelDefaultProps: MasterShowreelProps = {
  title: '万物皆可 Vibe',
  tagline: '9:16 短视频安全区模板 · 无字幕纯净版',
  accentColor: '#F5DA42',
  include3D: true,
  showSafeZone: false,
};

const IntroBumper: React.FC<{ title: string; tagline: string; accent: string }> = ({ title, tagline, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = easeSpring(frame, fps, 4, 15, 110);
  const out = clampInterp(frame, [50, 60], [1, 0]);
  return (
    <VerticalStage>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 42%, #22242E 0%, #0E1015 100%)',
          opacity: out,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top,
            bottom: SAFE_ZONE.bottom,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.right,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              letterSpacing: 3,
              color: accent,
              border: `1.5px solid ${accent}`,
              padding: '6px 16px',
              borderRadius: 999,
              marginBottom: 26,
              opacity: s,
            }}
          >
            9:16 REMOTION × BLENDER 4.2
          </div>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 72,
              fontWeight: 900,
              color: '#FFFFFF',
              textAlign: 'center',
              transform: `translateY(${(1 - s) * 32}px)`,
              opacity: s,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 22,
              color: 'rgba(255,255,255,0.74)',
              textAlign: 'center',
              marginTop: 18,
              opacity: s,
            }}
          >
            {tagline}
          </div>
          <div
            style={{
              marginTop: 44,
              display: 'flex',
              gap: 12,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              color: 'rgba(255,255,255,0.52)',
            }}
          >
            <span>1080×1920</span>
            <span>·</span>
            <span>剪映安全区对齐</span>
            <span>·</span>
            <span>无字幕纯净模板</span>
          </div>
        </div>
      </AbsoluteFill>
    </VerticalStage>
  );
};

export const MASTER_DURATION = 1440;

export const MasterShowreel: React.FC<MasterShowreelProps> = (props) => {
  const safeOverlay = Boolean(props.showSafeZone);
  return (
    <AbsoluteFill style={{ backgroundColor: '#0E1015' }}>
      <Sequence from={0} durationInFrames={60}>
        <IntroBumper title={props.title} tagline={props.tagline} accent={props.accentColor} />
      </Sequence>
      <Sequence from={60} durationInFrames={120}>
        <MG01CalendarNotebook {...mg01DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      {props.include3D && (
        <Sequence from={180} durationInFrames={90}>
          <Blender3DShowcase selectedSceneIndex={0} showHudOverlay={false} hudAccent={props.accentColor} showSafeZone={safeOverlay} />
        </Sequence>
      )}
      <Sequence from={270} durationInFrames={120}>
        <MG02GlassFolderFan {...mg02DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      <Sequence from={390} durationInFrames={120}>
        <MG03TimelineCompare {...mg03DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      {props.include3D && (
        <Sequence from={510} durationInFrames={90}>
          <Blender3DShowcase selectedSceneIndex={1} showHudOverlay={false} hudAccent={props.accentColor} showSafeZone={safeOverlay} />
        </Sequence>
      )}
      <Sequence from={600} durationInFrames={120}>
        <MG04EditorialNewspaper {...mg04DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      {props.include3D && (
        <Sequence from={720} durationInFrames={90}>
          <Blender3DShowcase selectedSceneIndex={2} showHudOverlay={false} hudAccent={props.accentColor} showSafeZone={safeOverlay} />
        </Sequence>
      )}
      {props.include3D && (
        <Sequence from={810} durationInFrames={90}>
          <Blender3DShowcase selectedSceneIndex={3} showHudOverlay={false} hudAccent={props.accentColor} showSafeZone={safeOverlay} />
        </Sequence>
      )}
      <Sequence from={900} durationInFrames={120}>
        <MG05GlowingSplinePath {...mg05DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      {props.include3D && (
        <Sequence from={1020} durationInFrames={90}>
          <Blender3DShowcase selectedSceneIndex={4} showHudOverlay={false} hudAccent={props.accentColor} showSafeZone={safeOverlay} />
        </Sequence>
      )}
      <Sequence from={1110} durationInFrames={120}>
        <MG06KineticPortraitType {...mg06DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      <Sequence from={1230} durationInFrames={120}>
        <MG07PromptTerminalUI {...mg07DefaultProps} showSafeZone={safeOverlay} />
      </Sequence>
      {props.include3D && (
        <Sequence from={1350} durationInFrames={90}>
          <Blender3DShowcase selectedSceneIndex={5} showHudOverlay={false} hudAccent={props.accentColor} showSafeZone={safeOverlay} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
