import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, PORTRAIT_SAFE, PortraitStage } from '../../shared/Stage';
import { clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock, whipPanState } from '../../shared/kinetic';

/* ============================================================================
 * P01 · 3D 无限立体照片墙 (KEPT & SUPERCHARGED · Beat Surge + 3D Orbital Sway)
 * ========================================================================== */
export const P01Ticker3D: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, groove } = useBeatClock(126);
  const cols = [
    { speed: 3.1, dir: -1, items: ['REMOTION', 'THREE.JS', 'SHADERS', 'SPRING', 'FFMPEG', 'CANVAS'] },
    { speed: 2.5, dir: 1, items: ['VIBE CODE', 'KEYFRAME', 'TYPOGRAPHY', '3D ORBIT', 'BOIDS', 'NOISE'] },
    { speed: 3.4, dir: -1, items: ['AUDIO SYNC', 'HALFTONE', 'GLASS UI', 'BLENDER', 'EXPORT 4K', 'AGENT'] },
  ];
  const palettes = [accent, '#38bdf8', '#a78bfa', '#34d399', '#fb923c', '#f472b6'];
  const badgePop = disneyImpulse(frame, 8, { fromY: -90, fromRot: -4, squashIntensity: 0.22 });

  return (
    <PortraitStage background="#070912" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.025} swayDeg={0.8}>
        <div style={{ position: 'absolute', inset: -130, perspective: 950, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              display: 'flex',
              gap: 20,
              transform: `rotateX(${22 + groove * 4}deg) rotateY(${-16 + Math.sin(frame * 0.04) * 6}deg) rotateZ(${8 + groove * 2}deg) scale(${1.05 + kick * 0.03})`,
              transformStyle: 'preserve-3d',
            }}
          >
            {cols.map((col, cIdx) => {
              const cardH = 210;
              const totalH = col.items.length * cardH;
              const surge = Math.sin(frame * 0.12 + cIdx) * 18;
              const offset = (((frame * col.speed * col.dir + surge) % totalH) + totalH) % totalH;
              const doubled = [...col.items, ...col.items];
              return (
                <div key={cIdx} style={{ width: 232, overflow: 'visible', transform: `translateY(${-offset}px)` }}>
                  {doubled.map((item, i) => {
                    const colBg = palettes[(i + cIdx * 2) % palettes.length];
                    return (
                      <div
                        key={`${cIdx}-${i}`}
                        style={{
                          height: 190,
                          marginBottom: 20,
                          borderRadius: 20,
                          background: `linear-gradient(145deg, ${hexToRgba(colBg, 0.38)}, rgba(15,23,42,0.92))`,
                          border: `2px solid ${hexToRgba(colBg, 0.72)}`,
                          padding: 20,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          boxShadow: `0 18px 36px rgba(0,0,0,0.55)`,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 12, color: colBg }}>
                          <span>0{(i % 6) + 1}</span>
                          <span>3D TICKER</span>
                        </div>
                        <div style={{ fontSize: 24, fontWeight: 900, color: '#ffffff' }}>{item}</div>
                        <div style={{ height: 6, borderRadius: 99, background: colBg, width: `${48 + (i % 3) * 18}%` }} />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,9,18,0.92) 0%, rgba(7,9,18,0.08) 25%, rgba(7,9,18,0.08) 72%, rgba(7,9,18,0.96) 100%)', pointerEvents: 'none' }} />

        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 26,
            width: PORTRAIT_SAFE.safeW,
            background: 'rgba(9, 12, 22, 0.84)',
            border: `2px solid ${hexToRgba(accent, 0.75)}`,
            backdropFilter: 'blur(12px)',
            borderRadius: 22,
            padding: '22px 26px',
            transform: `translate(${badgePop.tx}px, ${badgePop.ty}px) scale(${badgePop.scaleX}, ${badgePop.scaleY}) rotate(${badgePop.rotate}deg)`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accent, letterSpacing: '0.16em' }}>
            REMOTION 3D TICKER · 126 BPM GROOVE
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>{title}</div>
          <div style={{ fontSize: 17, color: '#cbd5e1', marginTop: 6 }}>{subtitle}</div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P02 · 屏摄鱼眼聚焦标注 (KEPT & SUPERCHARGED · Anticipation Pullback + Snap Push)
 * ========================================================================== */
export const P02FisheyeMotion: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, fps, kick } = useBeatClock(126);
  // Anticipation zoom-out (frames 4..16), then snappy spring push-in (16..58)
  const anticOut = frame >= 4 && frame < 18 ? -0.08 * Math.sin(((frame - 4) / 14) * Math.PI) : 0;
  const pushSpring = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 12, stiffness: 95 } });
  const highlightSweep = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 14, stiffness: 120 } });

  const scale = lerp(1.0, 1.35, pushSpring) + anticOut + kick * 0.015;
  const shiftY = lerp(14, -64, pushSpring);
  const rotZ = lerp(-3.5, 0.8, pushSpring) + Math.sin(frame * 0.08) * 0.6;

  return (
    <PortraitStage background="#050608" showSafeZone={showSafeZone}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: 740 }}>
        <div
          style={{
            width: 560,
            padding: '44px 36px',
            borderRadius: 34,
            background: '#f8fafc',
            color: '#0f172a',
            transform: `scale(${scale}) translateY(${shiftY}px) rotateZ(${rotZ}deg) rotateX(6deg) rotateY(-4deg)`,
            boxShadow: '0 40px 100px rgba(0,0,0,0.85)',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#64748b', letterSpacing: '0.12em' }}>
            GITHUB TRENDING · VIBEMOTION FOCUS
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.15, marginTop: 14, color: '#0f172a' }}>{title}</div>
          <div style={{ fontSize: 18, lineHeight: 1.75, color: '#334155', marginTop: 18 }}>
            好的动效不是静态 PPT，而是通过蓄力回拉、爆发推镜与弹性落停抓住观众注意力：
          </div>
          <div style={{ position: 'relative', marginTop: 18, padding: '12px 14px', fontSize: 22, fontWeight: 900, lineHeight: 1.6, color: '#0f172a' }}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 4,
                bottom: 4,
                width: `${Math.min(104, highlightSweep * 100)}%`,
                background: accent,
                borderRadius: 8,
                zIndex: 0,
              }}
            />
            <span style={{ position: 'relative', zIndex: 1 }}>
              “{subtitle} — 蓄力推镜 + 高亮划词，瞬间锁死黄金 3 秒。”
            </span>
          </div>
          <div style={{ fontSize: 16, lineHeight: 1.7, color: '#64748b', marginTop: 18 }}>
            配合 RGB 摩尔纹与镜头暗角，还原真实屏摄质感与呼吸律动。
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(255,0,80,0.03) 0px, rgba(0,255,140,0.03) 2px, rgba(0,140,255,0.03) 4px)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 46%, transparent 46%, rgba(0,0,0,0.58) 82%, rgba(0,0,0,0.94) 100%)', pointerEvents: 'none' }} />
    </PortraitStage>
  );
};

