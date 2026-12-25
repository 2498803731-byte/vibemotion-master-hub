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

export const mg07Schema = z.object({
  promptCommand: z.string(),
  noteHeading: z.string(),
  manualLabel: z.string(),
  manualSeconds: z.number(),
  aiLabel: z.string(),
  aiSeconds: z.number(),
  accentCyan: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG07Props = z.infer<typeof mg07Schema>;

export const mg07DefaultProps: MG07Props = {
  promptCommand: '/imagine prompt: dusk, moonlit water, paper boat --v 6 --s 600',
  noteHeading: '写给下次的我 · 提示词笔记',
  manualLabel: '学 PS',
  manualSeconds: 1000,
  aiLabel: 'AI 出图',
  aiSeconds: 1,
  accentCyan: '#5DA9FF',
  showSafeZone: false,
};

export const MG07PromptTerminalUI: React.FC<MG07Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typedLen = Math.floor(clampInterp(frame, [6, 52], [0, props.promptCommand.length]));
  const typedText = props.promptCommand.slice(0, typedLen);
  const cursorBlink = Math.floor(frame / 10) % 2 === 0;

  const compareIn = easeSpring(frame, fps, 82, 16, 120);
  const manualCount = Math.round(clampInterp(frame, [88, 120], [0, props.manualSeconds]));
  const aiReveal = easeSpring(frame, fps, 118, 13, 145);

  const notes = [
    { num: '01', en: 'moonlit city', cn: '让月光先落到水面上。', delay: 32 },
    { num: '02', en: 'wide shot', cn: '把两岸的房子留在画面边上。', delay: 44 },
    { num: '03', en: 'low angle', cn: '机位再低点，贴着水。', delay: 56 },
    { num: '04', en: 'a tiny boat, far away', cn: '留一条小船，给人看出远近。', delay: 66 },
  ];

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#12151B', overflow: 'hidden' }}>
        {/* PHASE 1: PROMPT TERMINAL + ANNOTATED NOTES (strictly inside Safe Zone) */}
        {frame < 86 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 25%, #1E2430 0%, #0F1218 100%)',
              opacity: clampInterp(frame, [78, 86], [1, 0]),
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 12,
                bottom: SAFE_ZONE.bottom + 12,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <svg width="38" height="32" viewBox="0 0 64 52">
                    <path d="M 10 38 Q 32 48 54 38" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M 18 35 Q 32 10 34 6 Q 40 22 48 35" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>{props.noteHeading}</span>
                </div>
                <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: 'rgba(255,255,255,0.48)', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: 6 }}>
                  模拟录屏
                </span>
              </div>

              <div
                style={{
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: `1.5px solid ${props.accentCyan}`,
                  boxShadow: '0 0 28px rgba(93,169,255,0.22)',
                  padding: '16px 18px',
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  color: '#EAF2FF',
                  minHeight: 78,
                  lineHeight: 1.45,
                }}
              >
                {typedText}
                <span style={{ opacity: cursorBlink ? 1 : 0, color: props.accentCyan }}>|</span>
              </div>

              <div
                style={{
                  marginTop: 20,
                  height: 205,
                  borderRadius: 14,
                  background: 'linear-gradient(180deg, #162338 0%, #2B4566 55%, #D99E5B 100%)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: 16,
                }}
              >
                <div style={{ position: 'absolute', top: 24, right: 56, width: 52, height: 52, borderRadius: '50%', backgroundColor: '#FFF5D6', boxShadow: '0 0 36px rgba(255,240,190,0.85)' }} />
                <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: '#FFF', backgroundColor: 'rgba(0,0,0,0.45)', padding: '5px 11px', borderRadius: 6 }}>
                  Upscaled by @Nano · 1080×1920
                </div>
              </div>

              <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
                {notes.map((n) => {
                  const sp = easeSpring(frame, fps, n.delay, 15, 130);
                  return (
                    <div
                      key={n.num}
                      style={{
                        borderLeft: `2px solid ${props.accentCyan}`,
                        paddingLeft: 14,
                        opacity: sp,
                        transform: `translateX(${(1 - sp) * 24}px)`,
                      }}
                    >
                      <div style={{ fontFamily: FONT_MONO, fontSize: 14.5, color: props.accentCyan }}>
                        {n.num} &nbsp; {n.en}
                      </div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: '#ECEEF2', marginTop: 4 }}>
                        {n.cn}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2: TIME COMPARISON INFOGRAPHIC (strictly inside Safe Zone) */}
        {frame >= 80 && (
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, #0D1A21 0%, #102B34 48%, #0B151B 100%)',
              opacity: compareIn,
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
                justifyContent: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 42 }}>
                <svg width="156" height="84" viewBox="0 0 160 86">
                  <polygon points="10,48 52,74 108,74 150,48 80,58" fill="#E8E5DC" />
                  <polygon points="48,54 80,10 112,54" fill="#F7F5EE" stroke="#D14933" strokeWidth="2.5" />
                </svg>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(255,255,255,0.2)',
                  paddingBottom: 14,
                  marginBottom: 32,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 700, color: '#DCE5EA' }}>用时对比</span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: 'rgba(220,229,234,0.6)' }}>等比例示意 · 1000× GAP</span>
              </div>

              <div style={{ marginBottom: 38 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 13,
                        backgroundColor: '#001E36',
                        border: '2.5px solid #31A8FF',
                        color: '#31A8FF',
                        fontFamily: FONT_SANS,
                        fontSize: 28,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      Ps
                    </div>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 29, fontWeight: 700, color: '#FFFFFF' }}>
                      {props.manualLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 58, fontWeight: 900, color: '#FFFFFF' }}>
                      {manualCount.toLocaleString()}
                    </span>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: 'rgba(255,255,255,0.68)' }}>秒</span>
                  </div>
                </div>
                <div style={{ marginTop: 14, height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${clampInterp(frame, [88, 120], [2, 100])}%`,
                      background: 'linear-gradient(90deg, #31A8FF, #7AC7FF)',
                    }}
                  />
                </div>
              </div>

              <div style={{ opacity: aiReveal, transform: `translateY(${(1 - aiReveal) * 24}px)` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 13,
                        backgroundColor: 'rgba(255,255,255,0.12)',
                        border: '2px solid rgba(255,255,255,0.45)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="32" height="28" viewBox="0 0 64 52">
                        <path d="M 10 38 Q 32 48 54 38" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
                        <path d="M 18 35 Q 32 10 34 6 Q 40 22 48 35" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 29, fontWeight: 700, color: '#FFFFFF' }}>
                      {props.aiLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 58, fontWeight: 900, color: '#F4CE47' }}>
                      {props.aiSeconds}
                    </span>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: 'rgba(255,255,255,0.68)' }}>秒</span>
                  </div>
                </div>
                <div style={{ marginTop: 14, height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '1.8%', minWidth: 10, backgroundColor: '#F4CE47', borderRadius: 6 }} />
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
