import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, LandscapeStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock } from '../../shared/kinetic';

/* ============================================================================
 * L16 · 霓虹故障切片节奏秀 (reactvideoeditor/remotion-templates · Glitch Beat)
 * ========================================================================== */
export const L16ChaoMechanismFlow: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, beatIndex, beatProgress } = useBeatClock(130);
  // Crisp snare-hit glitch burst on offbeats
  const isGlitch = beatProgress < 0.22;
  const rgbSplit = isGlitch ? 16 * (1 - beatProgress / 0.22) : 2;
  const sliceShift = isGlitch ? Math.sin(frame * 7.3) * 44 : 0;
  const invertFlash = beatIndex % 4 === 3 && beatProgress < 0.14;
  const pop = disneyImpulse(frame, 8, { fromY: 160, fromRot: -6, squashIntensity: 0.28 });

  return (
    <LandscapeStage background={invertFlash ? accent : '#05060b'} showSafeZone={showSafeZone}>
      <KineticCamera bpm={130} punchAmount={0.04} swayDeg={1.1} shakeX={isGlitch ? sliceShift * 0.25 : 0}>
        {/* Geometric Laser Crosshairs */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: hexToRgba(accent, 0.28) }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 2, background: hexToRgba('#22d3ee', 0.28) }} />

        {/* RGB Chromatic Split Kinetic Title */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: `scale(${pop.scaleX * (1 + kick * 0.1)}, ${pop.scaleY * (1 - kick * 0.05)})` }}>
            {/* Cyan Ghost */}
            <div style={{ position: 'absolute', inset: 0, fontSize: 108, fontWeight: 900, color: '#22d3ee', transform: `translate(${-rgbSplit}px, ${-rgbSplit * 0.3}px)`, opacity: 0.85, whiteSpace: 'nowrap' }}>
              {title}
            </div>
            {/* Accent Ghost */}
            <div style={{ position: 'absolute', inset: 0, fontSize: 108, fontWeight: 900, color: accent, transform: `translate(${rgbSplit}px, ${rgbSplit * 0.3}px)`, opacity: 0.85, whiteSpace: 'nowrap' }}>
              {title}
            </div>
            {/* Main Crisp Layer */}
            <div style={{ position: 'relative', fontSize: 108, fontWeight: 900, color: invertFlash ? '#05060b' : '#ffffff', whiteSpace: 'nowrap', transform: `translateX(${sliceShift * 0.35}px)` }}>
              {title}
            </div>
          </div>

          <div style={{ marginTop: 22, padding: '10px 26px', background: invertFlash ? '#05060b' : accent, color: invertFlash ? '#fff' : '#05060b', fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, transform: `skewX(${isGlitch ? -18 : -6}deg)` }}>
            {subtitle}
          </div>
        </div>

        {/* Glitch Scan Bars */}
        {isGlitch && (
          <>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 180 + (frame * 19) % 360, height: 18, background: 'rgba(34,211,238,0.35)' }} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: 240 + (frame * 29) % 300, height: 10, background: hexToRgba(accent, 0.5) }} />
          </>
        )}
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L17 · 丝滑折叠折纸转场 (remocn · 3D Accordion Origami Reveal)
 * ========================================================================== */
