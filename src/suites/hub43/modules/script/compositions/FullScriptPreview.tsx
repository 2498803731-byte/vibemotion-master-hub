import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { z } from 'zod';
import { SAFE_ZONE, FONT_MONO, FONT_SANS, STAGE_SCALE, CANVAS_W, CANVAS_H, LOGICAL_W, LOGICAL_H } from '../components/shared';
import { SCRIPT_SHOTS } from '../data/scriptShots';
import { Shot01OpeningHook, shot01DefaultProps } from './Shot01OpeningHook';
import { Shot02KineticRhythm, shot02DefaultProps } from './Shot02KineticRhythm';
import { Shot03LocalH3Workflow, shot03DefaultProps } from './Shot03LocalH3Workflow';
import { Shot04AntigravityAutoEdit, shot04DefaultProps } from './Shot04AntigravityAutoEdit';
import { Shot05SkillAnatomy, shot05DefaultProps } from './Shot05SkillAnatomy';
import { Shot06EditorValue, shot06DefaultProps } from './Shot06EditorValue';
import { Shot07VerticalCTA, shot07DefaultProps } from './Shot07VerticalCTA';

export const fullScriptSchema = z.object({
  hookQuestion: z.string(),
  ctaMode: z.enum(['comment', 'group']),
  ctaCommentText: z.string(),
  ctaGroupText: z.string(),
  showShotBadge: z.boolean(),
  showSafeZone: z.boolean().optional(),
});

export type FullScriptProps = z.infer<typeof fullScriptSchema>;

export const fullScriptDefaultProps: FullScriptProps = {
  hookQuestion: shot01DefaultProps.hookQuestion,
  ctaMode: shot07DefaultProps.ctaMode,
  ctaCommentText: shot07DefaultProps.ctaCommentText,
  ctaGroupText: shot07DefaultProps.ctaGroupText,
  showShotBadge: false,
  showSafeZone: false,
};

const ShotHudOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const current =
    SCRIPT_SHOTS.find(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    ) ?? SCRIPT_SHOTS[0];

  const badgeBg =
    current.origin === '3d-custom'
      ? '#F5DA42'
      : current.origin === 'mg-new'
        ? '#00F0FF'
        : '#A78BFA';

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: CANVAS_W,
        height: CANVAS_H,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: LOGICAL_W,
          height: LOGICAL_H,
          transform: `scale(${STAGE_SCALE})`,
          transformOrigin: 'top left',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top - 40,
            left: SAFE_ZONE.left,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 10px',
            borderRadius: 8,
            backgroundColor: 'rgba(10, 12, 18, 0.82)',
            border: `1px solid ${badgeBg}`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              fontWeight: 900,
              color: '#0A0D14',
              backgroundColor: badgeBg,
              padding: '2px 6px',
              borderRadius: 4,
            }}
          >
            {current.shotNumber}
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>
            {current.originLabel}
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: '#9CA3AF' }}>
            {current.timecode}
          </span>
        </div>
      </div>
    </div>
  );
};

export const FullScriptPreview: React.FC<FullScriptProps> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0B0F' }}>
      <Sequence from={0} durationInFrames={180}>
        <Shot01OpeningHook
          {...shot01DefaultProps}
          hookQuestion={props.hookQuestion}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      <Sequence from={180} durationInFrames={210}>
        <Shot02KineticRhythm
          {...shot02DefaultProps}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      <Sequence from={390} durationInFrames={240}>
        <Shot03LocalH3Workflow
          {...shot03DefaultProps}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      <Sequence from={630} durationInFrames={240}>
        <Shot04AntigravityAutoEdit
          {...shot04DefaultProps}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      <Sequence from={870} durationInFrames={300}>
        <Shot05SkillAnatomy
          {...shot05DefaultProps}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      <Sequence from={1170} durationInFrames={240}>
        <Shot06EditorValue
          {...shot06DefaultProps}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      <Sequence from={1410} durationInFrames={210}>
        <Shot07VerticalCTA
          {...shot07DefaultProps}
          ctaMode={props.ctaMode}
          ctaCommentText={props.ctaCommentText}
          ctaGroupText={props.ctaGroupText}
          showSafeZone={props.showSafeZone}
        />
      </Sequence>

      {props.showShotBadge && <ShotHudOverlay />}
    </AbsoluteFill>
  );
};
