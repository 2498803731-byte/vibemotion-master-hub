import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, LandscapeStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock, whipPanState } from '../../shared/kinetic';

/* ============================================================================
 * L01 · Apple WWDC 节拍快切复盘 (IskakovDamir/apple-motion · 126 BPM 4-Shot Recap)
 * ========================================================================== */
export const L01PerspectiveIllusion: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, groove } = useBeatClock(126);
  // 4 rapid beat-locked shots (~36 frames each, exact Apple Sept Recap cadence)
  const shot = frame < 36 ? 0 : frame < 74 ? 1 : frame < 112 ? 2 : 3;
  const local = shot === 0 ? frame : shot === 1 ? frame - 36 : shot === 2 ? frame - 74 : frame - 112;

  const s0 = disneyImpulse(local, 4, { fromY: 160, fromRot: -6, squashIntensity: 0.28 });
  const pillExpand = easeInOutCubic(clamp01((local - 6) / 18));
  const cards = ['LIQUID GLASS', '126 BPM CUTS', 'ZERO PPT'];

  return (
    <LandscapeStage
      background={shot === 0 ? '#f8fafc' : shot === 1 ? '#090b10' : shot === 2 ? accent : '#05060b'}
      showSafeZone={showSafeZone}
    >
      <KineticCamera bpm={126} punchAmount={0.032} swayDeg={0.9} shakeX={s0.shakeX} shakeY={s0.shakeY}>
        {/* SHOT 0: Pure White Giant Kinetic Slam */}
        {shot === 0 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                fontSize: 132,
                fontWeight: 900,
                color: '#090b10',
                letterSpacing: '-0.05em',
                transform: `translate(${s0.tx}px, ${s0.ty}px) scale(${s0.scaleX}, ${s0.scaleY}) rotate(${s0.rotate}deg) skewX(${s0.skewX}deg)`,
              }}
            >
              {title}
            </div>
            <div
              style={{
                marginTop: 18,
                padding: '8px 22px',
                borderRadius: 999,
                background: accent,
                color: '#ffffff',
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 800,
                transform: `scale(${1 + kick * 0.12})`,
              }}
            >
              APPLE RECAP · 126 BPM
            </div>
          </div>
        )}

        {/* SHOT 1: Liquid Glass Pill Morph -> Full Color Flood */}
        {shot === 1 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: lerp(240, 1180, pillExpand),
                height: lerp(110, 560, pillExpand),
                borderRadius: lerp(999, 36, pillExpand),
                background: `linear-gradient(135deg, ${accent}, #38bdf8)`,
                boxShadow: `0 0 90px ${hexToRgba(accent, 0.55)}, inset 0 2px 0 rgba(255,255,255,0.6)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${1 + kick * 0.05})`,
              }}
            >
              <div style={{ fontSize: lerp(34, 96, pillExpand), fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em' }}>
                FAST. FLUID.
              </div>
              <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.88)', marginTop: 10, opacity: pillExpand }}>
                {subtitle}
              </div>
            </div>
          </div>
        )}

        {/* SHOT 2: 3-Card Staggered Spring Fan with Velocity Skew */}
        {shot === 2 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 80px' }}>
            {cards.map((label, idx) => {
              const m = disneyImpulse(local, 2 + idx * 5, { fromY: 240, fromRot: idx === 0 ? -14 : idx === 2 ? 14 : -4, squashIntensity: 0.25 });
              return (
                <div
                  key={label}
                  style={{
                    flex: 1,
                    height: 360,
                    borderRadius: 28,
                    background: '#090b10',
                    color: '#ffffff',
                    padding: 34,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 32px 70px rgba(0,0,0,0.45)',
                    transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX}, ${m.scaleY}) rotate(${m.rotate + groove * (idx - 1) * 2}deg) skewX(${m.skewX}deg)`,
                    opacity: m.opacity,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: accent, fontWeight: 800 }}>0{idx + 1} / SHOT</div>
                  <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.05 }}>{label}</div>
                  <div style={{ height: 8, borderRadius: 99, background: accent, width: `${55 + idx * 20}%` }} />
                </div>
              );
            })}
          </div>
        )}

        {/* SHOT 3: Zoom-Through Word Punch Finale */}
        {shot === 3 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 50% 50%, ${hexToRgba(accent, 0.42)} 0%, #05060b 68%)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                fontSize: 118,
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '-0.04em',
                transform: `scale(${lerp(2.4, 1.0, easeOutCubic(clamp01(local / 12))) * (1 + kick * 0.08)})`,
              }}
            >
              {title}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: accent, marginTop: 16, letterSpacing: '0.18em' }}>
              SHOT ON CODE · 60FPS READY
            </div>
          </div>
        )}
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L02 · 尺子游标精密弹跳 (KEPT & SUPERCHARGED with Anticipation + Multi-Beat Snap)
 * ========================================================================== */
export const L02RulerProgress: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);

  // 3 energetic multi-beat stops with anticipation pullback & spring overshoot: 0 -> 34 -> 72 -> 96.8
  const leg1 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 10, stiffness: 120 } });
  const leg2 = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 9, stiffness: 135 } });
  const leg3 = spring({ frame: Math.max(0, frame - 96), fps, config: { damping: 9, stiffness: 145 } });
  // Anticipation dip right before leg1 and leg2
  const antic = (frame >= 2 && frame < 8 ? -4.5 * Math.sin(((frame - 2) / 6) * Math.PI) : 0) +
    (frame >= 46 && frame < 52 ? -5.0 * Math.sin(((frame - 46) / 6) * Math.PI) : 0);

  const displayVal = Math.max(0, Math.min(100, leg1 * 34 + leg2 * 38 + leg3 * 24.8 + antic));
  const pxPerUnit = 26;
  const ticks = Array.from({ length: 121 }, (_, i) => i - 10);

  // Velocity-based needle tilt (Follow-through!)
  const prevVal = Math.max(
    0,
    spring({ frame: Math.max(0, frame - 9), fps, config: { damping: 10, stiffness: 120 } }) * 34 +
      spring({ frame: Math.max(0, frame - 53), fps, config: { damping: 9, stiffness: 135 } }) * 38 +
      spring({ frame: Math.max(0, frame - 97), fps, config: { damping: 9, stiffness: 145 } }) * 24.8
  );
  const vel = displayVal - prevVal;
  const needleTilt = Math.max(-16, Math.min(16, -vel * 3.2));

  return (
    <LandscapeStage
      background="radial-gradient(circle at 50% 30%, #1c2230 0%, #090c13 72%)"
      showSafeZone={showSafeZone}
    >
      <KineticCamera bpm={126} punchAmount={0.022} swayDeg={0.5} baseScale={1.01 + (Math.abs(vel) > 1.5 ? 0.025 : 0)}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Header */}
        <div style={{ position: 'absolute', top: 62, left: 78, right: 78, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: accent, letterSpacing: '0.18em' }}>
              ANTICIPATION + SPRING OVERSHOOT SCALE
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#f8fafc', marginTop: 6 }}>{title}</div>
            <div style={{ fontSize: 18, color: '#94a3b8', marginTop: 4 }}>{subtitle}</div>
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 104,
              fontWeight: 900,
              lineHeight: 0.9,
              color: '#ffffff',
              letterSpacing: '-0.04em',
              transform: `scale(${1 + kick * 0.06}, ${1 - kick * 0.03})`,
            }}
          >
            {displayVal.toFixed(1)}
            <span style={{ fontSize: 40, color: accent, marginLeft: 4 }}>%</span>
          </div>
        </div>

        {/* Machined Ruler Track */}
        <div
          style={{
            position: 'absolute',
            left: 64,
            right: 64,
            top: 300,
            height: 230,
            borderRadius: 24,
            background: 'linear-gradient(180deg, #161b26 0%, #0f131c 100%)',
            border: `1.5px solid ${hexToRgba(accent, 0.35 + kick * 0.35)}`,
            boxShadow: `0 30px 70px rgba(0,0,0,0.6), 0 0 ${24 + kick * 36}px ${hexToRgba(accent, 0.2)}`,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '50%', background: `linear-gradient(90deg, ${hexToRgba(accent, 0.02)}, ${hexToRgba(accent, 0.25)})` }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, transform: `translateX(${576 - displayVal * pxPerUnit}px) skewX(${-vel * 1.4}deg)` }}>
            {ticks.map((unit) => {
              const isMajor = unit % 10 === 0;
              const isMid = unit % 5 === 0 && !isMajor;
              const isPassed = unit <= displayVal;
              return (
                <div key={unit} style={{ position: 'absolute', left: unit * pxPerUnit, top: 0, bottom: 0 }}>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 42,
                      width: isMajor ? 3.5 : isMid ? 2.5 : 1.5,
                      height: isMajor ? 98 : isMid ? 58 : 34,
                      background: isPassed ? (isMajor ? '#ffffff' : accent) : 'rgba(148, 163, 184, 0.3)',
                      borderRadius: 2,
                    }}
                  />
                  {isMajor && unit >= 0 && unit <= 100 && (
                    <div style={{ position: 'absolute', top: 26, left: -24, width: 48, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: isPassed ? '#fff' : '#64748b' }}>
                      {unit}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tilted Dynamic Velocity Pointer */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: 4,
              transform: `translateX(-2px) rotate(${needleTilt}deg)`,
              transformOrigin: 'top center',
              background: accent,
              boxShadow: `0 0 28px ${accent}, 0 0 8px #ffffff`,
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0f131c 0%, transparent 14%, transparent 86%, #0f131c 100%)', pointerEvents: 'none' }} />
        </div>

        {/* Elastic Popping Milestone Pills */}
        <div style={{ position: 'absolute', left: 78, right: 78, bottom: 66, display: 'flex', gap: 18 }}>
          {[
            { label: '01 · 蓄力拉回', at: 10 },
            { label: '02 · 极速冲刺', at: 34 },
            { label: '03 · 过冲回弹', at: 72 },
            { label: '04 · 精准锁停', at: 95 },
          ].map((m, idx) => {
            const active = displayVal >= m.at;
            const pop = active ? 1 + kick * 0.05 : 0.96;
            return (
              <div
                key={m.label}
                style={{
                  flex: 1,
                  padding: '15px 18px',
                  borderRadius: 14,
                  background: active ? hexToRgba(accent, 0.2) : 'rgba(255,255,255,0.03)',
                  border: `2px solid ${active ? accent : 'rgba(255,255,255,0.08)'}`,
                  color: active ? '#fff' : '#64748b',
                  fontSize: 17,
                  fontWeight: 800,
                  transform: `scale(${pop})`,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{m.label}</span>
                <span style={{ fontFamily: FONT_MONO, color: active ? accent : '#475569' }}>0{idx + 1}</span>
              </div>
            );
          })}
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L03 · 甩镜横移多场景连切 (reactvideoeditor/remotion-templates -> whip-pan)
 * ========================================================================== */
export const L03ClaudeTyper: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);

  // Whip pan across 3 full-width worlds at frames 48 and 100
  const wp1 = whipPanState(frame, 48, 1280, 12);
  const wp2 = whipPanState(frame, 100, 1280, 12);
  const totalOffset = wp1.offset + wp2.offset;
  const activeBlur = Math.max(wp1.blurPx, wp2.blurPx);
  const activeStretch = Math.max(wp1.stretch, wp2.stretch);

  const m1 = disneyImpulse(frame, 6, { fromY: 160, fromRot: -8 });
  const m2 = disneyImpulse(frame, 52, { fromX: 220, fromY: 0, fromRot: 8 });
  const m3 = disneyImpulse(frame, 104, { fromY: -180, fromRot: -10 });

  const panels = [
    { bg: '#1d4ed8', fg: '#ffffff', tag: 'SCENE 01 · WHIP PAN', big: 'BREAK', sub: '打破静态 PPT 幻灯片', m: m1, badge: accent },
    { bg: '#a3e635', fg: '#090b10', tag: 'SCENE 02 · MOTION SMEAR', big: 'SPEED', sub: '高速动态模糊甩镜连切', m: m2, badge: '#090b10' },
    { bg: '#090b10', fg: '#ffffff', tag: 'SCENE 03 · IMPACT SLAM', big: title, sub: subtitle, m: m3, badge: accent },
  ];

  return (
    <LandscapeStage background="#090b10" showSafeZone={showSafeZone}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1280 * 3,
          height: 720,
          display: 'flex',
          transform: `translate3d(${totalOffset}px, 0, 0) scaleX(${activeStretch})`,
          filter: activeBlur > 0.5 ? `blur(${activeBlur * 0.55}px)` : 'none',
        }}
      >
        {panels.map((p, idx) => (
          <div
            key={p.tag}
            style={{
              width: 1280,
              height: 720,
              background: p.bg,
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Giant Background Ghost Number */}
            <div
              style={{
                position: 'absolute',
                fontSize: 440,
                fontWeight: 900,
                color: p.fg,
                opacity: 0.07,
                transform: `scale(${1 + kick * 0.06}) rotate(${idx % 2 === 0 ? -6 : 6}deg)`,
              }}
            >
              0{idx + 1}
            </div>

            <div
              style={{
                padding: '8px 20px',
                borderRadius: 999,
                background: p.badge,
                color: p.badge === '#090b10' ? '#a3e635' : '#ffffff',
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                marginBottom: 24,
                transform: `scale(${1 + kick * 0.1})`,
              }}
            >
              {p.tag}
            </div>
            <div
              style={{
                fontSize: idx === 2 ? 96 : 168,
                fontWeight: 900,
                color: p.fg,
                letterSpacing: '-0.04em',
                transform: `translate(${p.m.tx}px, ${p.m.ty}px) scale(${p.m.scaleX}, ${p.m.scaleY}) rotate(${p.m.rotate}deg) skewX(${p.m.skewX}deg)`,
              }}
            >
              {p.big}
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: p.fg, opacity: 0.85, marginTop: 14 }}>
              {p.sub}
            </div>
          </div>
        ))}
      </div>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L04 · 刷卡两秒钟微交互解说 (iart-ai/motion-skills · Tap-to-Pay 2 Seconds)
 * ========================================================================== */
export const L04CandlestickChart: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);

  // Act 1 (0..52): Card arcs in & taps POS terminal with NFC shockwaves
  // Act 2 (52..102): Signal packet races along curved network tube (POS -> VISA -> BANK)
  // Act 3 (102..150): Giant green APPROVED checkmark stamps with squash & confetti!
  const act = frame < 52 ? 1 : frame < 102 ? 2 : 3;
  const cardTap = disneyImpulse(frame, 14, { fromX: -360, fromY: -220, fromRot: -34, launchFrames: 14, squashIntensity: 0.22 });
  const nfcWave = clamp01((frame - 28) / 22);
  const packetT = easeInOutCubic(clamp01((frame - 56) / 40));
  const okStamp = disneyImpulse(frame, 106, { fromY: -180, fromRot: -18, squashIntensity: 0.34 });

  return (
    <LandscapeStage background={act === 3 ? '#052e16' : '#0b1020'} showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.025} shakeX={cardTap.shakeX + okStamp.shakeX} shakeY={cardTap.shakeY + okStamp.shakeY}>
        {/* ACT 1: Physical Contactless Card Tap */}
        {act === 1 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* POS Reader Pad */}
            <div
              style={{
                position: 'absolute',
                right: 210,
                width: 320,
                height: 410,
                borderRadius: 34,
                background: 'linear-gradient(180deg, #1e293b, #0f172a)',
                border: '3px solid rgba(255,255,255,0.16)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.7)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 18,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: '#94a3b8' }}>TAP TO PAY</div>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#ffffff', fontFamily: FONT_MONO }}>¥ 48.00</div>
              {/* NFC Expanding Rings */}
              {nfcWave > 0 && (
                <>
                  {[0, 0.25, 0.5].map((off) => {
                    const p = clamp01((nfcWave - off) * 1.6);
                    return (
                      <div
                        key={off}
                        style={{
                          position: 'absolute',
                          width: 90 + p * 340,
                          height: 90 + p * 340,
                          borderRadius: '50%',
                          border: `4px solid ${hexToRgba(accent, (1 - p) * 0.9)}`,
                          pointerEvents: 'none',
                        }}
                      />
                    );
                  })}
                </>
              )}
            </div>

            {/* Flying Credit Card */}
            <div
              style={{
                position: 'absolute',
                left: 240,
                width: 440,
                height: 270,
                borderRadius: 26,
                background: `linear-gradient(135deg, ${accent}, #6366f1)`,
                boxShadow: '0 34px 70px rgba(0,0,0,0.65), inset 0 2px 0 rgba(255,255,255,0.5)',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `translate(${cardTap.tx + 120}px, ${cardTap.ty}px) scale(${cardTap.scaleX}, ${cardTap.scaleY}) rotate(${cardTap.rotate - 8}deg)`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ width: 52, height: 38, borderRadius: 8, background: '#fde68a' }} />
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: '#fff' }}>NFC )))</div>
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, color: '#fff' }}>{title}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: 'rgba(255,255,255,0.85)' }}>4532 •••• •••• 2026</div>
            </div>
          </div>
        )}

        {/* ACT 2: Speeding Stretched Signal Packet */}
        {act === 2 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: accent, marginBottom: 42, letterSpacing: '0.2em' }}>
              0.42s ENCRYPTED ROUTING PIPELINE
            </div>
            <div style={{ position: 'relative', width: 1020, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {/* Glowing Tube */}
              <div style={{ position: 'absolute', left: 60, right: 60, top: 82, height: 16, borderRadius: 99, background: 'rgba(255,255,255,0.1)' }}>
                <div style={{ width: `${packetT * 100}%`, height: '100%', borderRadius: 99, background: accent }} />
              </div>

              {/* Stretched Speeding Packet */}
              <div
                style={{
                  position: 'absolute',
                  left: 60 + packetT * 860,
                  top: 66,
                  width: 88,
                  height: 48,
                  borderRadius: 99,
                  background: '#ffffff',
                  boxShadow: `0 0 40px ${accent}`,
                  transform: `scaleX(${1 + Math.sin(packetT * Math.PI) * 0.75}) scaleY(${1 - Math.sin(packetT * Math.PI) * 0.25})`,
                }}
              />

              {['POS 终端', '加密清算网', '发卡行风控'].map((node, i) => {
                const hit = packetT >= i * 0.45;
                return (
                  <div
                    key={node}
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      width: 210,
                      height: 110,
                      borderRadius: 22,
                      background: hit ? accent : '#1e293b',
                      color: hit ? '#090b10' : '#94a3b8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 24,
                      fontWeight: 900,
                      transform: `scale(${hit ? 1.08 + kick * 0.05 : 0.94})`,
                      boxShadow: hit ? `0 0 40px ${hexToRgba(accent, 0.55)}` : 'none',
                    }}
                  >
                    {node}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ACT 3: APPROVED Stamp Squash-Bounce Finale */}
        {act === 3 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: 190,
                height: 190,
                borderRadius: '50%',
                background: '#22c55e',
                color: '#052e16',
                fontSize: 108,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 90px rgba(34, 197, 94, 0.7)',
                transform: `translate(${okStamp.tx}px, ${okStamp.ty}px) scale(${okStamp.scaleX}, ${okStamp.scaleY}) rotate(${okStamp.rotate}deg)`,
              }}
            >
              ✓
            </div>
            <div style={{ fontSize: 64, fontWeight: 900, color: '#ffffff', marginTop: 28 }}>支付完成 · 1.8 秒</div>
            <div style={{ fontSize: 22, color: '#86efac', marginTop: 8 }}>{subtitle}</div>
          </div>
        )}
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L05 · 丝滑液态几何变形秀 (iart-ai/motion-skills · Bauhaus Motion Showreel)
 * ========================================================================== */
