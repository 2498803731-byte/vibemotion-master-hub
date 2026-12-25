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
  WindowBlindShadowOverlay,
} from '../components/shared';

export const mg03Schema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  showSafeZone: z.boolean().default(false),
  tierBadge: z.string().default('4K Prime'),
  planName: z.string().default('标准版 1080P'),
  unitPriceLabel: z.string().default('¥ 1.20 / 秒'),
  totalSeconds: z.number().default(8),
  pricePerSec: z.number().default(1.2),
  footnote: z.string().default('无视频输入 · 按输出计费'),
  accentColor: z.string().default('#3A7AFE'),
});

export type MG03Props = z.infer<typeof mg03Schema>;

export const mg03DefaultProps: MG03Props = {
  aspect: '9:16',
  showSafeZone: false,
  tierBadge: '4K Prime',
  planName: '标准版 1080P',
  unitPriceLabel: '¥ 1.20 / 秒',
  totalSeconds: 8,
  pricePerSec: 1.2,
  footnote: '无视频输入 · 按输出计费',
  accentColor: '#3A7AFE',
};

export const MG03SplitFlapPricing4K: React.FC<MG03Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = props.aspect === '9:16';
  const sz = getSafeZone(props.aspect);

  const badgeIn = easeSpring(frame, fps, 6, 14, 150);
  const cardIn = easeSpring(frame, fps, 24, 15, 130);
  const rollProgress = clampInterp(frame, [38, 108], [0, 1]);

  const currentSec = Math.max(1, Math.round(rollProgress * props.totalSeconds));
  const currentTotal = (rollProgress * props.totalSeconds * props.pricePerSec).toFixed(2);
  const filmScroll = -frame * 2.4;

  // Coin stack count animates with price
  const coinCount = Math.max(1, Math.round(rollProgress * 7));

  return (
    <AdaptiveStage aspect={props.aspect as AspectMode} showSafeZone={props.showSafeZone}>
      {/* Warm sunlit studio cyclorama */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(145deg, #F6F5F0 0%, #E7E8EC 100%)',
        }}
      />
      <WindowBlindShadowOverlay opacity={0.075} />

      {/* Curved Scrolling Filmstrip Ribbon behind the cards */}
      <div
        style={{
          position: 'absolute',
          top: isV ? sz.top + 60 : sz.top + 28,
          left: -80 + filmScroll,
          display: 'flex',
          gap: 12,
          padding: '12px 16px',
          backgroundColor: '#161922',
          transform: isV ? 'rotate(-5deg)' : 'rotate(-3deg)',
          boxShadow: '0 20px 44px rgba(14,18,30,0.22)',
          opacity: 0.92,
        }}
      >
        {Array.from({ length: 14 }).map((_, idx) => (
          <div
            key={idx}
            style={{
              width: 118,
              height: 76,
              borderRadius: 6,
              background:
                idx % 3 === 0
                  ? 'linear-gradient(135deg, #2D5BFF, #88B8FF)'
                  : idx % 3 === 1
                    ? 'linear-gradient(135deg, #FF7A38, #FFD17A)'
                    : 'linear-gradient(135deg, #1E9E76, #8AE8B5)',
              position: 'relative',
              flexShrink: 0,
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <span
              style={{
                position: 'absolute',
                bottom: 4,
                right: 6,
                fontFamily: FONT_MONO,
                fontSize: 10,
                color: '#FFF',
                fontWeight: 700,
              }}
            >
              SHOT {String(idx + 1).padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>

      {/* Main Content Container inside Safe Zone */}
      <div
        style={{
          position: 'absolute',
          top: sz.top + (isV ? 170 : 120),
          left: sz.left + 10,
          right: sz.right + 10,
          bottom: sz.bottom + 18,
          display: 'flex',
          flexDirection: isV ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isV ? 26 : 36,
          fontFamily: FONT_SANS,
        }}
      >
        {/* 4K Prime Glass Pop-out Badge */}
        <div
          style={{
            transform: `scale(${0.75 + 0.25 * badgeIn}) translateY(${(1 - badgeIn) * 28}px)`,
            opacity: badgeIn,
            background: 'linear-gradient(135deg, #141824 0%, #242B3E 100%)',
            borderRadius: 24,
            padding: isV ? '26px 38px' : '38px 46px',
            border: '2px solid rgba(255,255,255,0.2)',
            boxShadow: '0 26px 56px rgba(15, 22, 42, 0.28)',
            textAlign: 'center',
            minWidth: isV ? 340 : 320,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              letterSpacing: 3,
              color: '#95A2BE',
              marginBottom: 8,
            }}
          >
            RESOLUTION MODE
          </div>
          <div
            style={{
              fontSize: isV ? 56 : 62,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: -1,
              background: `linear-gradient(90deg, #FFFFFF, ${props.accentColor})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {props.tierBadge}
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'inline-block',
              padding: '5px 14px',
              borderRadius: 99,
              backgroundColor: 'rgba(184, 232, 88, 0.16)',
              border: '1px solid #B8E858',
              color: '#B8E858',
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            CUT · NATIVE MASTERING
          </div>
        </div>

        {/* Mechanical Split-Flap Pricing Counter + Coin Stack */}
        <div
          style={{
            flex: isV ? undefined : 1,
            width: isV ? '100%' : 'auto',
            maxWidth: 580,
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: isV ? '24px 22px' : '28px 30px',
            border: '2px solid #161922',
            boxShadow: '10px 10px 0 #161922, 0 24px 48px rgba(0,0,0,0.12)',
            transform: `translateY(${(1 - cardIn) * 36}px)`,
            opacity: cardIn,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span
              style={{
                backgroundColor: '#161922',
                color: '#FFFFFF',
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              {props.planName}
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, color: props.accentColor }}>
              {props.unitPriceLabel}
            </span>
          </div>

          {/* Mechanical Split-Flap Digit Display */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#6E778B', marginBottom: 6 }}>
                输出时长 / 实付预估
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <div
                  style={{
                    backgroundColor: '#141720',
                    color: '#F8F9FB',
                    borderRadius: 12,
                    padding: '10px 16px',
                    fontFamily: FONT_MONO,
                    fontSize: isV ? 34 : 40,
                    fontWeight: 900,
                    position: 'relative',
                    boxShadow: 'inset 0 -3px 0 rgba(255,255,255,0.12)',
                  }}
                >
                  {currentSec}秒
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: '50%',
                      height: 2,
                      backgroundColor: 'rgba(0,0,0,0.65)',
                    }}
                  />
                </div>
                <span style={{ fontSize: 24, fontWeight: 900, color: '#141720' }}>→</span>
                <div
                  style={{
                    backgroundColor: '#141720',
                    color: '#B8E858',
                    borderRadius: 12,
                    padding: '10px 18px',
                    fontFamily: FONT_MONO,
                    fontSize: isV ? 38 : 44,
                    fontWeight: 900,
                    position: 'relative',
                  }}
                >
                  ¥{currentTotal}
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: '50%',
                      height: 2,
                      backgroundColor: 'rgba(0,0,0,0.65)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Animated 3D-feel Metallic Coin Stack */}
            <div
              style={{
                width: 68,
                height: 112,
                display: 'flex',
                flexDirection: 'column-reverse',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 2,
              }}
            >
              {Array.from({ length: coinCount }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    width: 52,
                    height: 12,
                    borderRadius: '50%',
                    background: 'linear-gradient(90deg, #D59B28, #FDE278, #C98C1F)',
                    border: '1.5px solid #8A5E10',
                    boxShadow: '0 2px 3px rgba(0,0,0,0.22)',
                  }}
                />
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              paddingTop: 12,
              borderTop: '1.5px dashed rgba(22,25,34,0.16)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 13,
              fontWeight: 700,
              color: '#525B6E',
            }}
          >
            <span>{props.footnote}</span>
            <span style={{ fontFamily: FONT_MONO, color: '#141720' }}>COST EFFICIENCY ★</span>
          </div>
        </div>
      </div>
    </AdaptiveStage>
  );
};