/* ============================================================================
 * P03 · 节拍踩点金句动效 (iart-ai/motion-skills · 128 BPM Kinetic Quote)
 * ========================================================================== */
export const P03WeChat2D: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(128);
  // 5 beat-locked kinetic shots with bold color flips & rotational camera kicks!
  const beats = [
    { start: 0, big: 'PREDICT', small: '与其预测未来', bg: '#090b10', fg: '#ffffff', rot: 0 },
    { start: 28, big: 'THE', small: '不如亲手', bg: accent, fg: '#090b10', rot: -6 },
    { start: 54, big: 'FUTURE?', small: '打破静态规则', bg: '#f8fafc', fg: '#090b10', rot: 6 },
    { start: 84, big: 'INVENT IT.', small: '用代码创造它', bg: '#111827', fg: accent, rot: -4 },
    { start: 114, big: title, small: subtitle, bg: '#07090f', fg: '#ffffff', rot: 0 },
  ];
  const idx = beats.reduce((acc, b, i) => (frame >= b.start ? i : acc), 0);
  const cur = beats[idx];
  const local = frame - cur.start;
  const m = disneyImpulse(local, 1, { fromY: idx % 2 === 0 ? 220 : -220, fromRot: idx % 2 === 0 ? -16 : 16, anticipationFrames: 0, launchFrames: 8, squashIntensity: 0.34 });

  return (
    <PortraitStage background={cur.bg} showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.045} swayDeg={1.6} shakeX={m.shakeX * 1.4} shakeY={m.shakeY * 1.4}>
        {/* Giant Background Beat Counter */}
        <div style={{ position: 'absolute', right: 40, top: 180, fontFamily: FONT_MONO, fontSize: 180, fontWeight: 900, color: cur.fg, opacity: 0.08 }}>
          0{idx + 1}
        </div>

        {/* Center Safe-Zone Slam Typography */}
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
              padding: '8px 20px',
              borderRadius: 999,
              border: `2.5px solid ${cur.fg}`,
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
              color: cur.fg,
              marginBottom: 24,
              transform: `scale(${1 + kick * 0.14})`,
            }}
          >
            128 BPM · BEAT QUOTE
          </div>
          <div
            style={{
              fontSize: idx === 4 ? 72 : 104,
              fontWeight: 900,
              color: cur.fg,
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
              transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX * (1 + kick * 0.06)}, ${m.scaleY * (1 + kick * 0.12)}) rotate(${cur.rot + m.rotate}deg) skewX(${m.skewX}deg)`,
            }}
          >
            {cur.big}
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: cur.fg, opacity: 0.85, marginTop: 22 }}>
            {cur.small}
          </div>
        </div>
      </KineticCamera>
    </PortraitStage>
  );
};

/* ============================================================================
 * P04 · 世界人口指数级暴冲 (iart-ai/motion-skills · World Population Rush)
 * ========================================================================== */
export const P04VinylPlayer: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(130);
  // Accelerating timeline milestones (slow -> faster -> explosive rush!)
  const milestones = [
    { yr: 1804, b: 1, at: 0 },
    { yr: 1927, b: 2, at: 28 },
    { yr: 1960, b: 3, at: 52 },
    { yr: 1974, b: 4, at: 72 },
    { yr: 1987, b: 5, at: 88 },
    { yr: 1999, b: 6, at: 102 },
    { yr: 2011, b: 7, at: 114 },
    { yr: 2022, b: 8, at: 124 },
  ];
  const curIdx = milestones.reduce((acc, m, i) => (frame >= m.at ? i : acc), 0);
  const cur = milestones[curIdx];
  const local = frame - cur.at;
  const slam = disneyImpulse(local, 0, { fromY: 120, fromRot: -6, anticipationFrames: 0, launchFrames: 6, squashIntensity: 0.28 + curIdx * 0.02 });
  const heat = curIdx / 7;

  return (
    <PortraitStage
      background={`radial-gradient(circle at 50% 60%, ${hexToRgba(accent, 0.18 + heat * 0.45)} 0%, #07090f 74%)`}
      showSafeZone={showSafeZone}
    >
      <KineticCamera bpm={130} punchAmount={0.02 + heat * 0.04} shakeX={slam.shakeX * (1 + heat)} shakeY={slam.shakeY * (1 + heat)}>
        <div
          style={{
            position: 'absolute',
            left: PORTRAIT_SAFE.left,
            top: PORTRAIT_SAFE.top + 10,
            width: PORTRAIT_SAFE.safeW,
            height: PORTRAIT_SAFE.safeH - 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: accent, fontWeight: 900, letterSpacing: '0.18em' }}>
              ACCELERATING TEMPO · {cur.yr}
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: '#fff', marginTop: 6 }}>{title}</div>
          </div>

          {/* Giant Slamming Billion Counter */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 800, color: '#94a3b8' }}>YEAR {cur.yr}</div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 168,
                fontWeight: 900,
                lineHeight: 0.92,
                color: '#ffffff',
                textShadow: `0 0 ${30 + heat * 60}px ${accent}`,
                transform: `translate(${slam.tx}px, ${slam.ty}px) scale(${slam.scaleX}, ${slam.scaleY}) rotate(${slam.rotate}deg)`,
              }}
            >
              {cur.b}B
            </div>
            <div style={{ fontSize: 20, color: accent, fontWeight: 800, marginTop: 8 }}>{subtitle}</div>
          </div>

          {/* Escalating 8-Column Exponential Surge Chart */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 260 }}>
            {milestones.map((ms, i) => {
              const active = i <= curIdx;
              const isHead = i === curIdx;
              const barH = 30 + Math.pow((i + 1) / 8, 1.5) * 220;
              return (
                <div key={ms.yr} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div
                    style={{
                      width: '100%',
                      height: active ? barH : 12,
                      borderRadius: 10,
                      background: isHead ? '#ffffff' : active ? accent : 'rgba(255,255,255,0.08)',
                      boxShadow: isHead ? `0 0 32px ${accent}` : 'none',
                      transform: `scaleY(${isHead ? 1 + kick * 0.14 : 1})`,
                      transformOrigin: 'bottom center',
                    }}
                  />
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: active ? '#cbd5e1' : '#475569' }}>{ms.b}B</span>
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
 * P05 · 竖屏极速甩镜转场 (reactvideoeditor/remotion-templates · Vertical Whip-Pan)
 * ========================================================================== */
export const P05PrintedCurtain: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(128);
  const wp1 = whipPanState(frame, 48, 1280, 12);
  const wp2 = whipPanState(frame, 100, 1280, 12);
  const totalY = wp1.offset + wp2.offset;
  const blur = Math.max(wp1.blurPx, wp2.blurPx);
  const stretchY = Math.max(wp1.stretch, wp2.stretch);

  const scenes = [
    { bg: '#2563eb', fg: '#ffffff', tag: '01 · HOOK', big: 'STOP', desc: '黄金 1 秒暴力甩镜开场', start: 4 },
    { bg: '#facc15', fg: '#090b10', tag: '02 · TWIST', big: 'SCROLLING', desc: '动态模糊加速拉伸转场', start: 52 },
    { bg: '#090b10', fg: '#ffffff', tag: '03 · PAYOFF', big: title, desc: subtitle, start: 104 },
  ];

  return (
    <PortraitStage background="#090b10" showSafeZone={showSafeZone}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 720,
          height: 1280 * 3,
          transform: `translate3d(0, ${totalY}px, 0) scaleY(${stretchY})`,
          filter: blur > 0.5 ? `blur(${blur * 0.5}px)` : 'none',
        }}
      >
        {scenes.map((sc, i) => {
          const m = disneyImpulse(frame, sc.start, { fromY: 180, fromRot: i % 2 === 0 ? -8 : 8, squashIntensity: 0.3 });
          return (
            <div
              key={sc.tag}
              style={{
                width: 720,
                height: 1280,
                background: sc.bg,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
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
                    padding: '9px 22px',
                    borderRadius: 99,
                    background: i === 2 ? accent : sc.fg,
                    color: i === 2 ? '#090b10' : sc.bg,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    marginBottom: 24,
                    transform: `scale(${1 + kick * 0.12})`,
                  }}
                >
                  {sc.tag}
                </div>
                <div
                  style={{
                    fontSize: i === 2 ? 70 : 104,
                    fontWeight: 900,
                    color: sc.fg,
                    lineHeight: 1.0,
                    letterSpacing: '-0.04em',
                    transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX}, ${m.scaleY}) rotate(${m.rotate}deg)`,
                  }}
                >
                  {sc.big}
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: sc.fg, opacity: 0.85, marginTop: 18 }}>
                  {sc.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PortraitStage>
  );
};