export const L05LightSpotlight: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, beatIndex } = useBeatClock(128);

  // Continuous fluid geometric choreography across 4 phases (0..38..76..114..150)
  const p1 = easeInOutCubic(clamp01(frame / 34));
  const p2 = easeInOutCubic(clamp01((frame - 36) / 34));
  const p3 = easeInOutCubic(clamp01((frame - 74) / 34));
  const titlePop = disneyImpulse(frame, 102, { fromY: 160, fromRot: -8, squashIntensity: 0.28 });

  // Morphing hero pill/circle -> stretched capsule -> split 3 geometric totems
  const w = lerp(160, 560, p1) * (1 - p2 * 0.65);
  const h = lerp(160, 90, p1) + p2 * 140;
  const radius = lerp(999, 28, p2);
  const rot = p1 * 180 + p2 * 180 + p3 * 90;

  return (
    <LandscapeStage background="#faf7f0" showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.028} swayDeg={1.1} shakeX={titlePop.shakeX} shakeY={titlePop.shakeY}>
        {/* Animated Bauhaus Background Stripes */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${lerp(0, 34, p2)}%`,
            background: '#111827',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: `${lerp(0, 26, p3)}%`,
            background: accent,
          }}
        />

        {/* Morphing Geometric Totems */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {[-1, 0, 1].map((slot) => {
            const spread = p2 * slot * 310;
            const colors = ['#111827', accent, '#2563eb'];
            const scaleBeat = 1 + (beatIndex % 3 === slot + 1 ? kick * 0.22 : kick * 0.06);
            return (
              <div
                key={slot}
                style={{
                  position: 'absolute',
                  width: slot === 0 ? w : lerp(0, 175, p2),
                  height: slot === 0 ? h : lerp(0, 175, p2),
                  borderRadius: slot === -1 ? '50%' : slot === 1 ? 24 : radius,
                  background: colors[slot + 1],
                  transform: `translate(${spread}px, ${Math.sin(frame * 0.1 + slot * 2) * 32 - p3 * 120}px) rotate(${rot * (slot === 0 ? 1 : -1)}deg) scale(${scaleBeat})`,
                  boxShadow: '0 24px 50px rgba(17,24,39,0.22)',
                  opacity: slot === 0 ? 1 : clamp01(p2 * 2),
                }}
              />
            );
          })}
        </div>

        {/* Elastic Title Slam */}
        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            bottom: 76,
            textAlign: 'center',
            transform: `translate(${titlePop.tx}px, ${titlePop.ty}px) scale(${titlePop.scaleX}, ${titlePop.scaleY}) rotate(${titlePop.rotate}deg)`,
            opacity: titlePop.opacity,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              background: '#111827',
              color: '#faf7f0',
              padding: '16px 40px',
              borderRadius: 20,
              fontSize: 66,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              boxShadow: `10px 10px 0 ${accent}`,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#111827', marginTop: 14, background: 'rgba(250,247,240,0.85)', display: 'inline-block', padding: '4px 16px', borderRadius: 99 }}>
            {subtitle}
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};
