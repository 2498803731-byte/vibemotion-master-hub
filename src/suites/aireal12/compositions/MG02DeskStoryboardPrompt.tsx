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
  getSafeZone,
  GridDraftingBackground,
  PixelHandCursor,
} from '../components/shared';

export const mg02Schema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  showSafeZone: z.boolean().default(false),
  rollTitle: z.string().default('HappyWan · 湖畔 · ROLL 05'),
  promptTag: z.string().default('提示词示意'),
  promptText: z.string().default('湖边逆光，镜头从侧脸移向枝头，柔和自然光影。'),
  ref1: z.string().default('正面'),
  ref2: z.string().default('侧面'),
  ref3: z.string().default('服装'),
  ref4: z.string().default('背面'),
  accentLime: z.string().default('#B8E858'),
});

export type MG02Props = z.infer<typeof mg02Schema>;

export const mg02DefaultProps: MG02Props = {
  aspect: '9:16',
  showSafeZone: false,
  rollTitle: 'HappyWan · 湖畔 · ROLL 05',
  promptTag: '提示词示意',
  promptText: '湖边逆光，镜头从侧脸移向枝头，柔和自然光影。',
  ref1: '正面',
  ref2: '侧面',
  ref3: '服装',
  ref4: '背面',
  accentLime: '#B8E858',
};

