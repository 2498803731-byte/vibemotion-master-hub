import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  AdaptiveStage,
  AspectMode,
  clampInterp,
  easeSpring,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  getSafeZone,
  PixelHandCursor,
} from '../components/shared';

export const mg05Schema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  showSafeZone: z.boolean().default(false),
  headerBrand: z.string().default('HIGGSFIELD VIDEO ARENA'),
  issueTag: z.string().default('2026 · MODEL BENCHMARK'),
  highlightHeadline: z.string().default('文生视频 Top 1'),
  subHeadline: z.string().default('视频综合 Top 2'),
  row1Name: z.string().default('HappyWan 2.6'),
  row1Score: z.number().default(1148),
  row2Name: z.string().default('Muse Video 2'),
  row2Score: z.number().default(1104),
  row3Name: z.string().default('Seedance 2.0'),
  row3Score: z.number().default(1089),
  myTakeLabel: z.string().default('My take · 我的真实感受'),
  accentBlue: z.string().default('#2E6BFF'),
});

export type MG05Props = z.infer<typeof mg05Schema>;

export const mg05DefaultProps: MG05Props = {
  aspect: '9:16',
  showSafeZone: false,
  headerBrand: 'HIGGSFIELD VIDEO ARENA',
  issueTag: '2026 · MODEL BENCHMARK',
  highlightHeadline: '文生视频 Top 1',
  subHeadline: '视频综合 Top 2',
  row1Name: 'HappyWan 2.6',
  row1Score: 1148,
  row2Name: 'Muse Video 2',
  row2Score: 1104,
  row3Name: 'Seedance 2.0',
  row3Score: 1089,
  myTakeLabel: 'My take · 我的真实感受',
  accentBlue: '#2E6BFF',
};

