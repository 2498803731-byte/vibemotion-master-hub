import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  DotPaperBackground,
  SAFE_ZONE,
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  WaveformBars,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const mg01Schema = z.object({
  monthTitle: z.string(),
  calendarYear: z.string(),
  highlightDay: z.string(),
  notebookYear1: z.string(),
  notebookEvent1: z.string(),
  notebookSub1: z.string(),
  notebookYear2: z.string(),
  notebookEvent2: z.string(),
  notebookSub2: z.string(),
  accentColor: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG01Props = z.infer<typeof mg01Schema>;

export const mg01DefaultProps: MG01Props = {
  monthTitle: 'DECEMBER',
  calendarYear: '2026',
  highlightDay: '12',
  notebookYear1: '2025',
  notebookEvent1: 'ByteDance Seed · Seedance 1.0',
  notebookSub1: '影像笔记 / AI 视频演进',
  notebookYear2: '2023',
  notebookEvent2: 'Runway 展示 Gen-1',
  notebookSub2: '02.06  AI 视频发展时间线 / 摘录',
  accentColor: '#F3D24F',
  showSafeZone: false,
};

export const MG01CalendarNotebook: React.FC<MG01Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const calOpacity = clampInterp(frame, [52, 66], [1, 0]);
  const nbIn = easeSpring(frame, fps, 60, 15, 110);
  const flipProgress = clampInterp(frame, [92, 118], [0, 1]);
  const circleStroke = clampInterp(frame, [10, 32], [180, 0]);
  const cardPop = easeSpring(frame, fps, 16, 14, 120);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#EAE8E1', overflow: 'hidden' }}>
        <DotPaperBackground bg="#EBE9E2" dotColor="rgba(45,44,40,0.14)" spacing={22} />

        {/* PHASE 1: MINIMALIST EDITORIAL CALENDAR (strictly within Jianying Safe Zone!) */}
        {frame < 70 && (
          <div
            style={{
              position: 'absolute',
              top: SAFE_ZONE.top + 12,
              bottom: SAFE_ZONE.bottom + 12,
              left: SAFE_ZONE.left,
              right: SAFE_ZONE.right,
              opacity: calOpacity,
              transform: `scale(${clampInterp(frame, [0, 56], [1.03, 1.0])})`,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <div style={{ fontFamily: FONT_SERIF, fontSize: 58, fontWeight: 700, color: '#1B1C1E', letterSpacing: 1.5 }}>
                  {props.monthTitle}
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 21, color: '#4B4B48', marginTop: 4 }}>
                  {props.calendarYear}
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  color: '#767570',
                  border: '1px solid rgba(30,30,28,0.25)',
                  padding: '5px 10px',
                  borderRadius: 6,
                }}
              >
                NO.12 · 9:16
              </div>
            </div>

            <div
              style={{
                marginTop: 22,
                borderTop: '2.5px solid #1C1D20',
                paddingTop: 14,
                display: 'grid',
                gridTemplateColumns: '1.15fr 0.85fr',
                gap: 14,
                flex: 1,
              }}
            >
              <div
                style={{
                  borderRight: '1.5px solid rgba(28,29,32,0.2)',
                  borderBottom: '1.5px solid rgba(28,29,32,0.2)',
                  padding: 16,
                  position: 'relative',
                  backgroundColor: 'rgba(255,255,255,0.48)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#6E6D68', letterSpacing: 1.5 }}>
                  SATURDAY
                </div>
                <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginTop: 8, width: 60, height: 60 }}>
                  <svg width="64" height="64" style={{ position: 'absolute', inset: -2 }}>
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill={props.accentColor}
                      fillOpacity={0.35}
                      stroke="#D9A825"
                      strokeWidth="3.5"
                      strokeDasharray="180"
                      strokeDashoffset={circleStroke}
                    />
                  </svg>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#1B1C1E', position: 'relative' }}>
                    {props.highlightDay}
                  </span>
                </div>

                {/* Stylized Portrait Window Card inside Calendar Cell */}
                <div
                  style={{
                    marginTop: 18,
                    borderRadius: 16,
                    overflow: 'hidden',
                    flex: 1,
                    background: 'linear-gradient(155deg, #252936 0%, #4E3E5E 48%, #C47A6C 100%)',
                    boxShadow: '0 22px 45px rgba(0,0,0,0.22)',
                    transform: `scale(${0.86 + cardPop * 0.14}) rotate(${(1 - cardPop) * -4}deg)`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 18,
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '18%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 136,
                      height: 136,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 38% 35%, #FFE7D6, #D89A82 65%, #734B4E)',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '44%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 196,
                      height: 190,
                      borderRadius: '86px 86px 18px 18px',
                      background: 'linear-gradient(180deg, #F5F2EB 0%, #242329 52%)',
                    }}
                  />
                  <div style={{ position: 'relative', zIndex: 2, color: '#FFF', fontFamily: FONT_MONO, fontSize: 12, opacity: 0.85 }}>
                    REC ● 00:00:02:12
                  </div>
                  <div style={{ position: 'relative', zIndex: 2, color: '#FFF', fontFamily: FONT_SANS, fontSize: 21, fontWeight: 700, marginTop: 4 }}>
                    万物皆可 Vibe
                  </div>
                </div>
              </div>

              <div style={{ padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#6E6D68', letterSpacing: 1.5 }}>SUNDAY</div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 600, color: '#2E2F32', marginTop: 10 }}>13</div>
                  <div style={{ marginTop: 28, borderTop: '1px dashed rgba(30,30,28,0.2)', paddingTop: 16 }}>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 15.5, color: '#55544E', lineHeight: 1.75 }}>
                      · 2026 年度影像回顾
                      <br />
                      · 静态去噪到世界模型
                      <br />
                      · 9:16 安全区标准模板
                    </div>
                  </div>
                </div>
                <div style={{ borderTop: '1.5px solid rgba(28,29,32,0.2)', paddingTop: 14, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_SANS, fontSize: 28, color: '#333' }}>
                  <span>19</span>
                  <span>20</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PHASE 2: 3D SPIRAL NOTEBOOK PAGE FLIP (centered inside Safe Zone) */}
        {frame >= 58 && (
          <div
            style={{
              position: 'absolute',
              top: SAFE_ZONE.top,
              bottom: SAFE_ZONE.bottom,
              left: SAFE_ZONE.left,
              right: SAFE_ZONE.right,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              perspective: 1400,
            }}
          >
            <div
              style={{
                width: 540,
                height: 750,
                position: 'relative',
                transform: `translateY(${(1 - nbIn) * 85}px) scale(${0.92 + nbIn * 0.08})`,
                opacity: nbIn,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 18,
                  backgroundColor: '#F7F6F1',
                  boxShadow: '0 28px 60px rgba(24, 24, 20, 0.22), 0 4px 12px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(30,30,28,0.12)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                      'linear-gradient(to right, rgba(30,30,28,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,30,28,0.06) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                    padding: '78px 34px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontFamily: FONT_SERIF, fontSize: 74, fontWeight: 700, color: '#1B1C1E', lineHeight: 1 }}>
                      {props.notebookYear2}
                    </span>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 20, color: '#6E6D66', fontWeight: 600 }}>年初</span>
                  </div>

                  <div style={{ height: 2, backgroundColor: '#1E1F22', margin: '18px 0 22px' }} />

                  <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: '#1B1C1E' }}>
                    {props.notebookEvent2}
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#706F69', marginTop: 8 }}>
                    {props.notebookSub2}
                  </div>

                  <div style={{ marginTop: 34, padding: '16px 16px', borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.75)', border: '1px solid rgba(28,28,26,0.1)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 13.5, color: '#6B6A64', marginBottom: 8 }}>
                      <span>时间线原声波形</span>
                      <span>00:01.74</span>
                    </div>
                    <WaveformBars
                      frame={frame}
                      width={436}
                      height={56}
                      color="#C64B32"
                      playheadProgress={clampInterp(frame, [108, 148], [0.1, 0.92])}
                    />
                  </div>

                  <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {['定位落点 · 物理弹簧曲线', '检查碰撞 · 3D 翻页透视', '回放验证 · 9:16 安全区对齐'].map((item, idx) => {
                      const checked = frame > 118 + idx * 8;
                      return (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: '50%',
                              border: '2px solid #222',
                              backgroundColor: checked ? props.accentColor : 'transparent',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 900,
                              fontSize: 16,
                              color: '#1A1A1A',
                            }}
                          >
                            {checked ? '✓' : ''}
                          </div>
                          <span style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 600, color: '#252629' }}>
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Flipping Top Sheet */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 18,
                  backgroundColor: '#FAF9F5',
                  border: '1px solid rgba(30,30,28,0.14)',
                  transformOrigin: '50% 42px',
                  transform: `rotateX(${flipProgress * 168}deg)`,
                  backfaceVisibility: 'hidden',
                  boxShadow: `0 ${18 * (1 - flipProgress)}px 36px rgba(0,0,0,0.14)`,
                  padding: '78px 34px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: flipProgress > 0.55 ? 0 : 1,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontFamily: FONT_SERIF, fontSize: 76, fontWeight: 700, color: '#1A1B1D' }}>
                      {props.notebookYear1}
                    </span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#6E6D66' }}>06 月</span>
                  </div>
                  <div style={{ height: 2, backgroundColor: '#222', margin: '18px 0 34px' }} />

                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 14,
                      padding: '24px 26px',
                      border: '1.5px solid rgba(24,24,22,0.15)',
                      boxShadow: '0 14px 30px rgba(0,0,0,0.08)',
                      transform: 'rotate(-2deg)',
                    }}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: props.accentColor, marginBottom: 14 }} />
                    <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 800, color: '#1B1C1E' }}>
                      {props.notebookEvent1}
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 17, color: '#66655F', marginTop: 10 }}>
                      {props.notebookSub1}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 14, color: '#8A8982' }}>
                  <span>NANO · WORKLOG</span>
                  <span>PAGE 02 / 06</span>
                </div>
              </div>

              {/* Metallic Spiral Rings */}
              <div
                style={{
                  position: 'absolute',
                  top: -16,
                  left: 32,
                  right: 32,
                  display: 'flex',
                  justifyContent: 'space-between',
                  zIndex: 20,
                  pointerEvents: 'none',
                }}
              >
                {Array.from({ length: 10 }).map((_, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div
                      style={{
                        width: 14,
                        height: 44,
                        borderRadius: 9,
                        background: 'linear-gradient(90deg, #4B4D52 0%, #D9DCE0 45%, #585B60 100%)',
                        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                      }}
                    />
                    <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#2A2B2E', marginTop: -6 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
