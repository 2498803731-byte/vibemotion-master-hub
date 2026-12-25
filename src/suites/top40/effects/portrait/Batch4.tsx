import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, PORTRAIT_SAFE, PortraitStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock } from '../../shared/kinetic';

/* ============================================================================
 * P16 · 极速数字老虎机摇奖 (iart-ai/motion-skills · Slot-Machine Odometer)
 * ========================================================================== */
export const P16NeonVibeControl: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);
  const targetDigits = [9, 9, 8, 0];
  const lockFrames = [38, 60, 82, 104];

  return (
    <PortraitStage background="radial-gradient(circle at 50% 45%, #1f1636 0%, #070910 75%)" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.028} swayDeg={0.7}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 16,
            width: PORTRAIT_SAFE.safeW,
            height: PORTRAIT_SAFE.safeH - 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: accent, fontWeight: 900, letterSpacing: '0.2em' }}>
              JACKPOT ODOMETER REEL
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#fff', marginTop: 10 }}>{title}</div>
            <div style={{ fontSize: 18, color: '#94a3b8', marginTop: 6 }}>{subtitle}</div>
          </div>

          {/* 4 High-Speed Spinning Slot Reels locking left-to-right */}
          <div style={{ display: 'flex', gap: 14, width: '100%' }}>
            {targetDigits.map((digit, idx) => {
              const lockF = lockFrames[idx];
              const locked = frame >= lockF;
              const spinSpeed = locked ? 0 : 1.4;
              const settle = locked ? spring({ frame: frame - lockF, fps, config: { damping: 9, stiffness: 150 } }) : 0;
              const reelY = locked
                ? lerp(-46, 0, settle)
                : -((frame * 62 + idx * 90) % 240);
              const displayNum = locked ? digit : (Math.floor(frame * spinSpeed) + idx * 3) % 10;

              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: 230,
                    borderRadius: 24,
                    background: locked ? `linear-gradient(180deg, ${accent}, #4f46e5)` : '#111626',
                    border: `3.5px solid ${locked ? '#ffffff' : 'rgba(255,255,255,0.16)'}`,
                    boxShadow: locked ? `0 0 42px ${hexToRgba(accent, 0.6)}` : 'inset 0 18px 36px rgba(0,0,0,0.8)',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${locked ? 1 + (1 - settle) * 0.14 : 1}, ${locked ? 1 - (1 - settle) * 0.12 : 1.06})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 124,
                      fontWeight: 900,
                      color: '#ffffff',
                      transform: `translateY(${reelY * 0.45}px) scaleY(${locked ? 1 : 1.38})`,
                      filter: locked ? 'none' : 'blur(2.5px)',
                    }}
                  >
                    {displayNum}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: '16px 32px',
              borderRadius: 99,
              background: frame >= 104 ? '#22c55e' : 'rgba(255,255,255,0.08)',
              color: frame >= 104 ? '#052e16' : '#cbd5e1',
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
              transform: `scale(${frame >= 104 ? 1.08 + kick * 0.1 : 1})`,
            }}
          >
            {frame >= 104 ? '★ ALL LOCKED · +9,980 ★' : 'SPINNING REELS...'}
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P17 · 手机弹窗连环轰炸 (vibe-motion/auto-motion · Viral Notification Storm)
 * ========================================================================== */
