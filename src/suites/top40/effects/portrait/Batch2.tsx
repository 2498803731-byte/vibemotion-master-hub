import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, FONT_SERIF, PORTRAIT_SAFE, PortraitStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock } from '../../shared/kinetic';

/* ============================================================================
 * P06 · 苹果风极速三连切 (IskakovDamir/apple-motion · Apple Reels Recap)
 * ========================================================================== */
export const P06ProceduralFish: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(127);
  const act = frame < 44 ? 0 : frame < 94 ? 1 : 2;
  const local = act === 0 ? frame : act === 1 ? frame - 44 : frame - 94;
  const zoomIn = easeOutCubic(clamp01(local / 14));
  const pillExpand = easeInOutCubic(clamp01((local - 4) / 20));
  const pop = disneyImpulse(local, 4, { fromY: 160, fromRot: -6, squashIntensity: 0.28 });

  return (
    <PortraitStage
      background={act === 0 ? '#ffffff' : act === 1 ? '#090b12' : accent}
      showSafeZone={showSafeZone}
    >
      <KineticCamera bpm={127} punchAmount={0.038} swayDeg={1.0} shakeX={pop.shakeX} shakeY={pop.shakeY}>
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
            textAlign: 'center',
          }}
        >
          {act === 0 && (
            <div style={{ transform: `scale(${lerp(2.6, 1.0, zoomIn) * (1 + kick * 0.08)})` }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: accent, fontWeight: 900, letterSpacing: '0.2em' }}>
                SHOT ON CODE
              </div>
              <div style={{ fontSize: 108, fontWeight: 900, color: '#090b12', letterSpacing: '-0.05em', lineHeight: 0.96, marginTop: 10 }}>
                PURE<br />FLOW.
              </div>
            </div>
          )}

          {act === 1 && (
            <div
              style={{
                width: lerp(150, 540, pillExpand),
                height: lerp(150, 440, pillExpand),
                borderRadius: lerp(999, 44, pillExpand),
                background: `linear-gradient(145deg, ${accent}, #38bdf8)`,
                boxShadow: `0 0 80px ${hexToRgba(accent, 0.65)}, inset 0 2px 0 rgba(255,255,255,0.65)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 28,
              }}
            >
              <div style={{ fontSize: 82, fontWeight: 900, color: '#fff', transform: `scale(${1 + kick * 0.1})` }}>127</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: '#fff', fontWeight: 800, marginTop: 8 }}>BPM LIQUID GLASS</div>
            </div>
          )}

          {act === 2 && (
            <div style={{ transform: `translate(${pop.tx}px, ${pop.ty}px) scale(${pop.scaleX}, ${pop.scaleY}) rotate(${pop.rotate}deg)` }}>
              <div style={{ display: 'inline-block', padding: '10px 24px', borderRadius: 99, background: '#090b12', color: '#fff', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900 }}>
                WWDC STYLE RECAP
              </div>
              <div style={{ fontSize: 72, fontWeight: 900, color: '#090b12', lineHeight: 1.04, marginTop: 22 }}>{title}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'rgba(9,11,18,0.8)', marginTop: 14 }}>{subtitle}</div>
            </div>
          )}
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P07 · 竖屏 3D 卡片瀑布洗牌 (vibe-motion/skills · 3D Card Fan Shuffle)
 * ========================================================================== */
export const P07ColorizeTyndall: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);
  const deck = [
    { tag: 'CARD 01', big: 'ANTICIPATE', col: '#38bdf8' },
    { tag: 'CARD 02', big: 'SQUASH', col: '#a3e635' },
    { tag: 'CARD 03', big: 'STRETCH', col: '#f472b6' },
    { tag: 'CARD 04', big: 'OVERLAP', col: '#fbbf24' },
    { tag: 'CARD 05', big: title, col: accent },
  ];

  // Active card index shuffles cleanly every 28 frames along a sweeping 3D arc!
  const activeIdx = Math.min(4, Math.floor(frame / 28));

  return (
    <PortraitStage background="radial-gradient(circle at 50% 45%, #191d30 0%, #070910 75%)" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.025} swayDeg={0.8}>
        <div style={{ position: 'absolute', left: PORTRAIT_SAFE.left, top: PORTRAIT_SAFE.top + 8, width: PORTRAIT_SAFE.safeW }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900 }}>3D ARC FAN SHUFFLE</div>
          <div style={{ fontSize: 20, color: '#cbd5e1', marginTop: 4 }}>{subtitle}</div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 80,
            width: PORTRAIT_SAFE.safeW,
            height: 720,
            perspective: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {deck.map((card, i) => {
            const rel = i - activeIdx;
            const local = frame - i * 28;
            const flyOut = i < activeIdx ? spring({ frame: Math.max(0, frame - (i + 1) * 28), fps, config: { damping: 14, stiffness: 120 } }) : 0;
            const popIn = i === activeIdx ? disneyImpulse(local, 0, { fromY: 140, fromRot: -12, anticipationFrames: 0, launchFrames: 8, squashIntensity: 0.22 }) : null;

            const tx = flyOut * (i % 2 === 0 ? -520 : 520) + (popIn?.tx ?? 0);
            const ty = rel * 28 - flyOut * 160 + (popIn?.ty ?? 0);
            const tz = -Math.max(0, rel) * 75;
            const rotZ = rel * 6 - flyOut * 28 + (popIn?.rotate ?? 0);

            return (
              <div
                key={card.tag}
                style={{
                  position: 'absolute',
                  width: 470,
                  height: 540,
                  borderRadius: 34,
                  background: `linear-gradient(155deg, ${card.col}, #0f172a 92%)`,
                  border: '3px solid rgba(255,255,255,0.34)',
                  boxShadow: '0 32px 70px rgba(0,0,0,0.65)',
                  padding: 36,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateZ(${rotZ}deg) scale(${(popIn?.scaleX ?? 1) * (i === activeIdx ? 1 + kick * 0.03 : 0.94)}, ${popIn?.scaleY ?? 1})`,
                  opacity: 1 - flyOut * 0.95,
                  zIndex: 20 - Math.max(0, rel),
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: '#090b10' }}>
                  <span>{card.tag}</span>
                  <span>0{i + 1}/05</span>
                </div>
                <div style={{ fontSize: i === 4 ? 54 : 66, fontWeight: 900, color: '#ffffff', lineHeight: 1.05, textShadow: '0 8px 28px rgba(0,0,0,0.4)' }}>
                  {card.big}
                </div>
                <div style={{ height: 10, borderRadius: 99, background: 'rgba(255,255,255,0.35)', width: '75%' }} />
              </div>
            );
          })}
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P08 · 弹力果冻方块接力 (vibe-motion/skills · Disney 12 Principles Relay)
 * ========================================================================== */
export const P08Disney12Rules: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const blocks = [
    { label: '01 · 蓄力', col: '#38bdf8', start: 10, targetY: 790 },
    { label: '02 · 挤压', col: accent, start: 42, targetY: 635 },
    { label: '03 · 惯性', col: '#a3e635', start: 74, targetY: 480 },
  ];

  const totalShakeX = blocks.reduce((acc, b) => acc + disneyImpulse(frame, b.start, { fromY: -460 }).shakeX, 0);
  const totalShakeY = blocks.reduce((acc, b) => acc + disneyImpulse(frame, b.start, { fromY: -460 }).shakeY, 0);

  return (
    <PortraitStage background="radial-gradient(circle at 50% 60%, #1d1936 0%, #090a12 75%)" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.025} shakeX={totalShakeX * 1.4} shakeY={totalShakeY * 1.4}>
        <div style={{ position: 'absolute', left: PORTRAIT_SAFE.left, top: PORTRAIT_SAFE.top + 10, width: PORTRAIT_SAFE.safeW }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900 }}>DISNEY 12 RULES · JELLY STACK</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: '#fff', marginTop: 6 }}>{title}</div>
          <div style={{ fontSize: 17, color: '#94a3b8', marginTop: 4 }}>{subtitle}</div>
        </div>

        {/* Elastic Ground Floor */}
        <div style={{ position: 'absolute', left: 60, right: 96, top: 938, height: 5, borderRadius: 99, background: 'rgba(255,255,255,0.22)' }} />

        {/* 3 Bouncing Squash-and-Stretch Jelly Blocks stacking on top of each other */}
        {blocks.map((b, idx) => {
          const m = disneyImpulse(frame, b.start, {
            fromX: idx % 2 === 0 ? -120 : 120,
            fromY: -420,
            fromRot: idx % 2 === 0 ? -24 : 24,
            anticipationFrames: 4,
            launchFrames: 11,
            squashIntensity: 0.38,
          });
          // Secondary squash when the NEXT block lands on top of this block!
          const nextBlock = blocks[idx + 1];
          const crushed = nextBlock ? disneyImpulse(frame, nextBlock.start, { fromY: -420, launchFrames: 11 }).impact : 0;

          return (
            <div
              key={b.label}
              style={{
                position: 'absolute',
                left: 112,
                top: b.targetY,
                width: 440,
                height: 142,
                borderRadius: 34,
                background: b.col,
                border: '5px solid #090a12',
                boxShadow: `0 20px 44px ${hexToRgba(b.col, 0.38)}, inset 0 6px 0 rgba(255,255,255,0.45)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 34px',
                transformOrigin: 'center bottom',
                transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX * (1 + crushed * 0.28 + kick * 0.03)}, ${m.scaleY * (1 - crushed * 0.24 - kick * 0.02)}) rotate(${m.rotate}deg) skewX(${m.skewX}deg)`,
                opacity: m.opacity,
              }}
            >
              <span style={{ fontSize: 38, fontWeight: 900, color: '#090a12' }}>{b.label}</span>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 14, height: 18, borderRadius: 99, background: '#090a12' }} />
                <div style={{ width: 14, height: 18, borderRadius: 99, background: '#090a12' }} />
              </div>
            </div>
          );
        })}
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P09 · 爆款撕纸拼贴快闪 (Jackywxsz/motioncool · Torn-Paper Stop-Motion Cut)
 * ========================================================================== */
export const P09MuseumComicGrid: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  // 2fps authentic stop-motion paper wiggle!
  const stepFrame = Math.floor(frame / 4);
  const wiggle = Math.sin(stepFrame * 2.7) * 2.4;

  const strips = [
    { text: 'STOP', bg: '#111827', fg: '#facc15', start: 6, rot: -4 },
    { text: 'MAKING', bg: accent, fg: '#ffffff', start: 26, rot: 3 },
    { text: 'BORING PPT', bg: '#ffffff', fg: '#111827', start: 46, rot: -2.5 },
    { text: title, bg: '#111827', fg: '#ffffff', start: 70, rot: 2 },
  ];

  return (
    <PortraitStage background="#e7dcc8" showSafeZone={showSafeZone}>
      {/* Kraft Paper Halftone Texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(41,37,36,0.16) 1.5px, transparent 1.5px)',
          backgroundSize: '14px 14px',
        }}
      />

      <KineticCamera bpm={126} punchAmount={0.03} swayDeg={0.8}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 20,
            width: PORTRAIT_SAFE.safeW,
            height: PORTRAIT_SAFE.safeH - 40,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 24,
          }}
        >
          {strips.map((st, idx) => {
            const m = disneyImpulse(frame, st.start, {
              fromX: idx % 2 === 0 ? -360 : 360,
              fromY: 40,
              fromRot: idx % 2 === 0 ? -18 : 18,
              anticipationFrames: 3,
              launchFrames: 7,
              squashIntensity: 0.28,
            });
            return (
              <div
                key={idx}
                style={{
                  background: st.bg,
                  color: st.fg,
                  padding: '22px 28px',
                  border: '5px solid #111827',
                  boxShadow: '10px 10px 0 #111827',
                  clipPath: 'polygon(1% 4%, 99% 0%, 98% 96%, 0% 100%)',
                  transform: `translate(${m.tx}px, ${m.ty}px) rotate(${st.rot + wiggle * (idx % 2 === 0 ? 1 : -1) + m.rotate}deg) scale(${m.scaleX * (1 + kick * 0.03)}, ${m.scaleY})`,
                  opacity: m.opacity,
                }}
              >
                <div style={{ fontSize: idx === 3 ? 44 : 52, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.05, textAlign: 'center' }}>
                  {st.text}
                </div>
              </div>
            );
          })}

          <div
            style={{
              alignSelf: 'flex-start',
              marginTop: 8,
              background: '#facc15',
              color: '#111827',
              border: '4px solid #111827',
              padding: '10px 20px',
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
              transform: `rotate(${-3 - wiggle}deg)`,
            }}
          >
            ★ {subtitle}
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P10 · 机械翻页机场时刻表 (remocn · Solari 3D Split-Flap Cascade)
 * ========================================================================== */
export const P10PlushWoolFelt: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const rows = ['VIBE 2026', 'MOTION 12', '60FPS PRO', 'READY NOW'];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ';

  return (
    <PortraitStage background="#121318" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.02} swayDeg={0.5}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 14,
            width: PORTRAIT_SAFE.safeW,
            height: PORTRAIT_SAFE.safeH - 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900, letterSpacing: '0.2em' }}>
              SOLARI SPLIT-FLAP BOARD
            </div>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#fff', marginTop: 8 }}>{title}</div>
            <div style={{ fontSize: 17, color: '#94a3b8', marginTop: 4 }}>{subtitle}</div>
          </div>

          {/* 4 Rows of 3D Mechanical Flipping Split-Flap Tiles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, perspective: 900 }}>
            {rows.map((word, rIdx) => (
              <div key={word} style={{ display: 'flex', gap: 6 }}>
                {word.split('').map((targetChar, cIdx) => {
                  const lockFrame = 18 + rIdx * 20 + cIdx * 4;
                  const flipping = frame < lockFrame;
                  const flapPhase = (frame % 4) / 4;
                  const curChar = flipping
                    ? alphabet[(frame * 3 + rIdx * 7 + cIdx * 5) % alphabet.length]
                    : targetChar;
                  const snapBounce = frame >= lockFrame && frame < lockFrame + 8 ? Math.sin((frame - lockFrame) * 1.1) * 14 : 0;

                  return (
                    <div
                      key={cIdx}
                      style={{
                        flex: 1,
                        height: 98,
                        borderRadius: 10,
                        background: rIdx === 3 && !flipping ? accent : '#1e212b',
                        border: '2px solid rgba(255,255,255,0.12)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT_MONO,
                        fontSize: 46,
                        fontWeight: 900,
                        color: rIdx === 3 && !flipping ? '#090b10' : '#f8fafc',
                        transform: `rotateX(${flipping ? -flapPhase * 120 : snapBounce}deg)`,
                        boxShadow: '0 10px 22px rgba(0,0,0,0.55)',
                      }}
                    >
                      {curChar}
                      {/* Center Mechanical Hinge Line */}
                      <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: 'rgba(0,0,0,0.65)' }} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '14px 20px',
              borderRadius: 14,
              background: 'rgba(255,255,255,0.05)',
              border: `1.5px solid ${hexToRgba(accent, 0.5)}`,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONT_MONO,
              fontSize: 15,
              color: '#e2e8f0',
              transform: `scale(${1 + kick * 0.025})`,
            }}
          >
            <span>GATE 40 · BOARDING</span>
            <span style={{ color: accent, fontWeight: 900 }}>ON TIME ●</span>
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};
