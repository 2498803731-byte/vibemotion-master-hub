import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const mg06Schema = z.object({
  personName: z.string(),
  personRole: z.string(),
  bgBigText: z.string(),
  brandTitle: z.string(),
  sloganLine1: z.string(),
  sloganLine2: z.string(),
  sloganLine3: z.string(),
  sloganLine4: z.string(),
  accentGold: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG06Props = z.infer<typeof mg06Schema>;

export const mg06DefaultProps: MG06Props = {
  personName: '刘伟',
  personRole: '米哈游联合创始人',
  bgBigText: '大伟哥',
  brandTitle: 'miHoYo',
  sloganLine1: 'TECH',
  sloganLine2: 'OTAKUS',
  sloganLine3: 'SAVE',
  sloganLine4: 'THE WORLD',
  accentGold: '#F4CE47',
  showSafeZone: false,
};

export const MG06KineticPortraitType: React.FC<MG06Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1Opacity = clampInterp(frame, [68, 76], [1, 0]);
  const portraitRise = easeSpring(frame, fps, 10, 15, 110);
  const bgTextSlide = easeSpring(frame, fps, 4, 18, 95);

  const p2In = easeSpring(frame, fps, 75, 16, 120);
  const sloganLines = [
    { text: props.sloganLine1, delay: 82, highlight: true },
    { text: props.sloganLine2, delay: 92, highlight: true },
    { text: props.sloganLine3, delay: 102, highlight: false },
    { text: props.sloganLine4, delay: 112, highlight: false },
  ];

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#EAE8E2', overflow: 'hidden' }}>
        {/* PHASE 1: LAYERED PORTRAIT + GIANT BACKGROUND TYPOGRAPHY (within Safe Zone) */}
        {frame < 78 && (
          <AbsoluteFill style={{ backgroundColor: '#ECEAE3', opacity: p1Opacity }}>
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 16,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: 18 }}>
                <div style={{ flex: 1, borderBottom: '2px dotted rgba(28,28,26,0.35)' }} />
                <div style={{ fontFamily: FONT_SANS, fontSize: 50, fontWeight: 900, color: '#1B1C20', letterSpacing: 6 }}>
                  {props.personName}
                </div>
                <div style={{ flex: 1, borderBottom: '2px dotted rgba(28,28,26,0.35)' }} />
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: '#6E6D66', marginTop: 12, letterSpacing: 2 }}>
                {props.personRole}
              </div>
            </div>

            {/* Giant Background Typography aligned inside safe-zone optical center */}
            <div
              style={{
                position: 'absolute',
                top: 345,
                left: SAFE_ZONE.left - 10,
                right: SAFE_ZONE.right - 10,
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 175,
                fontWeight: 900,
                color: 'rgba(130, 126, 118, 0.28)',
                letterSpacing: -4,
                transform: `scale(${0.9 + bgTextSlide * 0.1}) translateY(${(1 - bgTextSlide) * 40}px)`,
                userSelect: 'none',
              }}
            >
              {props.bgBigText}
            </div>

            {/* Foreground Portrait Cutout rising cleanly into safe-zone lower edge */}
            <div
              style={{
                position: 'absolute',
                bottom: SAFE_ZONE.bottom - 120,
                left: SAFE_ZONE.left + SAFE_ZONE.width / 2,
                transform: `translate(-50%, ${(1 - portraitRise) * 140}px)`,
                width: 450,
                height: 620,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
              }}
            >
              <div
                style={{
                  width: 210,
                  height: 240,
                  borderRadius: '48% 48% 44% 44%',
                  background: 'radial-gradient(circle at 42% 35%, #FFE2CE, #D59B7C 72%, #8F5E4D)',
                  boxShadow: '0 24px 50px rgba(0,0,0,0.22)',
                  position: 'relative',
                  zIndex: 4,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -16,
                    left: -8,
                    right: -8,
                    height: 110,
                    borderRadius: '54% 54% 24% 24%',
                    background: 'linear-gradient(180deg, #1E1F25, #32343D)',
                  }}
                />
              </div>
              <div
                style={{
                  width: 430,
                  height: 390,
                  marginTop: -24,
                  borderRadius: '180px 180px 0 0',
                  background: 'linear-gradient(180deg, #25272E 0%, #121318 100%)',
                  boxShadow: '0 -12px 35px rgba(0,0,0,0.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingTop: 56,
                }}
              >
                <div style={{ width: 50, height: 64, borderRadius: 25, backgroundColor: '#191A1F', border: '3px solid #555966' }} />
                <div style={{ width: 20, height: 80, backgroundColor: '#2B2E38', borderRadius: 8, marginTop: -4 }} />
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                top: 410,
                left: SAFE_ZONE.left + 8,
                fontFamily: FONT_SANS,
                fontSize: 42,
                fontWeight: 900,
                color: '#5A554A',
                backgroundColor: 'rgba(244,206,71,0.9)',
                padding: '4px 18px',
                borderRadius: 6,
                transform: `translateX(${(1 - portraitRise) * -60}px)`,
              }}
            >
              {props.bgBigText}
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2: KINETIC BRAND SLOGAN REVEAL (inside Safe Zone) */}
        {frame >= 74 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 42%, #2B2D2F 0%, #18191B 100%)',
              opacity: p2In,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top,
                bottom: SAFE_ZONE.bottom,
                left: SAFE_ZONE.left + 16,
                right: SAFE_ZONE.right + 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 42,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  textAlign: 'left',
                  marginBottom: 56,
                  letterSpacing: 1,
                }}
              >
                {props.brandTitle}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sloganLines.map((line, idx) => {
                  const sp = easeSpring(frame, fps, line.delay, 14, 140);
                  const sweep = clampInterp(frame, [line.delay + 6, line.delay + 20], [0, 1]);
                  return (
                    <div
                      key={idx}
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 74,
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: -1.5,
                        color: line.highlight && sweep > 0.5 ? props.accentGold : '#FFFFFF',
                        opacity: sp,
                        transform: `translateY(${(1 - sp) * 34}px)`,
                        textShadow: line.highlight && sweep > 0.5 ? '0 0 28px rgba(244,206,71,0.35)' : 'none',
                      }}
                    >
                      {line.text}
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 64,
                  borderLeft: `4px solid ${props.accentGold}`,
                  paddingLeft: 18,
                  opacity: clampInterp(frame, [118, 134], [0, 1]),
                }}
              >
                <div style={{ fontFamily: FONT_SERIF, fontSize: 22, color: 'rgba(255,255,255,0.88)', lineHeight: 1.6 }}>
                  “2030年，打造出全球十亿人愿意生活在其中的虚拟世界。”
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: 'rgba(255,255,255,0.45)', marginTop: 8 }}>
                  VISION STATEMENT · 9:16 SAFE ZONE
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
