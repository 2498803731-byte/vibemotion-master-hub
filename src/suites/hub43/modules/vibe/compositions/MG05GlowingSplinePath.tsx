import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_MONO,
  WaveformBars,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const mg05Schema = z.object({
  node1Title: z.string(),
  node1Sub: z.string(),
  node2Title: z.string(),
  node2Sub: z.string(),
  section3Title: z.string(),
  section4Title: z.string(),
  maxRefsCount: z.number(),
  maxShotSec: z.number(),
  splineColor: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG05Props = z.infer<typeof mg05Schema>;

export const mg05DefaultProps: MG05Props = {
  node1Title: '即梦 · Seedance 2.0',
  node1Sub: '多角色一致性 & 电影级光影',
  node2Title: '可灵 · Kling 3.0 Omni',
  node2Sub: '全模态参考 · 物理交互跃迁',
  section3Title: '全模态参考',
  section4Title: '原生音画同轨',
  maxRefsCount: 50,
  maxShotSec: 30,
  splineColor: '#5B86FF',
  showSafeZone: false,
};

function cubicPt(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): [number, number] {
  const mt = 1 - t;
  const x = mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0];
  const y = mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1];
  return [x, y];
}

export const MG05GlowingSplinePath: React.FC<MG05Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = clampInterp(frame, [0, 142], [0, 1]);
  const scrollY = progress * 1020;

  // Keep Bezier curve strictly clear of Douyin right action icons (x <= 580)
  const seg1: [[number, number], [number, number], [number, number], [number, number]] = [
    [115, 160],
    [115, 480],
    [555, 520],
    [545, 980],
  ];
  const seg2: [[number, number], [number, number], [number, number], [number, number]] = [
    [545, 980],
    [530, 1400],
    [120, 1420],
    [520, 1960],
  ];

  const orbPos =
    progress < 0.5
      ? cubicPt(progress * 2, ...seg1)
      : cubicPt((progress - 0.5) * 2, ...seg2);

  const pathD = `M ${seg1[0][0]} ${seg1[0][1]} C ${seg1[1][0]} ${seg1[1][1]}, ${seg1[2][0]} ${seg1[2][1]}, ${seg1[3][0]} ${seg1[3][1]} C ${seg2[1][0]} ${seg2[1][1]}, ${seg2[2][0]} ${seg2[2][1]}, ${seg2[3][0]} ${seg2[3][1]}`;
  const pathLength = 2500;

  const refCountVal = Math.round(clampInterp(frame, [96, 134], [1, props.maxRefsCount]));
  const m1In = easeSpring(frame, fps, 12, 16, 115);
  const m2In = easeSpring(frame, fps, 36, 16, 115);
  const m3In = easeSpring(frame, fps, 64, 16, 115);
  const m4In = easeSpring(frame, fps, 92, 16, 115);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #3A3842 0%, #2C2A34 45%, #23212A 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Precision Ruler placed along Safe-Zone Left Edge so it stays clear of Douyin Right Icons */}
        <div
          style={{
            position: 'absolute',
            left: 14,
            top: SAFE_ZONE.top,
            bottom: SAFE_ZONE.bottom,
            width: 18,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            opacity: 0.35,
            zIndex: 12,
          }}
        >
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} style={{ width: i % 5 === 0 ? 14 : 6, height: 1.5, backgroundColor: '#D6DAEB' }} />
          ))}
        </div>

        {/* Scrolling Infographic World Layer */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: -scrollY,
            height: 2300,
          }}
        >
          <svg width="720" height="2300" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <filter id="blueGlow916" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d={pathD} fill="none" stroke="rgba(91,134,255,0.18)" strokeWidth="4" />
            <path
              d={pathD}
              fill="none"
              stroke={props.splineColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={pathLength * (1 - progress)}
              filter="url(#blueGlow916)"
            />
            <circle cx={orbPos[0]} cy={orbPos[1]} r="18" fill={props.splineColor} opacity="0.38" filter="url(#blueGlow916)" />
            <circle cx={orbPos[0]} cy={orbPos[1]} r="9" fill="#FFFFFF" stroke={props.splineColor} strokeWidth="4" />
          </svg>

          {/* MILESTONE 1 (safe-zone left/right aligned) */}
          <div
            style={{
              position: 'absolute',
              top: 250,
              left: 165,
              right: SAFE_ZONE.right + 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              opacity: m1In,
              transform: `translateY(${(1 - m1In) * 30}px)`,
            }}
          >
            {[
              { title: props.node1Title, sub: props.node1Sub, grad: 'linear-gradient(135deg, #49C5FF, #5B6DFF)' },
              { title: props.node2Title, sub: props.node2Sub, grad: 'linear-gradient(135deg, #49F28E, #3CC4FF)' },
            ].map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 17,
                    background: item.grad,
                    boxShadow: '0 10px 30px rgba(80,150,255,0.35)',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#FFFFFF' }}>{item.title}</div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: 'rgba(225,230,245,0.68)', marginTop: 4 }}>{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* MILESTONE 2: 全模态参考 */}
          <div
            style={{
              position: 'absolute',
              top: 720,
              left: SAFE_ZONE.left + 8,
              width: 470,
              opacity: m2In,
              transform: `translateY(${(1 - m2In) * 35}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: '#FFFFFF', marginBottom: 22 }}>
              {props.section3Title}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.15fr', gap: 16, alignItems: 'center' }}>
              {[
                { label: '图像', bg: 'linear-gradient(145deg, #4A4054, #9E6E64)' },
                { label: '视频', bg: 'linear-gradient(145deg, #273446, #53788C)' },
              ].map((card, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      height: 118,
                      borderRadius: 10,
                      background: card.bg,
                      border: '1px solid rgba(255,255,255,0.2)',
                      boxShadow: '0 12px 26px rgba(0,0,0,0.35)',
                    }}
                  />
                  <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: 'rgba(255,255,255,0.72)', marginTop: 10 }}>
                    {card.label}
                  </div>
                </div>
              ))}
              <div style={{ textAlign: 'center' }}>
                <div style={{ height: 118, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <WaveformBars frame={frame} count={20} width={148} height={98} color="#F2C94C" />
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 19, color: 'rgba(255,255,255,0.72)', marginTop: 10 }}>声音</div>
              </div>
            </div>
          </div>

          {/* MILESTONE 3: 原生音画同轨 */}
          <div
            style={{
              position: 'absolute',
              top: 1160,
              left: SAFE_ZONE.left + 8,
              right: SAFE_ZONE.right + 8,
              opacity: m3In,
              transform: `translateY(${(1 - m3In) * 35}px)`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 14.5, color: '#9AB2FF' }}>AUDIO-VIDEO SYNC</span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700, color: '#F2C94C' }}>{props.section4Title}</span>
            </div>
            <div
              style={{
                height: 190,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #212536, #4B5B78)',
                border: '1px solid rgba(255,255,255,0.2)',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: 'rgba(255,255,255,0.84)', letterSpacing: 2 }}>
                SEEDANCE 2.5 · 4K CINEMA
              </div>
            </div>
            <div
              style={{
                borderRadius: 12,
                backgroundColor: 'rgba(18, 20, 28, 0.55)',
                border: '1px solid rgba(255,255,255,0.12)',
                padding: '12px 16px',
              }}
            >
              <WaveformBars frame={frame} count={44} width={520} height={60} color="#F2C94C" playheadProgress={clampInterp(frame, [70, 128], [0.1, 0.95])} />
            </div>
          </div>

          {/* MILESTONE 4: Rolling Counter + 30s Bar (kept safely above bottom 396px margin!) */}
          <div
            style={{
              position: 'absolute',
              top: 1620,
              left: SAFE_ZONE.left + 8,
              right: SAFE_ZONE.right + 8,
              opacity: m4In,
              transform: `translateY(${(1 - m4In) * 35}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 78, fontWeight: 900, color: '#F2B84B', lineHeight: 1 }}>
                {refCountVal}
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>
                个参考素材
              </span>
            </div>

            <div style={{ display: 'flex', gap: 9, marginTop: 18 }}>
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: 74,
                    borderRadius: 8,
                    background: `linear-gradient(${120 + idx * 25}deg, #3A4B6C, #8E6E78)`,
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>

            <div style={{ marginTop: 38, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: FONT_SANS, fontSize: 21, color: 'rgba(255,255,255,0.72)' }}>直出超长镜头</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 40, fontWeight: 800, color: '#F2B84B' }}>
                {props.maxShotSec} s
              </span>
            </div>
            <div style={{ marginTop: 12, height: 10, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${clampInterp(frame, [104, 142], [10, 100])}%`,
                  background: `linear-gradient(90deg, ${props.splineColor}, #F2B84B)`,
                }}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </VerticalStage>
  );
};
