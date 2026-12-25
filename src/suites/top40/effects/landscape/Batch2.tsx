import React, { useCallback } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EffectProps } from '../../shared/types';
import { FONT_MONO, FONT_SANS, LandscapeStage } from '../../shared/Stage';
import { DeterministicCanvas, clamp01, easeInOutCubic, easeOutCubic, hexToRgba, lerp } from '../../shared/math';
import { KineticCamera, disneyImpulse, useBeatClock } from '../../shared/kinetic';

/* ============================================================================
 * L06 · 3D 便当盒物理弹射网格 (ali-abassi/remotion-templates · 3D Bento Slam)
 * ========================================================================== */
export const L06Pixel2Motion: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, groove } = useBeatClock(126);

  const tiles = [
    { gridArea: '1 / 1 / 2 / 3', start: 8, bg: accent, fg: '#090b10', big: title, sub: subtitle, fromX: -220, fromY: -120 },
    { gridArea: '1 / 3 / 3 / 4', start: 22, bg: '#111827', fg: '#ffffff', big: '126', sub: 'BPM BEAT LOCK', fromX: 240, fromY: -80 },
    { gridArea: '2 / 1 / 3 / 2', start: 36, bg: '#f8fafc', fg: '#090b10', big: '12×', sub: 'DISNEY RULES', fromX: -180, fromY: 200 },
    { gridArea: '2 / 2 / 3 / 3', start: 50, bg: '#38bdf8', fg: '#090b10', big: '60fps', sub: 'ZERO PPT FEEL', fromX: 0, fromY: 260 },
  ];

  const totalShakeX = tiles.reduce((acc, t) => acc + disneyImpulse(frame, t.start, { fromX: t.fromX, fromY: t.fromY }).shakeX, 0);
  const totalShakeY = tiles.reduce((acc, t) => acc + disneyImpulse(frame, t.start, { fromX: t.fromX, fromY: t.fromY }).shakeY, 0);

  return (
    <LandscapeStage background="#06080f" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.022} swayDeg={0.6} shakeX={totalShakeX} shakeY={totalShakeY}>
        <div
          style={{
            position: 'absolute',
            inset: 58,
            perspective: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 0.95fr',
              gridTemplateRows: '1.05fr 1fr',
              gap: 24,
              transform: `rotateX(${5 + groove * 4}deg) rotateY(${-6 + Math.sin(frame * 0.04) * 7}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {tiles.map((t, idx) => {
              const m = disneyImpulse(frame, t.start, { fromX: t.fromX, fromY: t.fromY, fromRot: idx % 2 === 0 ? -9 : 9, squashIntensity: 0.25 });
              return (
                <div
                  key={idx}
                  style={{
                    gridArea: t.gridArea,
                    borderRadius: 28,
                    background: t.bg,
                    color: t.fg,
                    padding: 36,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: `0 28px 65px rgba(0,0,0,0.55)`,
                    border: '2px solid rgba(255,255,255,0.16)',
                    transform: `translate3d(${m.tx}px, ${m.ty}px, ${idx * 18}px) scale(${m.scaleX * (1 + kick * 0.025)}, ${m.scaleY * (1 + kick * 0.025)}) rotate(${m.rotate}deg) skewX(${m.skewX}deg)`,
                    opacity: m.opacity,
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, opacity: 0.72 }}>
                    BENTO 0{idx + 1} · SPRING SLAM
                  </div>
                  <div>
                    <div style={{ fontSize: idx === 0 ? 58 : 84, fontWeight: 900, lineHeight: 0.98, letterSpacing: '-0.04em' }}>
                      {t.big}
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, opacity: 0.8, marginTop: 10 }}>{t.sub}</div>
                  </div>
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
 * L07 · 弹性橡胶字形挤压秀 (vibe-motion/skills -> disney-animation-rule-skill)
 * ========================================================================== */
export const L07BrandLaunchHypercut: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick, beatIndex, beatProgress } = useBeatClock(128);
  const words = ['SQUASH', 'STRETCH', 'SNAP!!', title];
  const curIdx = Math.min(3, Math.floor(frame / 36));
  const local = frame - curIdx * 36;
  const word = words[curIdx];
  const chars = word.split('');

  // Background flips rhythmically on each beat group
  const bgs = ['#090b10', accent, '#facc15', '#0b1020'];
  const fgs = ['#ffffff', '#090b10', '#090b10', '#ffffff'];

  return (
    <LandscapeStage background={bgs[curIdx]} showSafeZone={showSafeZone}>
      <KineticCamera bpm={128} punchAmount={0.045} swayDeg={1.4}>
        {/* Animated Elastic Floor Trampoline Line */}
        <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
          <path
            d={`M 80 510 Q 640 ${510 + Math.sin(beatProgress * Math.PI * 2) * 58 * (1 - beatProgress)}, 1200 510`}
            fill="none"
            stroke={curIdx === 0 || curIdx === 3 ? accent : '#090b10'}
            strokeWidth={8}
            strokeLinecap="round"
          />
        </svg>

        {/* Per-character Rubber Hose Bounce & Squash-Stretch */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            paddingBottom: 56,
          }}
        >
          {chars.map((ch, i) => {
            const m = disneyImpulse(local, i * 2.2, {
              fromY: -260,
              fromRot: (i % 2 === 0 ? -1 : 1) * 18,
              anticipationFrames: 4,
              launchFrames: 8,
              squashIntensity: 0.36,
            });
            const waveY = Math.sin(frame * 0.24 + i * 0.65) * 14 * (0.4 + kick);
            return (
              <span
                key={`${curIdx}-${i}`}
                style={{
                  display: 'inline-block',
                  fontSize: curIdx === 3 ? 112 : 168,
                  fontWeight: 900,
                  color: fgs[curIdx],
                  letterSpacing: '-0.03em',
                  transformOrigin: 'center bottom',
                  transform: `translate(${m.tx}px, ${m.ty + waveY}px) scale(${m.scaleX}, ${m.scaleY}) rotate(${m.rotate}deg) skewX(${m.skewX}deg)`,
                  opacity: m.opacity,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            );
          })}
        </div>

        {/* Bottom Rhythm Ticker */}
        <div
          style={{
            position: 'absolute',
            bottom: 58,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 900,
            color: fgs[curIdx],
            letterSpacing: '0.16em',
          }}
        >
          BEAT #{beatIndex + 1} · {subtitle}
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L08 · 回车键后半秒钟网络冲刺 (iart-ai/motion-skills · Half-Second URL Sprint)
 * ========================================================================== */
export const L08ThreeJsEarth: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(126);

  // Phase 1 (0..44): Giant 3D ENTER keycap anticipates & slams down with recoil sparks
  // Phase 2 (44..98): DNS -> TLS Lock snapping shut with rotational overshoot
  // Phase 3 (98..150): Browser DOM blocks cascading & stacking with squash!
  const phase = frame < 44 ? 1 : frame < 98 ? 2 : 3;
  const keyPress = frame >= 16 && frame < 28 ? 1 : 0;
  const keyRebound = disneyImpulse(frame, 20, { fromY: -40, fromRot: 0, squashIntensity: 0.22 });
  const tlsSnap = disneyImpulse(frame, 66, { fromY: -180, fromRot: -24, squashIntensity: 0.3 });

  return (
    <LandscapeStage background="#0c111d" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.028} shakeX={keyRebound.shakeX + tlsSnap.shakeX} shakeY={keyRebound.shakeY + tlsSnap.shakeY}>
        {phase === 1 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36 }}>
            <div style={{ padding: '16px 34px', borderRadius: 18, background: '#1e293b', border: '2px solid rgba(255,255,255,0.14)', fontFamily: FONT_MONO, fontSize: 32, color: '#fff' }}>
              https://vibe-motion.dev<span style={{ color: accent }}>|</span>
            </div>
            {/* Giant Tactile 3D ENTER Keycap */}
            <div
              style={{
                width: 340,
                height: 150,
                borderRadius: 28,
                background: accent,
                border: '6px solid #090b10',
                boxShadow: keyPress ? '0 4px 0 #090b10' : '0 22px 0 #090b10, 0 36px 70px rgba(0,0,0,0.65)',
                transform: `translateY(${keyPress ? 18 : 0}px) scale(${keyPress ? 1.08 : 1}, ${keyPress ? 0.88 : 1})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_MONO,
                fontSize: 48,
                fontWeight: 900,
                color: '#090b10',
              }}
            >
              ENTER ↵
            </div>
          </div>
        )}

        {phase === 2 && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: 210,
                height: 210,
                borderRadius: 42,
                background: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 102,
                color: '#052e16',
                boxShadow: '0 0 80px rgba(16,185,129,0.55)',
                transform: `translate(${tlsSnap.tx}px, ${tlsSnap.ty}px) scale(${tlsSnap.scaleX}, ${tlsSnap.scaleY}) rotate(${tlsSnap.rotate}deg)`,
              }}
            >
              🔒
            </div>
            <div style={{ fontSize: 64, fontWeight: 900, color: '#ffffff', marginTop: 26 }}>DNS + TLS 1.3 LOCKED</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: '#34d399', marginTop: 8 }}>RTT 18ms · 1-RTT HANDSHAKE</div>
          </div>
        )}

        {phase === 3 && (
          <div style={{ position: 'absolute', inset: 70, display: 'flex', flexDirection: 'column', gap: 18 }}>
            {[
              { h: 92, bg: accent, label: title },
              { h: 220, bg: '#1e293b', label: subtitle },
              { h: 190, bg: '#38bdf8', label: 'FIRST CONTENTFUL PAINT · 0.48s ⚡' },
            ].map((blk, i) => {
              const m = disneyImpulse(frame, 100 + i * 7, { fromY: 220, fromRot: i % 2 === 0 ? -4 : 4, squashIntensity: 0.24 });
              return (
                <div
                  key={blk.label}
                  style={{
                    height: blk.h,
                    borderRadius: 24,
                    background: blk.bg,
                    color: i === 1 ? '#ffffff' : '#090b10',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: i === 0 ? 44 : 34,
                    fontWeight: 900,
                    transform: `translate(${m.tx}px, ${m.ty}px) scale(${m.scaleX * (1 + kick * 0.02)}, ${m.scaleY}) rotate(${m.rotate}deg)`,
                    opacity: m.opacity,
                  }}
                >
                  {blk.label}
                </div>
              );
            })}
          </div>
        )}
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L09 · 液态玻璃折射卡片轮播 (IskakovDamir/apple-motion · Liquid Glass Carousel)
 * ========================================================================== */
