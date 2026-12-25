import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const shot01Schema = z.object({
  hookQuestion: z.string(),
  accentColor: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot01Props = z.infer<typeof shot01Schema>;

export const shot01DefaultProps: Shot01Props = {
  hookQuestion: '剪辑师还有必要存在吗？',
  accentColor: '#00F0FF',
  showSafeZone: false,
};

export const Shot01OpeningHook: React.FC<Shot01Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase2 = frame >= 90;
  const f2 = Math.max(0, frame - 90);

  // Flash transition at frame 90
  const flashOpacity =
    frame >= 86 && frame <= 96
      ? Math.max(0, 1 - Math.abs(frame - 90) / 5) * 0.72
      : 0;

  const chips = [
    { label: '人像', delay: 12, color: '#00F0FF' },
    { label: '字幕', delay: 22, color: '#7AA7FF' },
    { label: '动效', delay: 32, color: '#C084FC' },
    { label: '音效', delay: 42, color: '#F5DA42' },
  ];

  const badgeIn = easeSpring(frame, fps, 52, 14, 150);
  const qIn = easeSpring(f2, fps, 8, 13, 145);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#0A0B0F', overflow: 'hidden' }}>
        {/* PHASE 1 (0-90f): Custom Blender 3D-01 Retro CRT Desk */}
        {!isPhase2 && (
          <AbsoluteFill>
            <Video
              src={staticFile('blender-autoedit/01_retro_crt_desk.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />
            {/* Subtle top vignette for crisp readability */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 360,
                background: 'linear-gradient(180deg, rgba(10,12,18,0.82) 0%, rgba(10,12,18,0) 100%)',
              }}
            />

            {/* Top Safe-Zone Floating Stack: 4 Elements -> 100% AI Auto-Edit */}
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 10,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {chips.map((chip) => {
                  const sp = easeSpring(frame, fps, chip.delay, 14, 160);
                  return (
                    <div
                      key={chip.label}
                      style={{
                        padding: '8px 18px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(14, 17, 24, 0.78)',
                        border: `1.5px solid ${chip.color}`,
                        color: '#FFFFFF',
                        fontFamily: FONT_SANS,
                        fontSize: 22,
                        fontWeight: 800,
                        boxShadow: `0 6px 20px ${chip.color}33`,
                        opacity: sp,
                        transform: `translateY(${(1 - sp) * 18}px) scale(${0.86 + sp * 0.14})`,
                      }}
                    >
                      <span style={{ color: chip.color, marginRight: 6 }}>●</span>
                      {chip.label}
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '10px 20px',
                  borderRadius: 12,
                  background: `linear-gradient(90deg, ${props.accentColor}26, rgba(91,134,255,0.28))`,
                  border: `1.5px solid ${props.accentColor}`,
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  opacity: badgeIn,
                  transform: `translateX(${(1 - badgeIn) * -22}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 800,
                    color: '#0A0D14',
                    backgroundColor: props.accentColor,
                    padding: '3px 8px',
                    borderRadius: 5,
                  }}
                >
                  100% AI
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: '#FFFFFF' }}>
                  全流程自动剪辑
                </span>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2 (90-180f): Custom Blender 3D-03 Boxing Ring Showdown */}
        {isPhase2 && (
          <AbsoluteFill>
            <Video
              src={staticFile('blender-autoedit/03_boxing_ring_arena.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />

            {/* Dramatic Question Hook strictly inside Upper Safe Zone */}
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 8,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 10,
                opacity: qIn,
                transform: `translateY(${(1 - qIn) * -24}px) scale(${0.92 + qIn * 0.08})`,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '5px 14px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(235, 64, 72, 0.24)',
                  border: '1px solid #FF5964',
                  color: '#FF8A92',
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                VS 2026 · AI AUTO-EDIT
              </div>
              <div
                style={{
                  padding: '14px 20px',
                  borderRadius: 16,
                  backgroundColor: 'rgba(12, 13, 18, 0.78)',
                  border: '1.5px solid rgba(255,255,255,0.22)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 40,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                    letterSpacing: 0.5,
                  }}
                >
                  {props.hookQuestion}
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* Crisp white flash transition */}
        {flashOpacity > 0 && (
          <AbsoluteFill
            style={{
              backgroundColor: '#FFFFFF',
              opacity: flashOpacity,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Smooth tail fade for seamless chaining */}
        <AbsoluteFill
          style={{
            backgroundColor: '#0A0B0F',
            opacity: clampInterp(frame, [174, 180], [0, 0.35]),
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    </VerticalStage>
  );
};
