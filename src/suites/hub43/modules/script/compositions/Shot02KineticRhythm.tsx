import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  DotPaperBackground,
  CropMarks,
  HighlighterSpan,
  WaveformBars,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const shot02Schema = z.object({
  highlightYellow: z.string(),
  accentBlue: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot02Props = z.infer<typeof shot02Schema>;

export const shot02DefaultProps: Shot02Props = {
  highlightYellow: '#F6DF48',
  accentBlue: '#3B6EFF',
  showSafeZone: false,
};

export const Shot02KineticRhythm: React.FC<Shot02Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase2 = frame >= 132;
  const f2 = Math.max(0, frame - 132);

  // Playhead sweeps across 30fps timeline in Phase 1
  const playhead = clampInterp(frame, [6, 126], [0.06, 0.96]);

  // 3 Kinetic Beats matching "字幕跟着节奏走 / 说到重点自动放大 / 音效也精准卡点"
  const beat1 = easeSpring(frame, fps, 12, 15, 140);
  const beat2Pop = easeSpring(frame, fps, 48, 9, 210); // deliberate punchy overshoot!
  const beat2Highlight = clampInterp(frame, [46, 66], [0, 1]);
  const beat3 = easeSpring(frame, fps, 86, 12, 180);
  const sfxPulse = Math.max(0, 1 - Math.abs(frame - 92) / 14);

  // Phase 2: Messy prompts collapse -> 2 Clean Steps
  const collapseProgress = clampInterp(f2, [14, 34], [0, 1]);
  const step1In = easeSpring(f2, fps, 30, 14, 150);
  const step2In = easeSpring(f2, fps, 44, 14, 150);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#F3F2EC', overflow: 'hidden' }}>
        {/* PHASE 1 (0-132f): Live Kinetic Beat-Sync & Auto-Zoom MG Demonstration */}
        {!isPhase2 && (
          <AbsoluteFill>
            <DotPaperBackground bg="#F2F1EB" dotColor="rgba(26,28,34,0.14)" spacing={24} />
            <CropMarks color="rgba(26,28,34,0.28)" />

            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 16,
                bottom: SAFE_ZONE.bottom + 16,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Top Timeline Ruler (MG03 DNA) */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 16,
                  padding: '14px 16px',
                  border: '1.5px solid rgba(24,26,32,0.12)',
                  boxShadow: '0 10px 28px rgba(20,22,28,0.08)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 800, color: '#1A1C22' }}>
                    ● AUTO-RHYTHM ENGINE · 30 FPS
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 12.5,
                      fontWeight: 800,
                      backgroundColor: props.highlightYellow,
                      color: '#181A20',
                      padding: '3px 9px',
                      borderRadius: 999,
                    }}
                  >
                    BEAT SYNC ON
                  </span>
                </div>

                {/* Ruler ticks + scrubbing playhead */}
                <div style={{ position: 'relative', height: 42, backgroundColor: '#F6F7FA', borderRadius: 8, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 10px', height: '100%', alignItems: 'flex-end' }}>
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: 2,
                          height: i % 4 === 0 ? 22 : 11,
                          backgroundColor: i % 4 === 0 ? 'rgba(24,26,32,0.45)' : 'rgba(24,26,32,0.18)',
                        }}
                      />
                    ))}
                  </div>
                  {/* Beat markers */}
                  {[0.18, 0.48, 0.78].map((pos, idx) => (
                    <div
                      key={idx}
                      style={{
                        position: 'absolute',
                        left: `${pos * 100}%`,
                        top: 5,
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: playhead >= pos ? '#E5484D' : 'rgba(229,72,77,0.3)',
                        transform: 'translateX(-50%)',
                      }}
                    />
                  ))}
                  {/* Playhead bar */}
                  <div
                    style={{
                      position: 'absolute',
                      left: `${playhead * 100}%`,
                      top: 0,
                      bottom: 0,
                      width: 3,
                      backgroundColor: props.accentBlue,
                      boxShadow: `0 0 12px ${props.accentBlue}`,
                    }}
                  />
                </div>
              </div>

              {/* Center Hero Stage: Kinetic 3-Beat Demonstration */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  margin: '16px 0',
                }}
              >
                {/* Beat 1: 字幕跟着节奏走 */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 18,
                    padding: '18px 20px',
                    border: '1.5px solid rgba(24,26,32,0.1)',
                    boxShadow: '0 12px 28px rgba(0,0,0,0.06)',
                    opacity: beat1,
                    transform: `translateY(${(1 - beat1) * 26}px)`,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: props.accentBlue, fontWeight: 800, marginBottom: 6 }}>
                    01 / TEMPO TRACKING
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: '#181A20', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {['字', '幕', '跟', '着', '节', '奏', '走'].map((ch, i) => {
                      const active = frame >= 16 + i * 3;
                      return (
                        <span
                          key={i}
                          style={{
                            display: 'inline-block',
                            padding: '2px 6px',
                            borderRadius: 6,
                            backgroundColor: active ? 'rgba(59,110,255,0.14)' : 'transparent',
                            color: active ? props.accentBlue : '#8C92A4',
                            transform: active ? 'translateY(-3px)' : 'translateY(0)',
                          }}
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Beat 2: 说到重点 自动放大 (Punch-In Spring Scale!) */}
                <div
                  style={{
                    position: 'relative',
                    backgroundColor: '#161822',
                    borderRadius: 20,
                    padding: '22px 22px',
                    border: `2px solid ${props.highlightYellow}`,
                    boxShadow: '0 18px 40px rgba(22,24,34,0.22)',
                    opacity: clampInterp(frame, [44, 52], [0, 1]),
                    transform: `scale(${0.86 + beat2Pop * 0.14})`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: props.highlightYellow, fontWeight: 800 }}>
                      02 / KEYWORD AUTO-ZOOM
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 900,
                        color: '#161822',
                        backgroundColor: props.highlightYellow,
                        padding: '3px 10px',
                        borderRadius: 6,
                      }}
                    >
                      SCALE 1.35×
                    </span>
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700, color: '#D0D6E4' }}>
                    说到重点 →{' '}
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: 44,
                        fontWeight: 900,
                        color: '#14161D',
                        transform: `scale(${0.75 + beat2Pop * 0.3})`,
                        transformOrigin: 'left center',
                        marginLeft: 6,
                      }}
                    >
                      <HighlighterSpan progress={beat2Highlight} color={props.highlightYellow}>
                        自动放大
                      </HighlighterSpan>
                    </span>
                  </div>
                </div>

                {/* Beat 3: 音效也精准卡点 */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 18,
                    padding: '18px 20px',
                    border: `1.5px solid ${sfxPulse > 0.1 ? '#E5484D' : 'rgba(24,26,32,0.12)'}`,
                    boxShadow: sfxPulse > 0.1 ? '0 0 28px rgba(229,72,77,0.28)' : '0 10px 24px rgba(0,0,0,0.06)',
                    opacity: beat3,
                    transform: `translateY(${(1 - beat3) * 24}px)`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 900, color: '#181A20' }}>
                      音效也<span style={{ color: '#E5484D' }}>精准卡点</span>
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {['⚡ WHOOSH', '✦ POP', '♪ DING'].map((tag, idx) => (
                        <span
                          key={tag}
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 11.5,
                            fontWeight: 800,
                            padding: '4px 8px',
                            borderRadius: 6,
                            backgroundColor: idx === 1 ? '#E5484D' : '#181A20',
                            color: '#FFFFFF',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <WaveformBars
                    frame={frame}
                    count={42}
                    width={538}
                    height={56}
                    color="#E5484D"
                    playheadProgress={clampInterp(frame, [84, 126], [0.15, 0.98])}
                  />
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2 (132-210f): Collapse Messy Prompts -> Just 2 Clean Steps */}
        {isPhase2 && (
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, #10131C 0%, #171C2B 55%, #0D1017 100%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 18,
                bottom: SAFE_ZONE.bottom + 18,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 24,
              }}
            >
              {/* Collapsing Messy Prompt Myth */}
              <div
                style={{
                  position: 'relative',
                  padding: '16px 18px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px dashed rgba(255,255,255,0.22)',
                  opacity: 1 - collapseProgress * 0.65,
                  transform: `scale(${1 - collapseProgress * 0.08})`,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#FF6B78', fontWeight: 800, marginBottom: 6 }}>
                  ✕ 误区：每次写一大堆长提示词？
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.45, textDecoration: collapseProgress > 0.3 ? 'line-through' : 'none' }}>
                  /prompt: 请在 00:02.4 放大「节奏」并加 Whoosh，00:05.1 停顿 0.3s，00:07.8 切换暗色卡片...
                </div>
              </div>

              {/* Bold Reveal Headline */}
              <div
                style={{
                  textAlign: 'center',
                  opacity: step1In,
                  transform: `translateY(${(1 - step1In) * 20}px)`,
                }}
              >
                <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: 1 }}>
                  其实我就做了 <span style={{ color: '#00F0FF', fontSize: 56 }}>两步</span>
                </div>
              </div>

              {/* Two Crisp Step Pillars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  {
                    num: '01',
                    title: '本地 H3 跑出人像素材',
                    sub: '传参考图 · 填提示词 · 9:16 竖屏直出',
                    color: '#00F0FF',
                    sp: step1In,
                  },
                  {
                    num: '02',
                    title: '丢给 Antigravity + Skill',
                    sub: '字幕 · 动效 · 音效 · 配乐全自动出片',
                    color: '#F5DA42',
                    sp: step2In,
                  },
                ].map((st) => (
                  <div
                    key={st.num}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      padding: '20px 22px',
                      borderRadius: 18,
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      border: `1.5px solid ${st.color}`,
                      boxShadow: `0 14px 36px ${st.color}22`,
                      opacity: st.sp,
                      transform: `translateX(${(1 - st.sp) * 32}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 16,
                        backgroundColor: st.color,
                        color: '#0D1017',
                        fontFamily: FONT_MONO,
                        fontSize: 32,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {st.num}
                    </div>
                    <div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 900, color: '#FFFFFF' }}>
                        {st.title}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 16.5, color: 'rgba(225,232,248,0.72)', marginTop: 5 }}>
                        {st.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