export const L09ChladniCosmic: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame, kick } = useBeatClock(120);
  const cards = [
    { tag: 'GLASS 01', label: '折射景深', metric: 'f/1.4' },
    { tag: 'GLASS 02', label: title, metric: '60FPS' },
    { tag: 'GLASS 03', label: '流体阻尼', metric: 'SPRING' },
  ];

  return (
    <LandscapeStage background="#070913" showSafeZone={showSafeZone}>
      {/* Moving Vibrant Aurora Orbs behind glass */}
      <div
        style={{
          position: 'absolute',
          left: 340 + Math.cos(frame * 0.06) * 280,
          top: 120 + Math.sin(frame * 0.08) * 140,
          width: 440,
          height: 440,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
          filter: 'blur(42px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 260 + Math.sin(frame * 0.05) * 240,
          bottom: 60 + Math.cos(frame * 0.07) * 120,
          width: 460,
          height: 460,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)',
          filter: 'blur(48px)',
        }}
      />

      <KineticCamera bpm={120} punchAmount={0.025} swayDeg={0.8}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: 1200 }}>
          {cards.map((c, idx) => {
            // Smooth orbital carousel swapping positions along curved 3D arc
            const angle = (frame * 0.042 + (idx * Math.PI * 2) / 3);
            const x = Math.sin(angle) * 380;
            const z = Math.cos(angle) * 220;
            const scale = lerp(0.74, 1.08, (z + 220) / 440) * (1 + kick * 0.03);
            const sheen = ((frame * 8 + idx * 140) % 720) - 220;

            return (
              <div
                key={c.tag}
                style={{
                  position: 'absolute',
                  width: 460,
                  height: 310,
                  borderRadius: 34,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.05))',
                  backdropFilter: 'blur(22px)',
                  border: '2px solid rgba(255,255,255,0.34)',
                  boxShadow: `0 30px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.65)`,
                  transform: `translate3d(${x}px, ${Math.sin(angle * 2) * 24}px, ${z}px) rotateY(${-Math.sin(angle) * 26}deg) scale(${scale})`,
                  zIndex: Math.round(z + 300),
                  padding: 36,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                }}
              >
                {/* Specular glass reflection streak */}
                <div
                  style={{
                    position: 'absolute',
                    left: sheen,
                    top: -60,
                    width: 85,
                    height: 440,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.26), transparent)',
                    transform: 'rotate(20deg)',
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 15, color: '#e2e8f0' }}>
                  <span>{c.tag}</span>
                  <span style={{ color: accent, fontWeight: 900 }}>{c.metric}</span>
                </div>
                <div style={{ fontSize: 44, fontWeight: 900, color: '#ffffff', lineHeight: 1.08 }}>{c.label}</div>
                <div style={{ fontSize: 17, color: 'rgba(255,255,255,0.78)' }}>{subtitle}</div>
              </div>
            );
          })}
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};