export const MG05BinderArenaLeaderboard: React.FC<MG05Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = props.aspect === '9:16';
  const sz = getSafeZone(props.aspect);

  const pageIn = easeSpring(frame, fps, 4, 15, 130);
  const boxDrag = clampInterp(frame, [28, 64], [0, 1]);
  const noteIn = easeSpring(frame, fps, 72, 13, 150);

  const rows = [
    { rank: '#1', name: props.row1Name, score: props.row1Score, bar: 0.96, badge: 'NEW' },
    { rank: '#2', name: props.row2Name, score: props.row2Score, bar: 0.87, badge: 'HOT' },
    { rank: '#3', name: props.row3Name, score: props.row3Score, bar: 0.81, badge: 'PRO' },
  ];

  // Pixel cursor drags blue bounding box over "文生视频 Top 1"
  const curX = isV
    ? sz.left + 44 + boxDrag * 310
    : sz.left + 80 + boxDrag * 350;
  const curY = isV
    ? sz.top + 148 + boxDrag * 58
    : sz.top + 178 + boxDrag * 62;

  return (
    <AdaptiveStage aspect={props.aspect as AspectMode} showSafeZone={props.showSafeZone}>
      {/* Desk mat backdrop */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#E5E7EC' }} />

      {/* Spiral Ring-Binder Editorial Magazine Page inside Safe Zone */}
      <div
        style={{
          position: 'absolute',
          top: sz.top + 6,
          left: sz.left + 4,
          right: sz.right + 4,
          bottom: sz.bottom + 8,
          backgroundColor: '#FBFAF7',
          borderRadius: 18,
          border: '1.5px solid rgba(20, 24, 34, 0.16)',
          boxShadow: '0 24px 56px rgba(15, 20, 34, 0.14)',
          transform: `translateY(${(1 - pageIn) * 32}px)`,
          opacity: pageIn,
          padding: isV ? '38px 22px 22px' : '42px 34px 28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: FONT_SANS,
          overflow: 'hidden',
        }}
      >
        {/* Top Metal Spiral Ring-Binder Holes & Loops */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 24,
            right: 24,
            height: 26,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {Array.from({ length: isV ? 12 : 20 }).map((_, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 6, height: 14, borderRadius: 3, backgroundColor: '#2A303E', marginBottom: -4 }} />
              <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#D6D9E0', border: '1.5px solid #9DA4B4' }} />
            </div>
          ))}
        </div>

        {/* Magazine Masthead */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            borderBottom: '2px solid #141720',
            paddingBottom: 10,
          }}
        >
          <div style={{ fontFamily: FONT_SERIF, fontSize: isV ? 21 : 28, fontWeight: 900, color: '#141720', letterSpacing: 1 }}>
            {props.headerBrand}
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: '#646D82' }}>
            {props.issueTag}
          </div>
        </div>

        {/* Main Content Grid: Left Headline with Blue Drag Box + Right Dark Leaderboard UI */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isV ? 'column' : 'row',
            gap: isV ? 18 : 28,
            alignItems: 'stretch',
            marginTop: 18,
            marginBottom: 14,
          }}
        >
          {/* Editorial Headline with Blue Bounding-Box Drag Selection */}
          <div
            style={{
              flex: isV ? undefined : 0.9,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <div style={{ position: 'relative', display: 'inline-block', padding: '10px 16px' }}>
              {/* Animated Blue Selection Box */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: `${boxDrag * 100}%`,
                  height: '100%',
                  backgroundColor: `${props.accentBlue}22`,
                  border: `2.5px solid ${props.accentBlue}`,
                  borderRadius: 6,
                  opacity: boxDrag > 0.02 ? 1 : 0,
                }}
              />
              <div style={{ position: 'relative', fontSize: isV ? 40 : 48, fontWeight: 900, color: '#141720' }}>
                {props.highlightHeadline}
              </div>
            </div>

            <div style={{ fontSize: isV ? 26 : 32, fontWeight: 800, color: '#4B5568', paddingLeft: 16 }}>
              {props.subHeadline}
            </div>

            {/* Handwritten-style "My take" Callout */}
            <div
              style={{
                marginTop: isV ? 4 : 18,
                paddingLeft: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                opacity: noteIn,
                transform: `translateX(${(1 - noteIn) * -20}px)`,
              }}
            >
              <span
                style={{
                  backgroundColor: '#141720',
                  color: '#FDE767',
                  padding: '6px 14px',
                  borderRadius: 99,
                  fontSize: 13.5,
                  fontWeight: 800,
                }}
              >
                ↘ {props.myTakeLabel}
              </span>
            </div>
          </div>

          {/* Embedded Dark Leaderboard UI Table */}
          <div
            style={{
              flex: 1.15,
              backgroundColor: '#11141D',
              borderRadius: 16,
              padding: isV ? 16 : 22,
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 12,
              boxShadow: '0 16px 36px rgba(14, 18, 30, 0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 11.5, color: '#7D87A0', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 8 }}>
              <span>RANK / MODEL</span>
              <span>ELO RATING</span>
            </div>

            {rows.map((r, i) => {
              const p = easeSpring(frame, fps, 14 + i * 10, 14, 140);
              const animScore = Math.round(r.score * clampInterp(frame, [16 + i * 8, 62 + i * 8], [0.7, 1]));
              return (
                <div
                  key={i}
                  style={{
                    backgroundColor: i === 0 ? 'rgba(46, 107, 255, 0.2)' : 'rgba(255,255,255,0.04)',
                    border: i === 0 ? `1.5px solid ${props.accentBlue}` : '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12,
                    padding: isV ? '12px 14px' : '14px 16px',
                    transform: `translateY(${(1 - p) * 20}px)`,
                    opacity: p,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 15,
                          fontWeight: 900,
                          color: i === 0 ? '#B8E858' : '#9AA4BE',
                        }}
                      >
                        {r.rank}
                      </span>
                      <span style={{ fontSize: isV ? 17 : 19, fontWeight: 800 }}>{r.name}</span>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 10,
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: 4,
                          backgroundColor: i === 0 ? '#B8E858' : 'rgba(255,255,255,0.12)',
                          color: i === 0 ? '#11141D' : '#D0D7E8',
                        }}
                      >
                        {r.badge}
                      </span>
                    </div>
                    <span style={{ fontFamily: FONT_MONO, fontSize: isV ? 20 : 22, fontWeight: 900, color: i === 0 ? '#FFFFFF' : '#C4CCE0' }}>
                      {animScore}
                    </span>
                  </div>
                  <div style={{ height: 6, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${r.bar * p * 100}%`,
                        height: '100%',
                        borderRadius: 99,
                        background: i === 0 ? `linear-gradient(90deg, ${props.accentBlue}, #B8E858)` : '#56627D',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Page Stamp */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 11.5, color: '#7D8599' }}>
          <span>PAGE 04 / ARENA LIVE SNAPSHOT</span>
          <span>BLIND A/B HUMAN VOTES</span>
        </div>
      </div>

      <PixelHandCursor x={curX} y={curY} scale={1.0} clicking={frame >= 26 && frame <= 32} />
    </AdaptiveStage>
  );
};