export const P17SurrealCollage: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const alerts = [
    { app: 'GITHUB', msg: 'vibe-motion/skills 突破 3,072 Stars! ⭐', time: '刚刚', at: 8, col: '#f59e0b' },
    { app: 'DOUYIN', msg: '你的 9:16 动效视频播放量突破 18.9 万 🔥', time: '1s前', at: 28, col: '#f43f5e' },
    { app: 'REMOTION', msg: '4K 60fps 无水印成片已自动渲染完成 ✓', time: '2s前', at: 48, col: '#38bdf8' },
    { app: 'AGENT', msg: '已为 40 款模板注入迪士尼 12 动画原则', time: '3s前', at: 68, col: '#a3e635' },
    { app: 'STUDIO', msg: `${title} · ${subtitle}`, time: 'LIVE', at: 88, col: accent },
  ];

  const visibleAlerts = alerts.filter((a) => frame >= a.at).reverse();

  return (
    <PortraitStage background="radial-gradient(circle at 50% 30%, #1d2642 0%, #070a12 76%)" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.025} swayDeg={0.7}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 10,
            width: PORTRAIT_SAFE.safeW,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {/* Lockscreen Clock */}
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: accent, fontWeight: 800 }}>12月25日 · 星期五</div>
            <div style={{ fontSize: 92, fontWeight: 900, color: '#ffffff', lineHeight: 1.0, letterSpacing: '-0.04em', transform: `scale(${1 + kick * 0.03})` }}>
              15:35
            </div>
          </div>

          {/* Cascading Spring Notification Cards */}
          {visibleAlerts.map((a, idx) => {
            const m = disneyImpulse(frame, a.at, { fromY: -120, fromRot: idx % 2 === 0 ? -4 : 4, anticipationFrames: 0, launchFrames: 8, squashIntensity: 0.24 });
            const isNewest = idx === 0;
            return (
              <div
                key={a.app}
                style={{
                  borderRadius: 24,
                  background: isNewest ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.08)',
                  border: `2px solid ${isNewest ? a.col : 'rgba(255,255,255,0.14)'}`,
                  backdropFilter: 'blur(16px)',
                  padding: '18px 22px',
                  boxShadow: isNewest ? `0 20px 44px ${hexToRgba(a.col, 0.32)}` : '0 10px 24px rgba(0,0,0,0.35)',
                  transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX}, ${m.scaleY}) rotate(${m.rotate}deg)`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: a.col }}>● {a.app}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#94a3b8' }}>{a.time}</span>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#ffffff', lineHeight: 1.35 }}>{a.msg}</div>
              </div>
            );
          })}
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P18 · 瑞士海报动态百叶窗 (iart-ai/motion-skills · Kinetic Venetian Blinds)
 * ========================================================================== */
export const P18OpticalIris: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);
  const slats = 10;

  return (
    <PortraitStage background="#090b10" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.022} swayDeg={0.6}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            perspective: 1200,
          }}
        >
          {Array.from({ length: slats }).map((_, i) => {
            const wave1 = spring({ frame: Math.max(0, frame - (12 + i * 4)), fps, config: { damping: 12, stiffness: 100 } });
            const wave2 = spring({ frame: Math.max(0, frame - (80 + i * 4)), fps, config: { damping: 12, stiffness: 100 } });
            const rotX = (wave1 - wave2) * 180;
            const slatH = 1280 / slats;

            return (
              <div
                key={i}
                style={{
                  height: slatH,
                  width: 720,
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${rotX}deg)`,
                }}
              >
                {/* Face A: Cream Swiss Poster */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: '#f5f2e9',
                    overflow: 'hidden',
                    backfaceVisibility: 'hidden',
                    borderBottom: '1px solid rgba(15,23,42,0.08)',
                  }}
                >
                  <div style={{ position: 'absolute', left: PORTRAIT_SAFE.left, top: -i * slatH + 420, width: PORTRAIT_SAFE.safeW, textAlign: 'center' }}>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: accent, fontWeight: 900 }}>SWISS LOUVER REVEAL</div>
                    <div style={{ fontSize: 78, fontWeight: 900, color: '#0f172a', lineHeight: 1.02, marginTop: 12 }}>{title}</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: '#475569', marginTop: 14 }}>{subtitle}</div>
                  </div>
                </div>

                {/* Face B: Bold Accent Inverse Poster */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: accent,
                    overflow: 'hidden',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                  }}
                >
                  <div style={{ position: 'absolute', left: PORTRAIT_SAFE.left, top: -i * slatH + 420, width: PORTRAIT_SAFE.safeW, textAlign: 'center' }}>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: '#090b10', fontWeight: 900 }}>126 BPM CASCADE</div>
                    <div style={{ fontSize: 84, fontWeight: 900, color: '#090b10', lineHeight: 1.02, marginTop: 12, transform: `scale(${1 + kick * 0.04})` }}>
                      KINETIC<br />BLINDS.
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P19 · 竖屏 3D 卡片瀑布解锁 (KEPT & SUPERCHARGED · Play.EXE Groove Deck)
 * ========================================================================== */