/* ============================================================================
 * L10 · 物理弹珠撞击连锁反应 (Disney 12 Rules · Elastic Pinball Ricochet)
 * ========================================================================== */
export const L10BoidsSwarm: React.FC<EffectProps> = ({
  title,
  subtitle,
  accent,
  showSafeZone,
}) => {
  const { frame } = useBeatClock(126);

  // 4 bumpers along a figure-Z pinball path hit at frames 24, 58, 92, 126
  const bumpers = [
    { x: 260, y: 230, hitAt: 24, word: 'ANTICIPATE', col: '#38bdf8' },
    { x: 960, y: 210, hitAt: 58, word: 'STRETCH', col: accent },
    { x: 340, y: 500, hitAt: 92, word: 'SQUASH!', col: '#a3e635' },
    { x: 980, y: 490, hitAt: 126, word: 'FOLLOW!', col: '#f472b6' },
  ];

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, f: number) => {
      const W = 1280;
      const H = 720;
      ctx.fillStyle = '#090c14';
      ctx.fillRect(0, 0, W, H);

      const pts = [
        { x: 100, y: 460, t: 0 },
        { x: 260, y: 230, t: 24 },
        { x: 960, y: 210, t: 58 },
        { x: 340, y: 500, t: 92 },
        { x: 980, y: 490, t: 126 },
        { x: 640, y: 350, t: 150 },
      ];

      const ballAt = (tFrame: number) => {
        const cf = Math.max(0, Math.min(149.9, tFrame));
        let seg = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          if (cf >= pts[i].t && cf <= pts[i + 1].t) {
            seg = i;
            break;
          }
        }
        const a = pts[seg];
        const b = pts[seg + 1];
        const u = (cf - a.t) / (b.t - a.t);
        const arcY = -Math.sin(u * Math.PI) * 95;
        return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) + arcY, u };
      };

      // Glowing neon ribbon trail
      ctx.beginPath();
      for (let s = 18; s >= 0; s--) {
        const p = ballAt(f - s * 0.9);
        if (s === 18) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = hexToRgba(accent, 0.55);
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Bumpers + Collision Shockwaves
      for (const bp of bumpers) {
        const dt = f - bp.hitAt;
        const recoil = dt >= 0 && dt < 24 ? Math.exp(-dt * 0.18) * Math.cos(dt * 0.8) * 18 : 0;
        if (dt >= 0 && dt < 26) {
          const rp = dt / 26;
          ctx.strokeStyle = hexToRgba(bp.col, (1 - rp) * 0.9);
          ctx.lineWidth = 5 * (1 - rp);
          ctx.beginPath();
          ctx.arc(bp.x, bp.y, 46 + rp * 120, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = dt >= 0 ? bp.col : '#1e293b';
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, 46 + recoil, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      // Ball with velocity stretch along tangent!
      const cur = ballAt(f);
      const prev = ballAt(f - 1);
      const vx = cur.x - prev.x;
      const vy = cur.y - prev.y;
      const speed = Math.hypot(vx, vy);
      const angle = Math.atan2(vy, vx);
      const stretch = 1 + Math.min(0.65, speed * 0.025);

      ctx.save();
      ctx.translate(cur.x, cur.y);
      ctx.rotate(angle);
      ctx.scale(stretch, 1 / Math.sqrt(stretch));
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 28;
      ctx.shadowColor = accent;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
    },
    [accent]
  );

  // Camera shake on bumper hit
  const activeHit = bumpers.find((b) => frame >= b.hitAt && frame < b.hitAt + 8);
  const shakeX = activeHit ? Math.sin((frame - activeHit.hitAt) * 4) * 9 : 0;
  const shakeY = activeHit ? Math.cos((frame - activeHit.hitAt) * 4.5) * 7 : 0;

  return (
    <LandscapeStage background="#090c14" showSafeZone={showSafeZone}>
      <KineticCamera bpm={126} punchAmount={0.02} shakeX={shakeX} shakeY={shakeY}>
        <DeterministicCanvas width={1280} height={720} draw={draw} />
        {bumpers.map((bp) => {
          const dt = frame - bp.hitAt;
          if (dt < 0) return null;
          const pop = disneyImpulse(frame, bp.hitAt, { fromY: 20, fromRot: -12, anticipationFrames: 0, launchFrames: 6 });
          return (
            <div
              key={bp.word}
              style={{
                position: 'absolute',
                left: bp.x - 95,
                top: bp.y - 98,
                width: 190,
                textAlign: 'center',
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                color: bp.col,
                transform: `scale(${pop.scaleX}, ${pop.scaleY}) rotate(${pop.rotate}deg)`,
              }}
            >
              {bp.word}
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 56, top: 36 }}>
          <div style={{ fontSize: 38, fontWeight: 900, color: '#fff' }}>{title}</div>
          <div style={{ fontSize: 16, color: '#94a3b8' }}>{subtitle}</div>
        </div>
      </KineticCamera>
    </LandscapeStage>
  );
};
