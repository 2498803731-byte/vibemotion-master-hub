import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, PORTRAIT_SAFE, PortraitStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock } from '../../shared/kinetic';

/* ============================================================================
 * P11 · 胶片卷轴帧率跳切 (iart-ai/motion-skills · 35mm Analog Film Reel)
 * ========================================================================== */
export const P11RetroPapercut: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);
  // Film advances rapidly with mechanical gate-weave recoil at frame 42 & 92
  const stop1 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 10, stiffness: 120 } });
  const stop2 = spring({ frame: Math.max(0, frame - 92), fps, config: { damping: 10, stiffness: 120 } });
  const stripY = -(stop1 * 620 + stop2 * 620);
  const flash = (frame >= 42 && frame <= 46) || (frame >= 92 && frame <= 96);

  const framesData = [
    { no: '35A', big: 'ANALOG', sub: '胶片齿孔急停质感', col: '#f97316' },
    { no: '36A', big: 'KINETIC', sub: '机械阻尼跳帧律动', col: '#38bdf8' },
    { no: '37A', big: title, sub: subtitle, col: accent },
  ];

  return (
    <PortraitStage background="#0c0a09" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.028} swayDeg={0.6}>
        {/* Left & Right 35mm Film Sprocket Tracks */}
        {[14, 668].map((x) => (
          <div key={x} style={{ position: 'absolute', left: x, top: -600, height: 3200, width: 38, transform: `translateY(${stripY}px)`, display: 'flex', flexDirection: 'column', gap: 28 }}>
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} style={{ width: 38, height: 26, borderRadius: 6, background: '#f5f5f4', opacity: 0.85 }} />
            ))}
          </div>
        ))}

        {/* Moving 35mm Film Frames */}
        <div style={{ position: 'absolute', left: 74, right: 74, top: 240, transform: `translateY(${stripY}px)`, display: 'flex', flexDirection: 'column', gap: 56 }}>
          {framesData.map((fd) => (
            <div
              key={fd.no}
              style={{
                height: 564,
                borderRadius: 22,
                background: `linear-gradient(155deg, ${fd.col}, #1c1917 88%)`,
                border: '6px solid #292524',
                padding: 36,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 24px 60px rgba(0,0,0,0.7)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 16, color: '#fde68a', fontWeight: 900 }}>
                <span>KODAK 500T</span>
                <span>FRAME {fd.no}</span>
              </div>
              <div style={{ fontSize: 64, fontWeight: 900, color: '#ffffff', lineHeight: 1.04, transform: `scale(${1 + kick * 0.04})` }}>
                {fd.big}
              </div>
              <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.88)', fontWeight: 700 }}>{fd.sub}</div>
            </div>
          ))}
        </div>

        {/* Kodak Halation Warm Light Leak Flash on Cut */}
        {flash && (
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 50%, rgba(255,180,90,0.65), ${hexToRgba(accent, 0.35)})`, pointerEvents: 'none' }} />
        )}
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P12 · 霓虹流体液态胶囊 (S1mpleSonny/neon-vibe-motion · Liquid Morph Pill)
 * ========================================================================== */
export const P12WatercolorStorybook: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const pills = [
    { label: 'ANTICIPATION', col: '#38bdf8', y: 240, phase: 0 },
    { label: 'SQUASH & STRETCH', col: accent, y: 400, phase: 1.4 },
    { label: 'FOLLOW THROUGH', col: '#a3e635', y: 560, phase: 2.8 },
    { label: title, col: '#f472b6', y: 720, phase: 4.2 },
  ];

  return (
    <PortraitStage background="#060812" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.03} swayDeg={1.0}>
        <div style={{ position: 'absolute', left: PORTRAIT_SAFE.left, top: PORTRAIT_SAFE.top + 8, width: PORTRAIT_SAFE.safeW }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900, letterSpacing: '0.18em' }}>
            LIQUID MORPH CAPSULES · 126 BPM
          </div>
          <div style={{ fontSize: 18, color: '#94a3b8', marginTop: 4 }}>{subtitle}</div>
        </div>

        {/* Stretching & Morphing Neon Pills */}
        {pills.map((p, idx) => {
          const wave = Math.sin(frame * 0.095 + p.phase);
          const stretchX = 1 + Math.abs(Math.cos(frame * 0.095 + p.phase)) * 0.24 + kick * 0.08;
          const squashY = 1 / Math.sqrt(stretchX);
          const slideX = wave * 42;
          return (
            <div
              key={p.label}
              style={{
                position: 'absolute',
                left: PORTRAIT_SAFE.left + 16,
                top: p.y,
                width: PORTRAIT_SAFE.safeW - 32,
                height: 118,
                borderRadius: 999,
                background: `linear-gradient(120deg, ${p.col}, ${hexToRgba(p.col, 0.45)})`,
                border: '3px solid rgba(255,255,255,0.45)',
                boxShadow: `0 18px 46px ${hexToRgba(p.col, 0.45)}, inset 0 4px 0 rgba(255,255,255,0.6)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translateX(${slideX}px) scale(${stretchX}, ${squashY}) rotate(${wave * 3}deg)`,
              }}
            >
              <span style={{ fontSize: idx === 3 ? 34 : 30, fontWeight: 900, color: '#060812', letterSpacing: '-0.02em' }}>
                {p.label}
              </span>
            </div>
          );
        })}
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P13 · 竖屏波普漫画连环炸 (Jackywxsz/motioncool · Vertical Manga Smash)
 * ========================================================================== */
export const P13ClayMiniature: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(128);
  const p1 = disneyImpulse(frame, 6, { fromX: -340, fromY: 0, fromRot: -12, squashIntensity: 0.28 });
  const p2 = disneyImpulse(frame, 30, { fromX: 340, fromY: 0, fromRot: 12, squashIntensity: 0.28 });
  const boom = disneyImpulse(frame, 58, { fromY: -220, fromRot: -18, squashIntensity: 0.36 });
  const flash = frame >= 66 && frame <= 69;

  return (
    <PortraitStage background={flash ? accent : '#f8fafc'} showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.036} swayDeg={1.2} shakeX={boom.shakeX * 1.6} shakeY={boom.shakeY * 1.6}>
        {/* Rotating Speedlines */}
        <svg width={720} height={1280} style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(360, 620) rotate(${frame * 1.1})`}>
            {Array.from({ length: 36 }).map((_, i) => (
              <polygon key={i} points="110,-2 820,-18 820,18 110,2" fill={i % 2 === 0 ? '#0f172a' : 'rgba(15,23,42,0.18)'} transform={`rotate(${i * 10})`} />
            ))}
          </g>
        </svg>

        <div style={{ position: 'absolute', left: PORTRAIT_SAFE.left, top: PORTRAIT_SAFE.top + 8, width: PORTRAIT_SAFE.safeW, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Diagonal Panel 1 */}
          <div
            style={{
              background: '#ffffff',
              border: '7px solid #0f172a',
              boxShadow: '12px 12px 0 #0f172a',
              padding: '26px 28px',
              transform: `translate(${p1.tx}px, ${p1.ty}px) rotate(${-2 + p1.rotate}deg) scale(${p1.scaleX}, ${p1.scaleY})`,
              opacity: p1.opacity,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: accent }}>VERTICAL MANGA SMASH!</div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#0f172a', lineHeight: 1.05, marginTop: 8 }}>{title}</div>
          </div>

          {/* Diagonal Panel 2 - IMPACT BOOM */}
          <div
            style={{
              background: '#0f172a',
              border: '7px solid #0f172a',
              boxShadow: `12px 12px 0 ${accent}`,
              height: 330,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translate(${p2.tx}px, ${p2.ty}px) rotate(${2 + p2.rotate}deg) scale(${p2.scaleX}, ${p2.scaleY})`,
              opacity: p2.opacity,
            }}
          >
            <div
              style={{
                fontSize: 132,
                fontWeight: 900,
                color: accent,
                textShadow: '7px 7px 0 #ffffff',
                transform: `scale(${boom.scaleX * (1 + kick * 0.14)}, ${boom.scaleY * (1 + kick * 0.14)}) rotate(${-8 + boom.rotate}deg)`,
              }}
            >
              炸!!
            </div>
          </div>

          {/* Speech Bubble */}
          <div
            style={{
              background: '#fde047',
              border: '6px solid #0f172a',
              borderRadius: '34px 34px 34px 6px',
              padding: '20px 26px',
              fontSize: 24,
              fontWeight: 900,
              color: '#0f172a',
              boxShadow: '10px 10px 0 #0f172a',
              transform: `scale(${1 + kick * 0.05})`,
            }}
          >
            “{subtitle}”
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P14 · 3D 旋转魔方词块墙 (vibe-motion/skills · 3D Rotating Prism Stack)
 * ========================================================================== */
export const P14AutoMotionSrt: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);
  const bars = [
    { front: 'VIBE', top: 'FAST', col: '#111827', col2: accent },
    { front: 'MOTION', top: 'FLUID', col: accent, col2: '#38bdf8' },
    { front: '3D PRISM', top: 'BEAT 126', col: '#1e1b4b', col2: '#a3e635' },
    { front: title, top: 'READY!!', col: '#0f172a', col2: '#f472b6' },
  ];

  return (
    <PortraitStage background="#070910" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.025} swayDeg={0.8}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 12,
            width: PORTRAIT_SAFE.safeW,
            height: PORTRAIT_SAFE.safeH - 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900 }}>3D PRISM CASCADE ROTATION</div>
            <div style={{ fontSize: 18, color: '#94a3b8', marginTop: 4 }}>{subtitle}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, perspective: 1000 }}>
            {bars.map((b, i) => {
              // Staggered overlapping 90-deg flip forward then back!
              const flip1 = spring({ frame: Math.max(0, frame - (16 + i * 8)), fps, config: { damping: 11, stiffness: 105 } });
              const flip2 = spring({ frame: Math.max(0, frame - (84 + i * 8)), fps, config: { damping: 11, stiffness: 105 } });
              const angleX = (flip1 - flip2) * 90;

              return (
                <div key={b.front} style={{ height: 148, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateX(${angleX}deg) scale(${1 + kick * 0.025})` }}>
                  {/* Front Face */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 20,
                      background: b.col,
                      border: `2.5px solid ${hexToRgba(b.col2, 0.75)}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: i === 3 ? 44 : 62,
                      fontWeight: 900,
                      color: '#ffffff',
                      transform: 'translateZ(74px)',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    {b.front}
                  </div>
                  {/* Bottom Face rotating up into view */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 20,
                      background: b.col2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 58,
                      fontWeight: 900,
                      color: '#070910',
                      transform: 'rotateX(-90deg) translateZ(74px)',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    {b.top}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P15 · 高能雷达声波卡点 (vibe-motion/sound + dance · Bass-Drop Kinetic Pulse)
 * ========================================================================== */
export const P15ChaoVerticalTech: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, beatIndex, beatProgress } = useBeatClock(128);

  return (
    <PortraitStage background="#07050f" showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.05} swayDeg={1.5}>
        {/* Expanding Bass Shockwaves */}
        {[0, 0.33, 0.66].map((off) => {
          const p = (beatProgress + off) % 1;
          return (
            <div
              key={off}
              style={{
                position: 'absolute',
                left: 332 - (100 + p * 540) / 2,
                top: 575 - (100 + p * 540) / 2,
                width: 100 + p * 540,
                height: 100 + p * 540,
                borderRadius: '50%',
                border: `${Math.max(2, 8 * (1 - p))}px solid ${hexToRgba(accent, (1 - p) * 0.85)}`,
              }}
            />
          );
        })}

        {/* Vertical Stacked Kinetic Echo Text */}
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top,
            width: PORTRAIT_SAFE.safeW,
            height: PORTRAIT_SAFE.safeH,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {[-2, -1, 0, 1, 2].map((slot) => {
            const isCenter = slot === 0;
            return (
              <div
                key={slot}
                style={{
                  fontSize: isCenter ? 68 : 54,
                  fontWeight: 900,
                  color: isCenter ? '#ffffff' : 'transparent',
                  WebkitTextStroke: isCenter ? 'none' : `2px ${hexToRgba(accent, 0.55 - Math.abs(slot) * 0.16)}`,
                  transform: `scale(${isCenter ? 1 + kick * 0.18 : 1 + kick * 0.08}) translateY(${slot * kick * 12}px)`,
                  textShadow: isCenter ? `0 0 44px ${accent}` : 'none',
                  textAlign: 'center',
                }}
              >
                {title}
              </div>
            );
          })}

          <div
            style={{
              marginTop: 26,
              padding: '10px 24px',
              borderRadius: 99,
              background: accent,
              color: '#07050f',
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 900,
              transform: `scale(${1 + kick * 0.12})`,
            }}
          >
            ♫ BASS DROP #{beatIndex + 1} · {subtitle}
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};
