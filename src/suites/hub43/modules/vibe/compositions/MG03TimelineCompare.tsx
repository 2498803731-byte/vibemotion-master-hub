import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const mg03Schema = z.object({
  headerTitle: z.string(),
  badgeText: z.string(),
  leftFrameNum: z.string(),
  rightFrameNum: z.string(),
  compareCaption: z.string(),
  timecode: z.string(),
  accentYellow: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG03Props = z.infer<typeof mg03Schema>;

export const mg03DefaultProps: MG03Props = {
  headerTitle: 'Timeline',
  badgeText: '2 帧 / 66.7 ms',
  leftFrameNum: '118',
  rightFrameNum: '120',
  compareCaption: '同位置对照 · 潜空间漂移监测',
  timecode: '00:00:04:00',
  accentYellow: '#F6DE58',
  showSafeZone: false,
};

export const MG03TimelineCompare: React.FC<MG03Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = easeSpring(frame, fps, 6, 15, 115);
  const currentTick = clampInterp(frame, [10, 62], [115, 120]);
  const rulerW = SAFE_ZONE.width - 28;
  const playheadRelX = 14 + ((currentTick - 113) / 10) * rulerW;

  const wipeRatio =
    frame < 50
      ? 0.5
      : 0.5 + 0.34 * Math.sin(((frame - 50) / 36) * Math.PI);
  const computeDots = Math.min(6, Math.max(1, Math.floor(clampInterp(frame, [8, 70], [1, 6.9]))));

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill
        style={{
          backgroundColor: '#F3F2ED',
          backgroundImage: 'linear-gradient(to right, rgba(30,30,28,0.06) 1px, transparent 1px)',
          backgroundSize: '58px 58px',
          overflow: 'hidden',
        }}
      >
        {/* Full-height playhead hairline aligned inside Safe Zone */}
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left + playheadRelX,
            top: 0,
            bottom: 0,
            width: 2,
            backgroundColor: 'rgba(24,25,28,0.35)',
            zIndex: 4,
          }}
        />

        {/* Core Content Strictly Inside Jianying 9:16 Safe Zone */}
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 8,
            bottom: SAFE_ZONE.bottom + 8,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.right,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 48, fontWeight: 800, color: '#18191C', letterSpacing: -1 }}>
              {props.headerTitle}
            </div>
            <div
              style={{
                backgroundColor: props.accentYellow,
                padding: '9px 16px',
                borderRadius: 10,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: '#1A1B1E',
                boxShadow: '0 6px 18px rgba(246,222,88,0.4)',
              }}
            >
              {props.badgeText}
            </div>
          </div>

          {/* Horizontal Frame Ruler + Circular Playhead */}
          <div style={{ position: 'relative', height: 84, marginTop: 14 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '16px 4px 0',
                fontFamily: FONT_MONO,
                fontSize: 15,
                color: '#6E6D68',
              }}
            >
              {Array.from({ length: 11 }).map((_, idx) => {
                const num = 113 + idx;
                return (
                  <div key={num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 28 }}>
                    <span>{num}</span>
                    <div style={{ width: 1.5, height: 11, backgroundColor: 'rgba(30,30,28,0.28)', marginTop: 7 }} />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                position: 'absolute',
                left: playheadRelX - 26,
                top: 8,
                width: 52,
                height: 52,
                borderRadius: '50%',
                backgroundColor: '#16171A',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 700,
                boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
                zIndex: 8,
              }}
            >
              {Math.round(currentTick)}
            </div>
          </div>

          {/* Status Pills Row */}
          <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
            {[
              { label: '上一帧', bg: '#F7F6F2', border: 'rgba(30,30,28,0.14)' },
              { label: '同一位置', bg: '#FFFFFF', border: 'rgba(30,30,28,0.18)', active: true },
              { label: '下一帧', bg: '#F4DF95', border: 'rgba(210,175,65,0.45)' },
            ].map((pill, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  backgroundColor: pill.bg,
                  border: `1.5px solid ${pill.border}`,
                  borderRadius: 11,
                  padding: '12px 14px',
                  fontFamily: FONT_SANS,
                  fontSize: 19,
                  fontWeight: pill.active ? 700 : 600,
                  color: '#1D1E22',
                  boxShadow: pill.active ? '0 8px 20px rgba(0,0,0,0.08)' : 'none',
                  textAlign: 'center',
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>

          {/* Compute Cost Meter Strip */}
          <div style={{ padding: '16px 2px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: FONT_SANS, fontSize: 16, color: '#64635E', fontWeight: 600 }}>算力消耗</span>
              <div style={{ display: 'flex', gap: 6 }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      backgroundColor: i < computeDots ? '#1D1E22' : 'rgba(29,30,34,0.18)',
                    }}
                  />
                ))}
              </div>
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#706F69' }}>30 fps · STEP COMPARE</span>
          </div>

          {/* Main Split-Screen Frame Comparator Card */}
          <div
            style={{
              flex: 1,
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              padding: 14,
              boxShadow: '0 24px 52px rgba(0,0,0,0.14)',
              border: '1px solid rgba(30,30,28,0.1)',
              transform: `translateY(${(1 - cardIn) * 40}px) scale(${0.95 + cardIn * 0.05})`,
              opacity: cardIn,
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                position: 'relative',
                flex: 1,
                borderRadius: 15,
                overflow: 'hidden',
                backgroundColor: '#1E2028',
              }}
            >
              {/* RIGHT LAYER */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(145deg, #2D2A3E 0%, #5D3D52 50%, #C78A5B 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: 220,
                      height: 220,
                      borderRadius: '44% 56% 52% 48%',
                      background: 'radial-gradient(circle at 42% 38%, #FFD699, #C95B48 68%, #3B1E2E)',
                      transform: 'translate(16px, -8px) rotate(12deg)',
                      boxShadow: '0 0 60px rgba(255,160,90,0.45)',
                      border: '3px dashed rgba(255,255,255,0.45)',
                    }}
                  />
                  <div style={{ fontFamily: FONT_MONO, fontSize: 17, color: 'rgba(255,255,255,0.85)', marginTop: 22 }}>
                    LATENT DRIFT +4.8%
                  </div>
                </div>
              </div>

              {/* LEFT LAYER */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  clipPath: `inset(0 ${(1 - wipeRatio) * 100}% 0 0)`,
                  background: 'linear-gradient(145deg, #1E2738 0%, #375573 50%, #7BA7B8 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: 210,
                      height: 210,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 38% 36%, #FFF1D0, #5FA8D3 65%, #1B3B5F)',
                      boxShadow: '0 0 50px rgba(105,195,255,0.45)',
                      border: '3px solid rgba(255,255,255,0.75)',
                    }}
                  />
                  <div style={{ fontFamily: FONT_MONO, fontSize: 17, color: '#FFFFFF', marginTop: 22 }}>
                    KEYFRAME BASELINE
                  </div>
                </div>
              </div>

              {/* Frame Number Pills */}
              <div style={{ position: 'absolute', top: 14, left: 14, padding: '5px 12px', borderRadius: 9, backgroundColor: 'rgba(0,0,0,0.45)', color: '#FFF', fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700 }}>
                {props.leftFrameNum}
              </div>
              <div style={{ position: 'absolute', top: 14, right: 14, padding: '5px 12px', borderRadius: 9, backgroundColor: 'rgba(0,0,0,0.45)', color: '#FFF', fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700 }}>
                {props.rightFrameNum}
              </div>

              {/* Vertical Wipe Divider */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${wipeRatio * 100}%`,
                  width: 3,
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 0 14px rgba(0,0,0,0.5)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: -20,
                    transform: 'translateY(-50%)',
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(24,25,28,0.86)',
                    border: '2.5px solid #FFFFFF',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  ‹›
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 6px 4px' }}>
              <span style={{ fontFamily: FONT_SANS, fontSize: 17.5, fontWeight: 700, color: '#242529' }}>
                {props.compareCaption}
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#6E6D66' }}>
                {props.timecode}
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </VerticalStage>
  );
};
