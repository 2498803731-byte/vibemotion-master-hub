import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, LandscapeStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock } from '../../shared/kinetic';

/* ============================================================================
 * L11 · 纸蓝手绘笔记讲解 (KEPT & SUPERCHARGED · Dynamic Pen Cam + Overshoot Checks)
 * ========================================================================== */
export const L11PaperBlueSketch: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const items = [
    { label: '01 · 拆解口播稿核心概念', at: 14 },
    { label: '02 · 注入迪士尼 12 原则节奏', at: 46 },
    { label: '03 · 一键渲染 4K 无水印成片', at: 78 },
  ];
  const progress = interpolate(frame, [14, 112], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const camY = interpolate(frame, [0, 46, 86, 120], [18, 0, -18, 0], { extrapolateRight: 'clamp' });

  return (
    <LandscapeStage background="#f7f4ea" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.018} swayDeg={0.6}>
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${camY}px)` }}>
          <div
            style={{
              position: 'absolute',
              inset: -40,
              backgroundImage:
                'linear-gradient(rgba(37, 99, 235, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.12) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div style={{ position: 'absolute', left: 112, top: -40, bottom: -40, width: 2.5, background: 'rgba(239, 68, 68, 0.42)' }} />

          {/* Spiral notebook rings */}
          <div style={{ position: 'absolute', left: 26, top: 44, bottom: 44, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{ width: 34, height: 16, borderRadius: 12, border: '3px solid #1e3a8a', background: '#e2e8f0' }} />
            ))}
          </div>

          <div style={{ position: 'absolute', left: 156, right: 86, top: 58 }}>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 16px',
                borderRadius: 8,
                border: `3px solid ${accent}`,
                color: accent,
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 900,
                transform: `rotate(${-2 + kick * 2}deg)`,
              }}
            >
              MOTIONCOOL · PAPER BLUE SKETCH
            </div>

            <div style={{ fontSize: 56, fontWeight: 900, color: '#172554', marginTop: 14 }}>{title}</div>
            <div style={{ fontSize: 21, color: '#3b5284', marginTop: 6 }}>{subtitle}</div>

            {/* Checklist with Disney Anticipation & Pop */}
            <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: 22 }}>
              {items.map((item, idx) => {
                const m = disneyImpulse(frame, item.at, { fromX: -90, fromY: 16, fromRot: -4, squashIntensity: 0.24 });
                const strike = easeOutCubic(clamp01((frame - (item.at + 10)) / 16));
                return (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      opacity: m.opacity,
                      transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX}, ${m.scaleY}) rotate(${m.rotate}deg)`,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        border: `3.5px solid ${accent}`,
                        background: strike > 0.3 ? accent : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                        fontWeight: 900,
                        color: strike > 0.3 ? '#ffffff' : accent,
                        transform: `scale(${strike > 0.3 ? 1 + kick * 0.12 : 1})`,
                      }}
                    >
                      {strike > 0.3 ? '✓' : idx + 1}
                    </div>
                    <div style={{ position: 'relative', fontSize: 31, fontWeight: 800, color: '#1e3a8a' }}>
                      {item.label}
                      <svg width={540} height={18} style={{ position: 'absolute', left: -4, bottom: -8, overflow: 'visible' }}>
                        <path
                          d="M 0 8 Q 140 1, 270 10 T 520 6"
                          fill="none"
                          stroke={accent}
                          strokeWidth={4.5}
                          strokeLinecap="round"
                          strokeDasharray={540}
                          strokeDashoffset={540 * (1 - strike)}
                        />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hand-sketched Progress Bar */}
            <div style={{ marginTop: 48 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: '#1e3a8a', marginBottom: 10 }}>
                <span>COMPLETION</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div style={{ height: 34, borderRadius: 12, border: '4px solid #172554', background: '#ffffff', padding: 4, boxShadow: '7px 7px 0 rgba(30, 58, 138, 0.2)' }}>
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    borderRadius: 6,
                    background: `repeating-linear-gradient(-45deg, ${accent}, ${accent} 10px, #60a5fa 10px, #60a5fa 20px)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L12 · 现代 OS 波普拼贴 (KEPT & SUPERCHARGED · Elastic Slams + Keycap Recoil)
 * ========================================================================== */
export const L12OsPopCollage: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, groove } = useBeatClock(126);
  const w1 = disneyImpulse(frame, 6, { fromY: 180, fromRot: -7, squashIntensity: 0.26 });
  const w2 = disneyImpulse(frame, 28, { fromX: 240, fromY: -60, fromRot: 12, squashIntensity: 0.28 });

  const keyPress1 = frame > 46 && frame < 60;
  const keyPress2 = frame > 66 && frame < 80;
  const keyPress3 = frame > 86 && frame < 104;

  return (
    <LandscapeStage background="#ffe95a" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.024} swayDeg={0.7} shakeX={w1.shakeX + w2.shakeX} shakeY={w1.shakeY + w2.shakeY}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.18) 2px, transparent 2px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Retro OS Menu Bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 46, background: '#ffffff', borderBottom: '3.5px solid #0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', fontFamily: FONT_MONO, fontWeight: 900, fontSize: 15, color: '#0f172a' }}>
          <div> VIBE-OS 2.6 · DISNEY PHYSICS · BEAT 126</div>
          <div style={{ background: accent, color: '#fff', padding: '2px 10px', borderRadius: 6 }}>LIVE</div>
        </div>

        {/* Main Pop Window 1 */}
        <div
          style={{
            position: 'absolute',
            left: 78,
            top: 94,
            width: 670,
            background: '#ffffff',
            border: '4.5px solid #0f172a',
            borderRadius: 20,
            boxShadow: '14px 14px 0 #0f172a',
            transform: `translate(${w1.tx}px, ${w1.ty}px) scale(${w1.scaleX}, ${w1.scaleY}) rotate(${w1.rotate}deg) skewX(${w1.skewX}deg)`,
            opacity: w1.opacity,
            overflow: 'hidden',
          }}
        >
          <div style={{ height: 48, background: accent, borderBottom: '4px solid #0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', color: '#ffffff', fontFamily: FONT_MONO, fontWeight: 900 }}>
            <span>■ WORKSPACE / COLLAGE.MOTION</span>
            <span>✕</span>
          </div>
          <div style={{ padding: 34 }}>
            <div style={{ fontSize: 54, fontWeight: 900, color: '#0f172a', lineHeight: 1.06 }}>{title}</div>
            <div style={{ fontSize: 20, color: '#334155', marginTop: 12, fontWeight: 700 }}>{subtitle}</div>
            <div style={{ display: 'flex', gap: 18, marginTop: 34 }}>
              {[
                { k: '⌘ CMD', pressed: keyPress1, bg: '#38bdf8' },
                { k: 'K', pressed: keyPress2, bg: '#fb7185' },
                { k: 'RENDER ↵', pressed: keyPress3, bg: '#a3e635' },
              ].map((key) => (
                <div
                  key={key.k}
                  style={{
                    padding: '16px 26px',
                    borderRadius: 14,
                    background: key.bg,
                    border: '4px solid #0f172a',
                    boxShadow: key.pressed ? '2px 2px 0 #0f172a' : '8px 8px 0 #0f172a',
                    transform: `translate(${key.pressed ? 6 : 0}px, ${key.pressed ? 6 : 0}px) scale(${key.pressed ? 1.07 : 1}, ${key.pressed ? 0.9 : 1})`,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  {key.k}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Pop Dialog Window 2 */}
        <div
          style={{
            position: 'absolute',
            right: 74,
            top: 224,
            width: 416,
            background: '#f8fafc',
            border: '4.5px solid #0f172a',
            borderRadius: 20,
            boxShadow: '14px 14px 0 #0f172a',
            transform: `translate(${w2.tx}px, ${w2.ty + groove * 10}px) scale(${w2.scaleX}, ${w2.scaleY}) rotate(${2.5 + w2.rotate}deg)`,
            opacity: w2.opacity,
            overflow: 'hidden',
          }}
        >
          <div style={{ height: 42, background: '#0f172a', color: '#ffe95a', display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900 }}>
            ⚡ BEAT-LOCKED ASSETS
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {['scenes_16x9.tsx', 'disney_bounce.mp4', 'stickers_pack.svg'].map((f, idx) => (
              <div
                key={f}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '11px 14px',
                  borderRadius: 10,
                  border: '3px solid #0f172a',
                  background: idx === 1 ? '#fde047' : '#ffffff',
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#0f172a',
                  transform: `scale(${idx === 1 ? 1 + kick * 0.04 : 1})`,
                }}
              >
                <span>📄 {f}</span>
                <span>OK</span>
              </div>
            ))}
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L13 · 16-bit 像素 RPG 闯关 (KEPT & SUPERCHARGED · True Disney Jump Squash!)
 * ========================================================================== */
export const L13PixelRpgQuest: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  // 36-frame Disney jump cycle: crouch anticipation -> air stretch -> land squash!
  const cyc = frame % 36;
  let jumpY = 0;
  let heroSx = 1;
  let heroSy = 1;
  if (cyc < 8) {
    const p = cyc / 8;
    heroSx = lerp(1, 1.32, p);
    heroSy = lerp(1, 0.72, p);
  } else if (cyc < 26) {
    const p = (cyc - 8) / 18;
    jumpY = Math.sin(p * Math.PI) * 110;
    const vel = Math.abs(Math.cos(p * Math.PI));
    heroSx = lerp(1.04, 0.76, vel);
    heroSy = lerp(0.96, 1.34, vel);
  } else {
    const p = (cyc - 26) / 10;
    heroSx = lerp(1.36, 1, easeOutCubic(p));
    heroSy = lerp(0.68, 1, easeOutCubic(p));
  }

  const xpPct = interpolate(frame, [10, 108], [22, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const levelUp = frame >= 92;
  const lvlShake = frame >= 92 && frame < 104 ? Math.sin((frame - 92) * 4.2) * 10 : 0;

  const quests = [
    { name: 'ANTICIPATION', xp: '+120 XP', at: 18 },
    { name: 'SQUASH LAND', xp: '+180 XP', at: 42 },
    { name: 'OVERLAP ARC', xp: '+240 XP', at: 66 },
    { name: 'BOSS RENDER', xp: '+460 XP', at: 92 },
  ];

  return (
    <LandscapeStage background="#121028" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.022} shakeX={lvlShake} shakeY={lvlShake * 0.6}>
        {Array.from({ length: 28 }).map((_, i) => (
          <div key={i} style={{ position: 'absolute', left: (i * 173) % 1240, top: (i * 97) % 340, width: i % 3 === 0 ? 8 : 5, height: i % 3 === 0 ? 8 : 5, background: i % 4 === 0 ? '#fde047' : '#e2e8f0', opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.1 + i)) }} />
        ))}

        {/* Golden Level-Up Pillar */}
        <div style={{ position: 'absolute', left: 195, top: 0, bottom: 130, width: 190, background: `linear-gradient(180deg, ${hexToRgba(accent, 0.08)}, ${hexToRgba(accent, levelUp ? 0.65 : 0.25)})`, borderLeft: `5px solid ${hexToRgba(accent, 0.55)}`, borderRight: `5px solid ${hexToRgba(accent, 0.55)}` }} />

        {/* Pixel Hero with True Squash & Stretch */}
        <div
          style={{
            position: 'absolute',
            left: 248,
            bottom: 132 + jumpY,
            width: 84,
            height: 98,
            transformOrigin: 'center bottom',
            transform: `scale(${heroSx}, ${heroSy})`,
          }}
        >
          <div style={{ width: 64, height: 50, margin: '0 auto', background: '#fde68a', border: '6px solid #09090b', position: 'relative' }}>
            <div style={{ position: 'absolute', top: -12, left: -6, right: -6, height: 18, background: accent, border: '6px solid #09090b' }} />
            <div style={{ position: 'absolute', top: 18, left: 12, width: 10, height: 12, background: '#09090b' }} />
            <div style={{ position: 'absolute', top: 18, right: 12, width: 10, height: 12, background: '#09090b' }} />
          </div>
          <div style={{ width: 54, height: 42, margin: '0 auto', background: '#38bdf8', border: '6px solid #09090b', borderTop: 'none' }} />
        </div>

        <div style={{ position: 'absolute', left: 208, bottom: 295 + ((frame * 2) % 70), fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: '#fde047', textShadow: '3px 3px 0 #09090b' }}>
          {levelUp ? '★ LEVEL UP! ★' : '+250 XP'}
        </div>

        {/* Pixel Brick Ground */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 132, background: '#312e81', borderTop: '8px solid #6366f1', backgroundImage: 'linear-gradient(90deg, rgba(15,23,42,0.45) 4px, transparent 4px), linear-gradient(rgba(15,23,42,0.45) 4px, transparent 4px)', backgroundSize: '48px 32px' }} />

        {/* Right RPG HUD */}
        <div style={{ position: 'absolute', right: 64, top: 60, width: 724, background: '#1e1b4b', border: '6px solid #e2e8f0', boxShadow: '12px 12px 0 #09090b', padding: 32, fontFamily: FONT_MONO }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 16, color: accent, fontWeight: 900 }}>16-BIT RPG · DISNEY JUMP</span>
            <span style={{ fontSize: 20, color: '#fde047', fontWeight: 900, transform: `scale(${levelUp ? 1 + kick * 0.14 : 1})` }}>
              {levelUp ? 'LV.10 MASTER' : 'LV.09 CREATOR'}
            </span>
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, color: '#ffffff', fontFamily: FONT_SANS, marginTop: 10 }}>{title}</div>
          <div style={{ fontSize: 17, color: '#a5b4fc', fontFamily: FONT_SANS, marginTop: 4 }}>{subtitle}</div>
          <div style={{ marginTop: 22, height: 24, background: '#09090b', border: '4px solid #94a3b8', padding: 2 }}>
            <div style={{ width: `${xpPct}%`, height: '100%', background: levelUp ? '#fde047' : accent }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 24 }}>
            {quests.map((q) => {
              const m = disneyImpulse(frame, q.at, { fromY: 40, fromRot: -6, anticipationFrames: 4, launchFrames: 8, squashIntensity: 0.22 });
              const unlocked = frame >= q.at;
              return (
                <div
                  key={q.name}
                  style={{
                    padding: '15px 16px',
                    background: unlocked ? '#312e81' : '#0f172a',
                    border: `4px solid ${unlocked ? '#fde047' : '#334155'}`,
                    transform: unlocked ? `scale(${m.scaleX}, ${m.scaleY}) rotate(${m.rotate}deg)` : 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ color: unlocked ? '#fff' : '#64748b', fontSize: 15, fontWeight: 900 }}>{unlocked ? '☑' : '☐'} {q.name}</span>
                  <span style={{ color: unlocked ? '#fde047' : '#475569', fontSize: 13, fontWeight: 900 }}>{q.xp}</span>
                </div>
              );
            })}
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L14 · 黑白网点漫画分镜 (KEPT & SUPERCHARGED · Whip Zoom + Impact Flash!)
 * ========================================================================== */
export const L14MangaHalftone: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(128);
  const p1 = disneyImpulse(frame, 4, { fromX: -220, fromY: 40, fromRot: -10, squashIntensity: 0.25 });
  const p2 = disneyImpulse(frame, 26, { fromX: 220, fromY: -80, fromRot: 12, squashIntensity: 0.28 });
  const impact = disneyImpulse(frame, 52, { fromY: -120, fromRot: -22, squashIntensity: 0.36 });
  const impactFlash = frame >= 58 && frame <= 61;

  return (
    <LandscapeStage background={impactFlash ? accent : '#f8fafc'} showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.03} swayDeg={1.0} shakeX={impact.shakeX * 1.5} shakeY={impact.shakeY * 1.5}>
        <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(640, 360) rotate(${frame * 0.9})`}>
            {Array.from({ length: 48 }).map((_, i) => (
              <polygon key={i} points="180,-3 920,-20 920,20 180,3" fill={i % 2 === 0 ? '#0f172a' : 'rgba(15,23,42,0.22)'} transform={`rotate(${(i / 48) * 360})`} />
            ))}
          </g>
        </svg>

        {/* Left Manga Panel */}
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 56,
            width: 720,
            height: 608,
            background: '#ffffff',
            border: '8px solid #0f172a',
            boxShadow: '14px 14px 0 #0f172a',
            transform: `translate(${p1.tx}px, ${p1.ty}px) skewX(-3deg) scale(${p1.scaleX}, ${p1.scaleY}) rotate(${p1.rotate}deg)`,
            opacity: p1.opacity,
            overflow: 'hidden',
            padding: 42,
          }}
        >
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#0f172a 2px, transparent 2px)', backgroundSize: '12px 12px', opacity: 0.14 }} />
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'inline-block', background: '#0f172a', color: '#ffffff', padding: '6px 16px', fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900 }}>
              CHAPTER 07 · IMPACT STORYBOARD
            </div>
            <div style={{ fontSize: 66, fontWeight: 900, color: '#0f172a', lineHeight: 1.05, marginTop: 24 }}>{title}</div>
            <div style={{ fontSize: 23, fontWeight: 800, color: '#334155', marginTop: 16 }}>{subtitle}</div>
            <div
              style={{
                marginTop: 42,
                display: 'inline-block',
                background: '#ffffff',
                border: '5px solid #0f172a',
                borderRadius: '44px 44px 44px 6px',
                padding: '22px 32px',
                fontSize: 24,
                fontWeight: 900,
                color: '#0f172a',
                boxShadow: `9px 9px 0 ${accent}`,
                transform: `scale(${1 + kick * 0.06})`,
              }}
            >
              “每一拍都带冲击与弹性回弹！”
            </div>
          </div>
        </div>

        {/* Right Impact Panel */}
        <div
          style={{
            position: 'absolute',
            right: 56,
            top: 56,
            width: 400,
            height: 608,
            background: '#0f172a',
            border: '8px solid #0f172a',
            boxShadow: `14px 14px 0 ${accent}`,
            transform: `translate(${p2.tx}px, ${p2.ty}px) skewX(-3deg) scale(${p2.scaleX}, ${p2.scaleY}) rotate(${p2.rotate}deg)`,
            opacity: p2.opacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 136,
              fontWeight: 900,
              color: accent,
              transform: `scale(${impact.scaleX * (1 + kick * 0.14)}, ${impact.scaleY * (1 + kick * 0.14)}) rotate(${-10 + impact.rotate}deg)`,
              textShadow: '7px 7px 0 #ffffff',
            }}
          >
            闪!!
          </div>
          <div style={{ background: '#ffffff', color: '#0f172a', padding: '10px 24px', fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900 }}>
            BEAT IMPACT!
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L15 · 瑞士网格动力学海报 (iart-ai/motion-skills · Swiss Kinetic Poster)
 * ========================================================================== */