export const L17CodeMotionExplainer: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(120);
  const strips = 5;

  return (
    <LandscapeStage background="#0c0f1a" showSafeZone={showSafeZone}>
      <KineticCamera bpm={120} punchAmount={0.022} swayDeg={0.7}>
        <div
          style={{
            position: 'absolute',
            inset: 68,
            perspective: 1400,
            display: 'flex',
            gap: 10,
          }}
        >
          {Array.from({ length: strips }).map((_, i) => {
            // Staggered overlapping 3D accordion unfold with spring overshoot
            const unfold = spring({
              frame: Math.max(0, frame - (10 + i * 7)),
              fps,
              config: { damping: 10, stiffness: 95 },
            });
            const angle = lerp(i % 2 === 0 ? -92 : 92, 0, unfold);
            const shade = Math.abs(angle) / 92;

            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: '100%',
                  borderRadius: 20,
                  background: `linear-gradient(160deg, ${accent}, #4f46e5)`,
                  transform: `rotateY(${angle}deg) scaleY(${0.92 + unfold * 0.08 + kick * 0.02})`,
                  transformOrigin: i % 2 === 0 ? 'left center' : 'right center',
                  boxShadow: '0 28px 60px rgba(0,0,0,0.55)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(255,255,255,0.28)',
                }}
              >
                {/* Dynamic fold lighting shadow */}
                <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${shade * 0.65})` }} />
                {/* Sliced Full-Canvas Typography */}
                <div
                  style={{
                    position: 'absolute',
                    left: -i * 228,
                    top: 0,
                    width: 1144,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#fde68a', letterSpacing: '0.24em', marginBottom: 14 }}>
                    3D ORIGAMI ACCORDION FOLD
                  </div>
                  <div style={{ fontSize: 88, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em' }}>
                    {title}
                  </div>
                  <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.88)', marginTop: 14 }}>{subtitle}</div>
                </div>
              </div>
            );
          })}
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L18 · 节拍声浪律动字效 (yigiterenyilmaz/versecraft · Kinetic Lyric Groove)
 * ========================================================================== */
export const L18SoundDanceBeatSync: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, groove } = useBeatClock(128);
  const lines = [
    { start: 0, text: 'FEEL THE', sub: '01 · 预备蓄力', bg: '#090714' },
    { start: 38, text: 'RHYTHM', sub: '02 · 弧线爆发', bg: '#1e1038' },
    { start: 76, text: 'NEVER STOP', sub: '03 · 过冲回弹', bg: '#0f172a' },
    { start: 112, text: title, sub: subtitle, bg: '#070910' },
  ];
  const activeIdx = frame < 38 ? 0 : frame < 76 ? 1 : frame < 112 ? 2 : 3;
  const cur = lines[activeIdx];
  const local = frame - cur.start;
  const m = disneyImpulse(local, 2, { fromX: activeIdx % 2 === 0 ? -240 : 240, fromY: 80, fromRot: activeIdx % 2 === 0 ? -12 : 12, squashIntensity: 0.3 });

  return (
    <LandscapeStage background={cur.bg} showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.04} swayDeg={1.8} shakeX={m.shakeX} shakeY={m.shakeY}>
        {/* Sweeping Background Equalizer Waves */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', opacity: 0.24 }}>
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 24,
                height: 80 + Math.abs(Math.sin(frame * 0.24 + i * 0.55)) * 380 * (0.55 + kick * 0.8),
                borderRadius: 99,
                background: i % 2 === 0 ? accent : '#38bdf8',
              }}
            />
          ))}
        </div>

        {/* Center Flying 3D Lyric Word */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', perspective: 900 }}>
          <div
            style={{
              fontSize: activeIdx === 3 ? 98 : 148,
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '-0.04em',
              textShadow: `0 12px 48px ${hexToRgba(accent, 0.75)}`,
              transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX * (1 + kick * 0.08)}, ${m.scaleY * (1 + kick * 0.14)}) rotate(${m.rotate + groove * 2}deg) skewX(${m.skewX}deg)`,
            }}
          >
            {cur.text}
          </div>
          <div style={{ marginTop: 20, fontFamily: FONT_MONO, fontSize: 22, color: accent, fontWeight: 800, letterSpacing: '0.18em' }}>
            ♫ {cur.sub}
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L19 · 极速赛道数据竞速榜 (iart-ai/motion-skills · Overtaking Bar Race)
 * ========================================================================== */
