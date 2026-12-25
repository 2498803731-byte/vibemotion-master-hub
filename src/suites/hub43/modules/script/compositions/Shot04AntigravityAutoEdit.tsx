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

export const shot04Schema = z.object({
  skillName: z.string(),
  agentName: z.string(),
  accentBlue: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot04Props = z.infer<typeof shot04Schema>;

export const shot04DefaultProps: Shot04Props = {
  skillName: '口播动画 Skill',
  agentName: 'Antigravity',
  accentBlue: '#5B86FF',
  showSafeZone: false,
};

export const Shot04AntigravityAutoEdit: React.FC<Shot04Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase2 = frame >= 82;
  const f2 = Math.max(0, frame - 82);

  // Flash cut at 82f right after cube impact
  const flash = frame >= 78 && frame <= 87 ? Math.max(0, 1 - Math.abs(frame - 82) / 5) * 0.8 : 0;

  // Phase 2: Two cards magnetically merge into Antigravity core
  const mergeT = clampInterp(f2, [10, 40], [0, 1]);
  const corePulse = easeSpring(f2, fps, 36, 10, 180);
  const playhead = clampInterp(f2, [58, 146], [0.05, 0.96]);
  const exportPop = easeSpring(f2, fps, 128, 12, 165);

  const tracks = [
    {
      code: 'T1',
      name: '字幕轨',
      detail: '自动语义断句 & 重点高亮',
      color: '#38BDF8',
      delay: 48,
      blocks: [
        { l: '4%', w: '26%' },
        { l: '33%', w: '32%' },
        { l: '68%', w: '28%' },
      ],
    },
    {
      code: 'T2',
      name: '动效轨',
      detail: 'MG 卡片 + 弹性放大卡点',
      color: '#A78BFA',
      delay: 60,
      blocks: [
        { l: '10%', w: '22%' },
        { l: '42%', w: '26%' },
        { l: '74%', w: '22%' },
      ],
    },
    {
      code: 'T3',
      name: '音效轨',
      detail: 'Whoosh / Pop / Ding 落点',
      color: '#FBBF24',
      delay: 72,
      blocks: [
        { l: '8%', w: '10%' },
        { l: '33%', w: '12%' },
        { l: '60%', w: '10%' },
        { l: '80%', w: '14%' },
      ],
    },
    {
      code: 'T4',
      name: '配乐轨',
      detail: 'BGM 节奏铺底 & 人声自动闪避',
      color: '#34D399',
      delay: 84,
      blocks: [{ l: '2%', w: '96%' }],
    },
  ];

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#0A0C12', overflow: 'hidden' }}>
        {/* PHASE 1 (0-82f): Custom Blender 3D-05 Antigravity Metal Cube Impact */}
        {!isPhase2 && (
          <AbsoluteFill>
            <Video
              src={staticFile('blender-autoedit/05_metal_cube_impact.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 8,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                opacity: easeSpring(frame, fps, 6, 15, 140),
              }}
            >
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: 11,
                  backgroundColor: 'rgba(12, 14, 20, 0.82)',
                  border: `1.5px solid ${props.accentBlue}`,
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13.5,
                    fontWeight: 900,
                    backgroundColor: '#F5DA42',
                    color: '#0D1017',
                    padding: '3px 8px',
                    borderRadius: 5,
                  }}
                >
                  STEP 02
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, color: '#FFFFFF' }}>
                  交给 {props.agentName} 自动做后期
                </span>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2 (82-240f): Drag-and-Drop Material + Skill -> 4-Track Auto-Edit Timeline */}
        {isPhase2 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 28%, #1C2338 0%, #0C0E15 70%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 10,
                bottom: SAFE_ZONE.bottom + 10,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* TOP MERGE STAGE: Material + Skill -> Flowing cleanly into Antigravity Hub */}
              <div
                style={{
                  position: 'relative',
                  height: 238,
                  borderRadius: 18,
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                  padding: '20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                {/* Clean side-by-side Input A + Input B with pulsing '+' badge */}
                <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div
                    style={{
                      flex: 1,
                      padding: '12px 14px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(0, 240, 255, 0.14)',
                      border: '1.5px solid #00F0FF',
                      boxShadow: '0 8px 24px rgba(0,240,255,0.16)',
                      transform: `translateY(${(1 - mergeT) * -14}px)`,
                      opacity: 0.4 + mergeT * 0.6,
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: '#00F0FF', fontWeight: 800 }}>INPUT A · VIDEO</div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 18.5, fontWeight: 900, color: '#FFFFFF', marginTop: 3 }}>
                      H3 口播素材.mp4
                    </div>
                  </div>

                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255,255,255,0.12)',
                      border: '1.5px solid rgba(255,255,255,0.3)',
                      color: '#FFFFFF',
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    +
                  </div>

                  <div
                    style={{
                      flex: 1,
                      padding: '12px 14px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(245, 218, 66, 0.15)',
                      border: '1.5px solid #F5DA42',
                      boxShadow: '0 8px 24px rgba(245,218,66,0.16)',
                      transform: `translateY(${(1 - mergeT) * -14}px)`,
                      opacity: 0.4 + mergeT * 0.6,
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: '#F5DA42', fontWeight: 800 }}>INPUT B · SKILL</div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 18.5, fontWeight: 900, color: '#FFFFFF', marginTop: 3 }}>
                      {props.skillName}
                    </div>
                  </div>
                </div>

                {/* Animated Downward Flow Indicator */}
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: '#8FB5FF', letterSpacing: 3, opacity: mergeT }}>
                  ▼ AUTO PIPELINE ▼
                </div>

                {/* Central Antigravity Core Hub */}
                <div
                  style={{
                    padding: '12px 28px',
                    borderRadius: 16,
                    background: 'linear-gradient(135deg, #4F7BFF 0%, #805BFF 100%)',
                    boxShadow: `0 0 ${24 + corePulse * 24}px rgba(91,134,255,0.65)`,
                    transform: `scale(${0.88 + corePulse * 0.14})`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: '#0C1020', backgroundColor: '#FFFFFF', padding: '3px 8px', borderRadius: 6 }}>
                    AGENT
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 900, color: '#FFFFFF' }}>
                    {props.agentName}
                  </span>
                </div>
              </div>

              {/* BOTTOM MULTI-TRACK AUTO-EDITING TIMELINE */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: 18,
                  backgroundColor: 'rgba(16, 20, 30, 0.94)',
                  border: '1.5px solid rgba(255,255,255,0.14)',
                  padding: '16px 16px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 13,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: '#9EB4E0' }}>
                    AUTO MULTI-TRACK TIMELINE · 4 TRACKS
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 15,
                      fontWeight: 900,
                      color: '#0A1610',
                      backgroundColor: '#39F28E',
                      padding: '4px 12px',
                      borderRadius: 999,
                      opacity: exportPop,
                      transform: `scale(${0.8 + exportPop * 0.2})`,
                    }}
                  >
                    ✓ 全自动出片
                  </span>
                </div>

                {/* 4 Animated Tracks */}
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {tracks.map((tr) => {
                    const sp = easeSpring(f2, fps, tr.delay, 14, 150);
                    return (
                      <div
                        key={tr.code}
                        style={{
                          opacity: sp,
                          transform: `translateY(${(1 - sp) * 20}px)`,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span
                              style={{
                                fontFamily: FONT_MONO,
                                fontSize: 12,
                                fontWeight: 900,
                                color: '#0A0D14',
                                backgroundColor: tr.color,
                                padding: '2px 7px',
                                borderRadius: 5,
                              }}
                            >
                              {tr.code}
                            </span>
                            <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: '#FFFFFF' }}>
                              {tr.name}
                            </span>
                          </div>
                          <span style={{ fontFamily: FONT_SANS, fontSize: 14.5, color: 'rgba(215,224,242,0.7)' }}>
                            {tr.detail}
                          </span>
                        </div>
                        <div
                          style={{
                            position: 'relative',
                            height: 36,
                            borderRadius: 8,
                            backgroundColor: 'rgba(255,255,255,0.05)',
                            overflow: 'hidden',
                          }}
                        >
                          {tr.blocks.map((blk, bi) => (
                            <div
                              key={bi}
                              style={{
                                position: 'absolute',
                                left: blk.l,
                                top: 4,
                                bottom: 4,
                                width: blk.w,
                                borderRadius: 6,
                                backgroundColor: `${tr.color}38`,
                                border: `1.5px solid ${tr.color}`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}

                  {/* Sweeping Timeline Playhead */}
                  {f2 >= 56 && (
                    <div
                      style={{
                        position: 'absolute',
                        left: `${playhead * 100}%`,
                        top: 0,
                        bottom: 0,
                        width: 2.5,
                        backgroundColor: '#FFFFFF',
                        boxShadow: '0 0 12px #00F0FF',
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {flash > 0 && (
          <AbsoluteFill style={{ backgroundColor: '#FFFFFF', opacity: flash, pointerEvents: 'none' }} />
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