export const L15NeoInkEditorial: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);
  const curtainOpen = easeInOutCubic(clamp01((frame - 6) / 28));
  const row1X = -((frame * 5.2) % 900);
  const row2X = ((frame * 4.4) % 900) - 900;
  const hero = disneyImpulse(frame, 30, { fromY: 160, fromRot: -4, squashIntensity: 0.24 });

  return (
    <LandscapeStage background="#f5f2e9" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.022} swayDeg={0.6} shakeX={hero.shakeX} shakeY={hero.shakeY}>
        {/* Swiss Red Kinetic Top/Bottom Conveyor Marquees */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 112, background: '#111111', color: '#f5f2e9', display: 'flex', alignItems: 'center', overflow: 'hidden', borderBottom: '6px solid #111' }}>
          <div style={{ fontSize: 64, fontWeight: 900, whiteSpace: 'nowrap', transform: `translateX(${row1X}px)`, letterSpacing: '-0.02em' }}>
            SWISS MOTION · KINETIC GRID · 126 BPM · SWISS MOTION · KINETIC GRID · 126 BPM ·
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 102, background: accent, color: '#111111', display: 'flex', alignItems: 'center', overflow: 'hidden', borderTop: '6px solid #111' }}>
          <div style={{ fontSize: 56, fontWeight: 900, whiteSpace: 'nowrap', transform: `translateX(${row2X}px)`, letterSpacing: '-0.02em' }}>
            ANTICIPATION · FOLLOW-THROUGH · TIMING · ANTICIPATION · FOLLOW-THROUGH · TIMING ·
          </div>
        </div>

        {/* Center Swiss Grid Curtain Reveal */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 112, bottom: 102, display: 'grid', gridTemplateColumns: '320px 1fr' }}>
          {/* Left Accent Block */}
          <div style={{ background: '#111111', color: '#f5f2e9', padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transform: `translateX(${(1 - curtainOpen) * -320}px)` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: accent, fontWeight: 900 }}>NO. 15 / SWISS</div>
            <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.85, transform: `scale(${1 + kick * 0.09})` }}>26</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#9ca3af' }}>HELVETICA KINETICS</div>
          </div>

          {/* Right Giant Editorial Slam */}
          <div style={{ padding: '44px 58px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
            <div
              style={{
                fontSize: 82,
                fontWeight: 900,
                color: '#111111',
                lineHeight: 1.02,
                letterSpacing: '-0.04em',
                transform: `translate(${hero.tx}px, ${hero.ty}px) scale(${hero.scaleX}, ${hero.scaleY}) rotate(${hero.rotate}deg)`,
              }}
            >
              {title}
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#44403c', marginTop: 18 }}>{subtitle}</div>
            {/* Bouncing Geometric Red Dot */}
            <div style={{ position: 'absolute', right: 64, top: 48, width: 64, height: 64, borderRadius: '50%', background: accent, transform: `scale(${1 + kick * 0.35})` }} />
          </div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};