export const MG02DeskStoryboardPrompt: React.FC<MG02Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = props.aspect === '9:16';
  const sz = getSafeZone(props.aspect);

  const monitorIn = easeSpring(frame, fps, 6, 16, 130);
  const promptIn = easeSpring(frame, fps, 36, 14, 145);
  const scrubProgress = clampInterp(frame, [16, 136], [0.08, 0.92]);

  // Typewriter reveal for prompt string
  const typedCount = Math.floor(clampInterp(frame, [42, 108], [0, props.promptText.length]));
  const visiblePrompt = props.promptText.slice(0, typedCount);

  const refs = [
    { label: props.ref1, tint: '#DCE5F2', accent: '#3B66F5' },
    { label: props.ref2, tint: '#E6E2F0', accent: '#7B5BFF' },
    { label: props.ref3, tint: '#DCEFE7', accent: '#12A879' },
    { label: props.ref4, tint: '#F2E7DC', accent: '#E07A2F' },
  ];

  const curClick = frame >= 34 && frame <= 40;
  const curX = isV
    ? clampInterp(easeSpring(frame, fps, 18, 16, 115), [0, 1], [sz.left + sz.width - 20, sz.left + 120])
    : clampInterp(easeSpring(frame, fps, 18, 16, 115), [0, 1], [sz.left + sz.width - 140, sz.left + 580]);
  const curY = isV
    ? clampInterp(easeSpring(frame, fps, 18, 16, 115), [0, 1], [sz.top + 620, sz.top + 520])
    : clampInterp(easeSpring(frame, fps, 18, 16, 115), [0, 1], [sz.top + 540, sz.top + 485]);

  return (
    <AdaptiveStage aspect={props.aspect as AspectMode} showSafeZone={props.showSafeZone}>
      <GridDraftingBackground bg="#EEF0F3" lineColor="rgba(26, 32, 46, 0.08)" size={28} />

      <div
        style={{
          position: 'absolute',
          top: sz.top + 8,
          left: sz.left + 4,
          right: sz.right + 4,
          bottom: sz.bottom + 8,
          display: 'flex',
          flexDirection: isV ? 'column' : 'row',
          gap: isV ? 16 : 24,
          alignItems: 'stretch',
          justifyContent: 'center',
          fontFamily: FONT_SANS,
        }}
      >
        {/* LEFT / TOP: 4-VIEW CHARACTER REFERENCE TURNAROUND CARDS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isV ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)',
            gap: isV ? 10 : 14,
            width: isV ? '100%' : 340,
            flexShrink: 0,
            alignContent: 'center',
          }}
        >
          {refs.map((r, i) => {
            const p = easeSpring(frame, fps, 4 + i * 5, 15, 145);
            return (
              <div
                key={i}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  padding: isV ? 8 : 12,
                  border: '1.5px solid rgba(20,24,34,0.12)',
                  boxShadow: '0 10px 24px rgba(15,20,32,0.08)',
                  transform: `translateY(${(1 - p) * 26}px) rotate(${(i % 2 === 0 ? -1 : 1) * 1.4}deg)`,
                  opacity: p,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    height: isV ? 92 : 138,
                    borderRadius: 9,
                    background: `linear-gradient(155deg, ${r.tint}, #FFFFFF)`,
                    border: `1px solid ${r.accent}33`,
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* Stylized silhouette turnaround diagram */}
                  <svg width="56" height="82" viewBox="0 0 56 82">
                    <circle cx="28" cy="18" r="10" fill={r.accent} opacity={0.85} />
                    <path d="M14 40 C14 31 42 31 42 40 L39 74 L17 74 Z" fill={r.accent} opacity={0.32} />
                    <line x1="28" y1="6" x2="28" y2="78" stroke={r.accent} strokeDasharray="3 3" opacity={0.55} />
                  </svg>
                  <span
                    style={{
                      position: 'absolute',
                      top: 5,
                      left: 6,
                      fontFamily: FONT_MONO,
                      fontSize: 10,
                      fontWeight: 700,
                      color: r.accent,
                    }}
                  >
                    REF 0{i + 1}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 12.5,
                    fontWeight: 800,
                    color: '#1C202B',
                  }}
                >
                  <span>{r.label}</span>
                  <span style={{ color: '#8A92A6', fontFamily: FONT_MONO, fontSize: 10 }}>LOCK</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CENTER / RIGHT: STORYBOARD MONITOR + LIME PROMPT PILL */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: isV ? 16 : 18, justifyContent: 'center' }}>
          {/* Storyboard Preview Monitor */}
          <div
            style={{
              backgroundColor: '#151822',
              borderRadius: 20,
              padding: 16,
              border: '2px solid #2A3042',
              boxShadow: '0 22px 50px rgba(15, 20, 34, 0.22)',
              transform: `scale(${0.92 + 0.08 * monitorIn})`,
              opacity: monitorIn,
            }}
          >
            {/* Monitor Top Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
                color: '#C8D0E2',
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: props.accentLime }} />
                <span>{props.rollTitle}</span>
              </div>
              <span style={{ color: props.accentLime }}>
                00:0{Math.floor(scrubProgress * 8)}:{String(frame % 30).padStart(2, '0')}
              </span>
            </div>

            {/* Simulated Backlit Lakeside Cinematic Viewport */}
            <div
              style={{
                height: isV ? 268 : 300,
                borderRadius: 13,
                background: 'linear-gradient(165deg, #27344D 0%, #4E6888 44%, #D9B78E 78%, #2B3942 100%)',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              {/* Animated Golden Rim Sunflare */}
              <div
                style={{
                  position: 'absolute',
                  right: `${20 + scrubProgress * 30}%`,
                  top: '22%',
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,235,175,0.85) 0%, rgba(255,190,110,0.0) 70%)',
                }}
              />
              {/* Rule-of-thirds viewfinder grid */}
              <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.12)' }} />
              <div style={{ position: 'absolute', left: '33.3%', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(255,255,255,0.14)' }} />
              <div style={{ position: 'absolute', left: '66.6%', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(255,255,255,0.14)' }} />
              <div style={{ position: 'absolute', top: '33.3%', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.14)' }} />
              <div style={{ position: 'absolute', top: '66.6%', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.14)' }} />

              {/* Center focus reticle */}
              <div
                style={{
                  position: 'absolute',
                  left: `${36 + scrubProgress * 26}%`,
                  top: '48%',
                  width: 44,
                  height: 44,
                  transform: 'translate(-50%, -50%)',
                  border: `2px solid ${props.accentLime}`,
                  borderRadius: 6,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 14,
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(12,15,22,0.65)',
                  padding: '3px 9px',
                  borderRadius: 5,
                }}
              >
                ISO 400 · 35mm f/2.0 · CONSISTENCY 98.4%
              </div>
            </div>

            {/* Animated Scrubbing Timeline Track */}
            <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  flex: 1,
                  height: 10,
                  borderRadius: 99,
                  backgroundColor: '#252B3B',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: `${scrubProgress * 100}%`,
                    height: '100%',
                    borderRadius: 99,
                    backgroundColor: props.accentLime,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: `${scrubProgress * 100}%`,
                    top: '50%',
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: `3px solid ${props.accentLime}`,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              </div>
              <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#9BA4BC' }}>4K RAW</span>
            </div>
          </div>

          {/* Lime-Green Prompt Callout Pill (Exact signature style from 00:22) */}
          <div
            style={{
              backgroundColor: props.accentLime,
              borderRadius: 16,
              padding: isV ? '14px 18px' : '16px 22px',
              border: '2.5px solid #151822',
              boxShadow: '7px 7px 0 #151822',
              transform: `translateY(${(1 - promptIn) * 32}px) scale(${0.92 + 0.08 * promptIn})`,
              opacity: promptIn,
              display: 'flex',
              flexDirection: isV ? 'column' : 'row',
              alignItems: isV ? 'flex-start' : 'center',
              gap: 12,
            }}
          >
            <span
              style={{
                backgroundColor: '#151822',
                color: props.accentLime,
                padding: '5px 12px',
                borderRadius: 8,
                fontSize: 13.5,
                fontWeight: 800,
                whiteSpace: 'nowrap',
              }}
            >
              {props.promptTag}
            </span>
            <div style={{ fontSize: isV ? 18 : 20, fontWeight: 800, color: '#141720', lineHeight: 1.4 }}>
              {visiblePrompt}
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 20,
                  backgroundColor: '#141720',
                  marginLeft: 4,
                  verticalAlign: 'middle',
                  opacity: frame % 16 < 8 ? 1 : 0,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <PixelHandCursor x={curX} y={curY} clicking={curClick} />
    </AdaptiveStage>
  );
};