export const L19HoverslamPhysics: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const t = easeInOutCubic(clamp01((frame - 10) / 108));

  // Dynamic overtaking rankings! VibeMotion surges from #4 -> #1!
  const contenders = [
    { name: 'VibeMotion AI', col: accent, val: lerp(24, 98, Math.pow(t, 1.35)) },
    { name: 'Remotion Code', col: '#38bdf8', val: lerp(62, 82, t) },
    { name: 'MotionCool', col: '#a78bfa', val: lerp(54, 76, t) },
    { name: 'Traditional AE', col: '#64748b', val: lerp(78, 64, t) },
  ];

  // Sort dynamically for real overtaking swap!
  const ranked = [...contenders].sort((a, b) => b.val - a.val);

  return (
    <LandscapeStage background="#090c14" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.018} swayDeg={0.4}>
        <div style={{ position: 'absolute', top: 48, left: 74, right: 74, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: accent, letterSpacing: '0.18em' }}>
              DYNAMIC OVERTAKING BAR RACE
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#fff', marginTop: 6 }}>{title}</div>
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: '#94a3b8' }}>
            2026 · Q{Math.min(4, Math.floor(t * 4) + 1)}
          </div>
        </div>

        {/* Racing Lanes */}
        <div style={{ position: 'absolute', left: 74, right: 74, top: 186, bottom: 90 }}>
          {contenders.map((c) => {
            const rankIdx = ranked.findIndex((r) => r.name === c.name);
            const isLeader = rankIdx === 0;
            return (
              <div
                key={c.name}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: rankIdx * 108,
                  height: 82,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  transition: 'top 0.12s linear',
                }}
              >
                <div style={{ width: 220, fontSize: 22, fontWeight: 800, color: isLeader ? '#ffffff' : '#94a3b8', textAlign: 'right' }}>
                  {isLeader ? '👑 ' : ''}{c.name}
                </div>
                <div style={{ flex: 1, height: 64, background: 'rgba(255,255,255,0.05)', borderRadius: 16, overflow: 'hidden', padding: 5 }}>
                  <div
                    style={{
                      width: `${c.val}%`,
                      height: '100%',
                      borderRadius: 12,
                      background: c.col,
                      boxShadow: isLeader ? `0 0 36px ${hexToRgba(c.col, 0.7)}` : 'none',
                      transform: `scaleY(${isLeader ? 1 + kick * 0.08 : 1})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingRight: 18,
                      fontFamily: FONT_MONO,
                      fontSize: 24,
                      fontWeight: 900,
                      color: '#090c14',
                    }}
                  >
                    {Math.round(c.val * 38)}★
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ position: 'absolute', left: 74, bottom: 38, fontSize: 18, color: '#94a3b8' }}>{subtitle}</div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L20 · 磁力排版万花筒回弹 (vibe-motion/skills · Magnetic Kinetic Grid)
 * ========================================================================== */
export const L20CursorSwarmCanvas: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const cols = 8;
  const rows = 4;
  // Energy orb sweeping in smooth figure-8 attractor path
  const orbX = 640 + Math.sin(frame * 0.065) * 440;
  const orbY = 360 + Math.sin(frame * 0.13) * 190;

  return (
    <LandscapeStage background="#07090f" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.024} swayDeg={0.6}>
        {/* Magnetic Tile Matrix */}
        <div
          style={{
            position: 'absolute',
            inset: 64,
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            gap: 16,
          }}
        >
          {Array.from({ length: cols * rows }).map((_, idx) => {
            const c = idx % cols;
            const r = Math.floor(idx / cols);
            const cx = 64 + (c + 0.5) * (1152 / cols);
            const cy = 64 + (r + 0.5) * (592 / rows);
            const dx = orbX - cx;
            const dy = orbY - cy;
            const dist = Math.hypot(dx, dy);
            const pull = Math.max(0, 1 - dist / 340);
            const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

            return (
              <div
                key={idx}
                style={{
                  borderRadius: 18,
                  background: pull > 0.35 ? accent : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${pull > 0.2 ? accent : 'rgba(255,255,255,0.08)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 38,
                  fontWeight: 900,
                  color: pull > 0.35 ? '#07090f' : '#64748b',
                  transform: `scale(${1 + pull * 0.26 + kick * 0.04}) rotate(${angleDeg}deg)`,
                  boxShadow: pull > 0.4 ? `0 0 32px ${hexToRgba(accent, 0.6)}` : 'none',
                }}
              >
                ➔
              </div>
            );
          })}
        </div>

        {/* Center Floating Title Card with Elastic Punch */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <div
            style={{
              background: 'rgba(7, 9, 15, 0.88)',
              border: `3px solid ${accent}`,
              backdropFilter: 'blur(12px)',
              padding: '26px 52px',
              borderRadius: 24,
              textAlign: 'center',
              transform: `scale(${1 + kick * 0.06})`,
              boxShadow: `0 24px 64px rgba(0,0,0,0.75)`,
            }}
          >
            <div style={{ fontSize: 56, fontWeight: 900, color: '#ffffff' }}>{title}</div>
            <div style={{ fontSize: 19, color: accent, marginTop: 6, fontWeight: 700 }}>{subtitle}</div>
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};