export const P19PlayExeDeck: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick, beatIndex } = useBeatClock(126);
  const tracks = [
    { name: '01 · SYNTHWAVE INTRO', dur: '00:12', at: 8 },
    { name: '02 · EXTRUDED TYPE', dur: '00:18', at: 28 },
    { name: '03 · FLOATING DECK', dur: '00:24', at: 48 },
    { name: '04 · FINAL RENDER', dur: '00:30', at: 68 },
  ];
  const headerPop = disneyImpulse(frame, 2, { fromY: -80, fromRot: -4, squashIntensity: 0.24 });

  return (
    <PortraitStage background="linear-gradient(180deg, #160f29 0%, #090714 100%)" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.026} swayDeg={0.8} shakeX={headerPop.shakeX} shakeY={headerPop.shakeY}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 10,
            width: PORTRAIT_SAFE.safeW,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            perspective: 950,
          }}
        >
          {/* Extruded 3D Retro Header */}
          <div
            style={{
              padding: '22px 24px',
              borderRadius: 20,
              background: '#1e1638',
              border: `3px solid ${accent}`,
              boxShadow: `9px 9px 0 ${accent}`,
              transform: `translate(${headerPop.tx}px, ${headerPop.ty}px) scale(${headerPop.scaleX}, ${headerPop.scaleY}) rotate(${headerPop.rotate}deg)`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accent, fontWeight: 900 }}>
              ▶ PLAY.EXE · 126 BPM GROOVE DECK
            </div>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#ffffff', marginTop: 8, textShadow: `3px 3px 0 ${accent}` }}>
              {title}
            </div>
            <div style={{ fontSize: 16, color: '#c4b5fd', marginTop: 4 }}>{subtitle}</div>
          </div>

          {/* 3D Flipping Stack Cards with Beat Highlight Sweep */}
          {tracks.map((tr, idx) => {
            const p = spring({ frame: Math.max(0, frame - tr.at), fps, config: { damping: 10, stiffness: 130 } });
            const isBeatActive = beatIndex % 4 === idx;
            return (
              <div
                key={tr.name}
                style={{
                  padding: '20px 22px',
                  borderRadius: 16,
                  background: isBeatActive ? hexToRgba(accent, 0.28) : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${isBeatActive ? accent : 'rgba(255,255,255,0.14)'}`,
                  transform: `rotateX(${lerp(75, 0, p)}deg) translateY(${(1 - p) * 28}px) scale(${isBeatActive ? 1.03 + kick * 0.03 : 1})`,
                  opacity: p,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: '#fff' }}>{tr.name}</div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 8, alignItems: 'flex-end', height: 22 }}>
                    {Array.from({ length: 14 }).map((_, b) => (
                      <span
                        key={b}
                        style={{
                          width: 6,
                          height: 6 + Math.abs(Math.sin(frame * 0.28 + b + idx)) * (isBeatActive ? 18 : 11),
                          borderRadius: 2,
                          background: isBeatActive ? accent : '#64748b',
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: accent, fontWeight: 900 }}>{tr.dur}</div>
              </div>
            );
          })}
        </div>
      </KineticCamera>

      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 2px, transparent 4px)', pointerEvents: 'none' }} />
    </PortraitStage>
  );
};

/* ============================================================================
 * P20 · 螺旋隧道超空间穿梭 (vibe-motion/skills · Hyper-Tunnel Kinetic Dive)
 * ========================================================================== */
export const P20PipelineSpec: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(128);
  const ringCount = 12;

  return (
    <PortraitStage background="#04050a" showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.04} swayDeg={1.4}>
        {/* Infinite 3D Tunnel Frames rushing toward camera */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {Array.from({ length: ringCount }).map((_, i) => {
            const z = ((i + (frame * 0.11)) % ringCount) / ringCount; // 0 = deep far, 1 = right in face
            const scale = Math.pow(z, 2.3) * 2.4;
            const twist = (1 - z) * 58 + Math.sin(frame * 0.05) * 20;
            const alpha = clamp01(z * 2.5) * (1 - clamp01((z - 0.88) * 8));

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: 440,
                  height: 680,
                  borderRadius: 48,
                  border: `${4 + z * 8}px solid ${i % 2 === 0 ? accent : '#38bdf8'}`,
                  boxShadow: `0 0 32px ${hexToRgba(i % 2 === 0 ? accent : '#38bdf8', alpha * 0.65)}`,
                  transform: `scale(${scale}) rotate(${twist}deg)`,
                  opacity: alpha,
                }}
              />
            );
          })}
        </div>

        {/* Center Safe-Zone Hero Badge */}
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
          <div
            style={{
              background: 'rgba(4,5,10,0.78)',
              border: `2.5px solid ${accent}`,
              backdropFilter: 'blur(10px)',
              padding: '28px 34px',
              borderRadius: 28,
              transform: `scale(${1 + kick * 0.1})`,
              boxShadow: `0 0 60px ${hexToRgba(accent, 0.45)}`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900, letterSpacing: '0.2em' }}>
              HYPER-TUNNEL · 128 BPM DIVE
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginTop: 12 }}>{title}</div>
            <div style={{ fontSize: 18, color: '#cbd5e1', marginTop: 10 }}>{subtitle}</div>
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};
