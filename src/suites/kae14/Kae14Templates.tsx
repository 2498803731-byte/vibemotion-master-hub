import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const KAE_W = 1080;
export const KAE_H = 1920;
export const KAE_FPS = 30;
const STAGE_W = 720;
const STAGE_H = 1280;

export const KAE_PALETTE = {
  burgundy: '#8B1E28',
  burgundyDeep: '#5C1119',
  burgundyBright: '#B82936',
  cream: '#F5EDE2',
  creamCard: '#FAF5EE',
  brass: '#C88B4B',
  brassLight: '#E6BD83',
  walnut: '#7A4728',
  espresso: '#1C1615',
  muted: '#6E5E55',
} as const;

const FONT_SERIF = '"Noto Serif SC", "Songti SC", "SimSun", serif';
const FONT_SANS = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const FONT_MONO = '"JetBrains Mono", "Consolas", monospace';

const KaeStage: React.FC<{
  children: React.ReactNode;
  bg?: string;
  showSafeZone?: boolean;
}> = ({ children, bg = KAE_PALETTE.espresso, showSafeZone = false }) => (
  <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
    <div
      style={{
        width: STAGE_W,
        height: STAGE_H,
        transform: 'scale(1.5)',
        transformOrigin: 'top left',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {children}
      {showSafeZone && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 999 }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 152, background: 'rgba(139,30,40,0.22)', borderBottom: '1.5px dashed rgba(230,189,131,0.85)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 264, background: 'rgba(139,30,40,0.22)', borderTop: '1.5px dashed rgba(230,189,131,0.85)' }} />
          <div style={{ position: 'absolute', top: 152, right: 0, width: 96, height: 864, background: 'rgba(139,30,40,0.18)', borderLeft: '1.5px dashed rgba(230,189,131,0.7)' }} />
          <div style={{ position: 'absolute', left: 40, top: 152, width: 584, height: 864, border: '2px dashed rgba(230,189,131,0.92)', boxSizing: 'border-box' }} />
        </div>
      )}
    </div>
  </AbsoluteFill>
);

const WarmStudioBackdrop: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <AbsoluteFill
    style={{
      background: 'radial-gradient(ellipse 85% 65% at 50% 36%, #F3E5D5 0%, #DFC8B0 55%, #C4A589 100%)',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(139,30,40,0.06) 1.2px, transparent 1.2px)',
        backgroundSize: '24px 24px',
      }}
    />
    {/* Subtle stylized speaker silhouette placeholder so templates preview crisply standalone */}
    <div style={{ position: 'absolute', left: 190, top: 340, width: 340, height: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.24 }}>
      <div style={{ width: 146, height: 178, borderRadius: '50% 50% 46% 46%', backgroundColor: '#6E4A36' }} />
      <div style={{ width: 280, height: 310, borderRadius: '110px 110px 28px 28px', backgroundColor: '#8B1E28', marginTop: 18 }} />
    </div>
    {dim > 0 && <div style={{ position: 'absolute', inset: 0, backgroundColor: `rgba(22, 16, 15, ${dim})` }} />}
  </AbsoluteFill>
);

const HeaderBar: React.FC<{ stepLabel: string; rightTag: string; dark?: boolean }> = ({ stepLabel, rightTag, dark = false }) => (
  <div
    style={{
      position: 'absolute',
      top: 156,
      left: 44,
      width: 576,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 9,
      borderBottom: dark ? '1px solid rgba(245,237,226,0.18)' : '1px solid rgba(28,22,21,0.14)',
      zIndex: 45,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: KAE_PALETTE.burgundy, boxShadow: `0 0 10px ${KAE_PALETTE.burgundy}` }} />
      <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, letterSpacing: 1.8, color: dark ? KAE_PALETTE.brassLight : KAE_PALETTE.burgundy }}>
        {stepLabel}
      </span>
    </div>
    <span style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, letterSpacing: 1.6, color: dark ? 'rgba(245,237,226,0.58)' : KAE_PALETTE.muted }}>
      {rightTag}
    </span>
  </div>
);

/* ============================================================================
 * KAE-01: PLAN A 电影级 3D 渲染视口解构 (Optical Scan -> Clay -> Wireframe -> Z-Split)
 * ============================================================================ */
export const KAE01ViewportDeconstruct: React.FC<{
  modeLabel?: string;
  metricRight?: string;
  accentColor?: string;
  showSafeZone?: boolean;
}> = ({ modeLabel = 'VIEWPORT · MULTI-LAYER', metricRight = 'LIP-SYNC: 99.8%', accentColor = KAE_PALETTE.burgundy, showSafeZone = false }) => {
  const frame = useCurrentFrame(); // 0..120
  const scanP = interpolate(frame, [4, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const scanY = interpolate(scanP, [0, 1], [1160, 110]);
  const splitT = interpolate(frame, [68, 86, 104, 118], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const phaseIdx = frame < 36 ? 0 : frame < 52 ? 1 : frame < 68 ? 2 : 3;
  const tabs = ['01 实拍通道', '02 白模雕塑', '03 拓扑线框', '04 空间分层'];

  return (
    <KaeStage bg="#140F0E" showSafeZone={showSafeZone}>
      {/* 3D Perspective Floor Grid */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 42%, #2B201E 0%, #140F0E 78%)' }} />
      <svg width="720" height="1280" viewBox="0 0 720 1280" style={{ position: 'absolute', inset: 0, opacity: 0.42 }}>
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 60} y1={0} x2={i * 60} y2={1280} stroke="rgba(230,189,131,0.18)" strokeWidth="1" />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 84} x2={720} y2={i * 84} stroke="rgba(230,189,131,0.18)" strokeWidth="1" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`p${i}`} x1={360 + (i - 4.5) * 32} y1={720} x2={360 + (i - 4.5) * 195} y2={1280} stroke="rgba(200,139,75,0.42)" strokeWidth="1.2" />
        ))}
      </svg>

      {/* 3 Z-Axis Layered Glass Cards Demonstrating Clay / Wireframe / Live Matte */}
      {[
        { label: 'L3 · 暖光实拍环境', dx: -86, dy: -22, rot: -18, bg: 'rgba(243,229,213,0.16)', border: KAE_PALETTE.brass, kind: 'bg' },
        { label: 'L2 · AI 唇形拓扑驱动', dx: 0, dy: 0, rot: -12, bg: 'rgba(28,22,21,0.72)', border: KAE_PALETTE.brassLight, kind: 'wire' },
        { label: 'L1 · 前景 AI 数字人像', dx: 82, dy: 24, rot: -6, bg: 'rgba(139,30,40,0.22)', border: KAE_PALETTE.cream, kind: 'hero' },
      ].map((layer, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: 110 + layer.dx * splitT,
            top: 256 + layer.dy * splitT,
            width: 500,
            height: 670,
            borderRadius: 22,
            backgroundColor: layer.bg,
            border: `2px solid ${layer.border}`,
            boxShadow: '0 26px 60px rgba(0,0,0,0.52)',
            transform: `perspective(1200px) rotateY(${layer.rot * splitT}deg) scale(${1 - (2 - idx) * 0.04 * splitT})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {layer.kind === 'wire' || phaseIdx === 2 ? (
            <svg width="260" height="360" viewBox="0 0 260 360">
              <ellipse cx="130" cy="115" rx="68" ry="86" fill="none" stroke={KAE_PALETTE.brassLight} strokeWidth="1.8" strokeDasharray="5 4" />
              <path d="M40 330 Q130 220 220 330" fill="none" stroke={KAE_PALETTE.brassLight} strokeWidth="2" />
              {Array.from({ length: 7 }).map((_, k) => (
                <line key={k} x1={62} y1={52 + k * 22} x2={198} y2={52 + k * 22} stroke="rgba(230,189,131,0.45)" strokeWidth="1" />
              ))}
              {Array.from({ length: 5 }).map((_, k) => (
                <ellipse key={k} cx="130" cy="115" rx={14 + k * 13} ry="84" fill="none" stroke="rgba(230,189,131,0.38)" strokeWidth="1" />
              ))}
            </svg>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: phaseIdx === 1 ? 0.88 : 0.96 }}>
              <div style={{ width: 136, height: 168, borderRadius: '50% 50% 46% 46%', background: phaseIdx === 1 ? 'linear-gradient(145deg, #EAE4DC, #A59B91)' : 'linear-gradient(145deg, #F5D9C4, #D19F82)', boxShadow: '0 14px 30px rgba(0,0,0,0.35)' }} />
              <div style={{ width: 256, height: 220, borderRadius: '96px 96px 24px 24px', background: phaseIdx === 1 ? 'linear-gradient(145deg, #DCD5CC, #8F867D)' : `linear-gradient(145deg, ${accentColor}, #4E1016)`, marginTop: 14 }} />
            </div>
          )}
          {splitT > 0.25 && (
            <div style={{ position: 'absolute', top: 20, left: 20, backgroundColor: KAE_PALETTE.espresso, border: `1.5px solid ${KAE_PALETTE.brassLight}`, borderRadius: 8, padding: '6px 12px', fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: KAE_PALETTE.cream }}>
              {layer.label}
            </div>
          )}
        </div>
      ))}

      {/* Glowing Burnished-Gold Optical Scan Beam */}
      {scanP > 0.01 && scanP < 0.99 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: scanY, zIndex: 55 }}>
          <div style={{ width: '100%', height: 4, background: `linear-gradient(90deg, transparent 2%, ${KAE_PALETTE.brass} 20%, ${KAE_PALETTE.cream} 50%, ${KAE_PALETTE.brass} 80%, transparent 98%)`, boxShadow: '0 0 28px 6px rgba(230,189,131,0.78)' }} />
          <div style={{ width: '100%', height: 72, background: 'linear-gradient(180deg, rgba(230,189,131,0.24) 0%, transparent 100%)' }} />
        </div>
      )}

      {/* Top HUD Badges */}
      <div style={{ position: 'absolute', top: 162, left: 46, backgroundColor: 'rgba(20,15,14,0.88)', border: `1.5px solid ${KAE_PALETTE.brass}`, borderRadius: 10, padding: '7px 14px', fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: KAE_PALETTE.cream, letterSpacing: 1.4 }}>
        ● {modeLabel}
      </div>
      <div style={{ position: 'absolute', top: 162, right: 104, backgroundColor: 'rgba(20,15,14,0.88)', border: `1.5px solid ${KAE_PALETTE.brass}`, borderRadius: 10, padding: '7px 14px', fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: KAE_PALETTE.brassLight, textAlign: 'right' }}>
        {metricRight}
      </div>

      {/* Bottom Channel Switcher Pills */}
      <div style={{ position: 'absolute', top: 944, left: 46, display: 'flex', gap: 8 }}>
        {tabs.map((t, i) => (
          <div key={t} style={{ padding: '6px 11px', borderRadius: 8, backgroundColor: i === phaseIdx ? accentColor : 'rgba(28,22,21,0.86)', border: `1px solid ${i === phaseIdx ? KAE_PALETTE.brassLight : 'rgba(245,237,226,0.2)'}`, fontFamily: FONT_SANS, fontSize: 12, fontWeight: 800, color: KAE_PALETTE.cream }}>
            {t}
          </div>
        ))}
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-02: 土味模板双行字幕红杠划掉 + 律动警示
 * ============================================================================ */
export const KAE02TackySlash: React.FC<{
  tackyLine1?: string;
  tackyLine2?: string;
  rejectBadge?: string;
  showSafeZone?: boolean;
}> = ({ tackyLine1 = '干货满满！赶紧点赞收藏！', tackyLine2 = '（传统双行模板字幕）', rejectBadge = '✕ NOT THIS · 告别土味模板', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 175 } });
  const slashP = interpolate(frame, [28, 42], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const rock = Math.sin(frame * 0.24) * 2.2;

  return (
    <KaeStage showSafeZone={showSafeZone}>
      <WarmStudioBackdrop />
      <div style={{ position: 'absolute', top: 686 + Math.sin(frame * 0.18) * 5, left: 0, width: 720, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `scale(${pop}) rotate(${rock}deg)` }}>
        <div style={{ position: 'relative', padding: '16px 32px', backgroundColor: 'rgba(255,224,62,0.96)', border: '4px solid #D91E18', borderRadius: 12, boxShadow: '0 18px 40px rgba(0,0,0,0.36)', filter: slashP > 0.2 ? 'saturate(0.32) brightness(0.86)' : 'none' }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#D91E18', letterSpacing: 2 }}>{tackyLine1}</div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: '#1A1A1A', textAlign: 'center', marginTop: 4 }}>{tackyLine2}</div>
          {slashP > 0 && (
            <svg width="100%" height="100%" viewBox="0 0 540 118" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <line x1="14" y1="102" x2={14 + 512 * slashP} y2={102 - 86 * slashP} stroke={KAE_PALETTE.burgundy} strokeWidth="12" strokeLinecap="round" />
            </svg>
          )}
        </div>
        {slashP > 0.25 && (
          <div style={{ backgroundColor: KAE_PALETTE.espresso, color: KAE_PALETTE.brassLight, border: `2px solid ${KAE_PALETTE.brass}`, borderRadius: 99, padding: '8px 22px', fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, letterSpacing: 2, opacity: interpolate(slashP, [0.25, 0.75], [0, 1], { extrapolateRight: 'clamp' }) }}>
            {rejectBadge}
          </div>
        )}
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-03: Blender 3D 重拳砸倒多米诺骨牌 + 4 层半透明扩散冲击波
 * ============================================================================ */
export const KAE03FistDomino3D: React.FC<{
  stepLabel?: string;
  headline?: string;
  showSafeZone?: boolean;
}> = ({ stepLabel = 'DEMO 04 · BLENDER 4.2 LTS', headline = '第一块骨牌倒了', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titlePop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const impactShake = frame >= 30 && frame <= 38 ? Math.sin((frame - 30) * 2.6) * 5 : 0;

  return (
    <KaeStage bg="#EAE2D7" showSafeZone={showSafeZone}>
      <AbsoluteFill style={{ transform: `translateX(${impactShake}px)` }}>
        <OffthreadVideo src={staticFile('kae-3d/3d_fist_domino.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <HeaderBar stepLabel={stepLabel} rightTag="3D FIST IMPACT" />
      <div style={{ position: 'absolute', top: 204, left: 44, opacity: titlePop, transform: `translateY(${interpolate(titlePop, [0, 1], [-18, 0])}px)` }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: KAE_PALETTE.burgundy, letterSpacing: 2 }}>REALTIME 3D PHYSICS · FIST SMASH</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 44, fontWeight: 900, color: KAE_PALETTE.espresso, marginTop: 4 }}>{headline}</div>
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-04: 人后 3D 透视音轨排轨宇宙 (Cut Pins + Jumping Mini Dominoes + AI Seal)
 * ============================================================================ */
export const KAE04BehindSpeakerSync: React.FC<{
  sealTitle?: string;
  leftPin?: string;
  rightPin?: string;
  showSafeZone?: boolean;
}> = ({ sealTitle = 'AI 听声自动排轨', leftPin = 'f0478', rightPin = 'f0506', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const playX = interpolate(frame, [4, 118], [40, 660], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const magnetT = spring({ frame: Math.max(0, frame - 78), fps, config: { damping: 13, stiffness: 165 } });

  return (
    <KaeStage showSafeZone={showSafeZone}>
      <WarmStudioBackdrop dim={0.34} />
      <div style={{ position: 'absolute', left: 16, top: 300, width: 688, height: 220, perspective: 900, opacity: 1 - magnetT * 0.45 }}>
        <div style={{ width: '100%', height: '100%', transform: `rotateX(22deg) scale(${interpolate(magnetT, [0, 1], [1, 0.88])})`, borderTop: '1.5px solid rgba(230,189,131,0.5)', borderBottom: '1.5px solid rgba(230,189,131,0.4)', background: 'linear-gradient(180deg, rgba(28,22,21,0.56) 0%, rgba(28,22,21,0.28) 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: '26px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {Array.from({ length: 38 }).map((_, i) => (
              <div key={i} style={{ width: 7, height: 18 + Math.abs(Math.sin(i * 0.55 + frame * 0.18)) * 84, borderRadius: 4, backgroundColor: i % 7 === 2 ? KAE_PALETTE.burgundyBright : 'rgba(230,189,131,0.78)' }} />
            ))}
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: playX - 16, width: 3.5, backgroundColor: KAE_PALETTE.burgundyBright, boxShadow: `0 0 18px 3px ${KAE_PALETTE.burgundyBright}` }} />
        </div>
      </div>

      {/* Cut Pins */}
      <div style={{ position: 'absolute', top: 236, left: 48, backgroundColor: KAE_PALETTE.espresso, border: `2px solid ${KAE_PALETTE.brassLight}`, borderRadius: 10, padding: '8px 14px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 900, color: KAE_PALETTE.brassLight }}>✂ CUT IN · 01</div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: KAE_PALETTE.cream }}>{leftPin}</div>
      </div>
      <div style={{ position: 'absolute', top: 236, right: 102, backgroundColor: KAE_PALETTE.burgundy, border: `2px solid ${KAE_PALETTE.brassLight}`, borderRadius: 10, padding: '8px 14px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 900, color: KAE_PALETTE.brassLight }}>✂ BEAT SYNC</div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: KAE_PALETTE.cream }}>{rightPin}</div>
      </div>

      {/* 6 Jumping Mini Dominoes */}
      <div style={{ position: 'absolute', top: 196, left: 44, width: 576, height: 150, opacity: 1 - magnetT * 0.75 }}>
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const p = spring({ frame: Math.max(0, frame - (20 + idx * 7)), fps, config: { damping: 10, stiffness: 210 } });
          return (
            <div key={idx} style={{ position: 'absolute', left: 22 + idx * 98, top: 64 + Math.sin((idx / 5) * Math.PI) * -36 + Math.sin(frame * 0.24 + idx) * 4, width: 34, height: 58, borderRadius: 6, backgroundColor: idx % 2 === 0 ? KAE_PALETTE.burgundy : KAE_PALETTE.creamCard, border: `2px solid ${KAE_PALETTE.brassLight}`, borderTopWidth: 6, borderTopColor: KAE_PALETTE.brass, transform: `translateY(${interpolate(p, [0, 1], [-46, 0])}px) scale(${p})` }} />
          );
        })}
      </div>

      {/* Converged AI Seal */}
      {frame >= 74 && (
        <div style={{ position: 'absolute', top: 176, left: 0, width: 720, display: 'flex', justifyContent: 'center', opacity: magnetT, transform: `scale(${interpolate(magnetT, [0, 1], [1.26, 1])})` }}>
          <div style={{ backgroundColor: 'rgba(28,22,21,0.94)', border: `2px solid ${KAE_PALETTE.brassLight}`, borderLeftWidth: 6, borderLeftColor: KAE_PALETTE.burgundyBright, borderRadius: 14, padding: '12px 24px', textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 900, color: KAE_PALETTE.brassLight, letterSpacing: 2 }}>AI AUDIO-DIRECTED · AUTO SYNC</div>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 28, fontWeight: 900, color: KAE_PALETTE.cream, marginTop: 3 }}>{sealTitle}</div>
          </div>
        </div>
      )}
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-05: 人后巨型问号 + 360° 环绕选卡锁定
 * ============================================================================ */
export const KAE05OrbitQuestionCards: React.FC<{
  heroCardTitle?: string;
  heroStepTag?: string;
  showSafeZone?: boolean;
}> = ({ heroCardTitle = '生成这个我', heroStepTag = 'STEP 01 · 选中', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qPop = spring({ frame, fps, config: { damping: 10, stiffness: 160 } });
  const qFade = interpolate(frame, [30, 44], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const orbitP = interpolate(frame, [34, 88], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const lockT = spring({ frame: Math.max(0, frame - 74), fps, config: { damping: 11, stiffness: 165 } });
  const cards = ['写脚本', '搭节点', '调运镜', heroCardTitle, '配声线', '定色调', '出动效', '排音轨'];

  return (
    <KaeStage showSafeZone={showSafeZone}>
      <WarmStudioBackdrop dim={0.18} />
      {qFade > 0.02 && (
        <div style={{ position: 'absolute', top: 96 + Math.sin(frame * 0.24) * 10, left: 0, width: 720, textAlign: 'center', fontFamily: FONT_SERIF, fontSize: 380, fontWeight: 900, color: KAE_PALETTE.burgundy, opacity: qPop * qFade * 0.88, transform: `scale(${qPop}) rotate(${Math.sin(frame * 0.16) * 5}deg)`, textShadow: '0 22px 48px rgba(28,22,21,0.28)' }}>
          ?
        </div>
      )}
      {frame >= 32 && cards.map((label, idx) => {
        const isHero = idx === 3;
        const ang = (idx / cards.length) * Math.PI * 2 + orbitP * Math.PI * 2.15;
        const x = 360 + Math.cos(ang) * 245 * (isHero ? 1 - lockT : 1);
        const y = 520 + Math.sin(ang) * 90 * (isHero ? 1 - lockT : 1) + (isHero ? lockT * 140 : 0);
        const sc = isHero ? interpolate(lockT, [0, 1], [0.95, 1.32]) : 0.72 + (Math.sin(ang) + 1) * 0.14;
        return (
          <div key={label} style={{ position: 'absolute', left: x - 78, top: y - 48, width: 156, height: 96, borderRadius: 14, backgroundColor: isHero ? KAE_PALETTE.burgundy : KAE_PALETTE.espresso, border: `2px solid ${isHero ? KAE_PALETTE.brassLight : KAE_PALETTE.brass}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: isHero ? 1 : 1 - lockT * 0.65, transform: `scale(${sc})`, zIndex: isHero ? 50 : Math.sin(ang) > 0 ? 30 : 10, boxShadow: isHero ? '0 22px 48px rgba(139,30,40,0.52)' : '0 12px 26px rgba(0,0,0,0.34)' }}>
            {isHero && <span style={{ fontFamily: FONT_MONO, fontSize: 10, fontWeight: 900, color: KAE_PALETTE.brassLight, letterSpacing: 1.5 }}>{heroStepTag}</span>}
            <span style={{ fontFamily: FONT_SERIF, fontSize: isHero ? 24 : 20, fontWeight: 900, color: KAE_PALETTE.cream, marginTop: isHero ? 4 : 0 }}>{label}</span>
          </div>
        );
      })}
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-06: 拟真鼠标拖拽工作流交互演示 (Drag Nodes -> Zoom Pan -> Click 9:16)
 * ============================================================================ */
export const KAE06WorkflowCursorDemo: React.FC<{
  workflowName?: string;
  ratioChoice?: string;
  showSafeZone?: boolean;
}> = ({ workflowName = 'ComfyUI · H3 WORKFLOW', ratioChoice = '9:16 (Portrait)', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const dragP = interpolate(frame, [10, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const clickRatio = frame >= 72;
  const curX = frame < 52 ? interpolate(dragP, [0, 1], [120, 440]) : interpolate(frame, [52, 72], [440, 486], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const curY = frame < 52 ? interpolate(dragP, [0, 1], [760, 420]) : interpolate(frame, [52, 72], [420, 620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const camZoom = interpolate(frame, [0, 48, 72, 105], [1.0, 1.12, 1.18, 1.04], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <KaeStage bg="#141315" showSafeZone={showSafeZone}>
      <HeaderBar stepLabel="STEP 01 · LIVE WORKFLOW" rightTag={workflowName} dark />
      <div style={{ position: 'absolute', left: 36, top: 220, width: 648, height: 760, borderRadius: 18, backgroundColor: '#1C1B1E', border: '1.5px solid rgba(230,189,131,0.32)', overflow: 'hidden', transform: `scale(${camZoom})` }}>
        {/* Node Graph Wires */}
        <svg width="648" height="760" style={{ position: 'absolute', inset: 0 }}>
          <path d="M240 240 C320 240 310 380 390 380" fill="none" stroke={KAE_PALETTE.brassLight} strokeWidth="3" />
          <path d="M240 480 C320 480 310 380 390 380" fill="none" stroke={KAE_PALETTE.burgundyBright} strokeWidth="3" />
        </svg>
        {/* Node Cards */}
        <div style={{ position: 'absolute', left: 42, top: 150, width: 200, height: 150, borderRadius: 12, backgroundColor: '#262428', border: `1.5px solid ${KAE_PALETTE.brass}`, padding: 14 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: KAE_PALETTE.brassLight }}>LOAD_IMAGE · 01</div>
          <div style={{ marginTop: 12, height: 92, borderRadius: 8, background: 'linear-gradient(135deg, #8B1E28, #C88B4B)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_SANS, fontSize: 14, fontWeight: 800, color: KAE_PALETTE.cream }}>人物参考图</div>
        </div>
        <div style={{ position: 'absolute', left: 386, top: 180, width: 224, height: 220, borderRadius: 12, backgroundColor: '#262428', border: `2px solid ${dragP > 0.9 ? KAE_PALETTE.brassLight : 'rgba(255,255,255,0.16)'}`, padding: 14 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: KAE_PALETTE.brassLight }}>H3 VIDEO GENERATOR</div>
          <div style={{ marginTop: 12, padding: '8px 10px', borderRadius: 8, backgroundColor: '#161518', fontFamily: FONT_MONO, fontSize: 11, color: '#CBD5E1' }}>
            IMAGE_SLOT: {dragP > 0.9 ? '✓ LINKED' : 'DROP HERE...'}
          </div>
          <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 8, backgroundColor: clickRatio ? KAE_PALETTE.burgundy : '#161518', border: `1.5px solid ${clickRatio ? KAE_PALETTE.brassLight : 'rgba(255,255,255,0.2)'}`, fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: KAE_PALETTE.cream }}>
            RATIO: {clickRatio ? ratioChoice : '16:9 (Default)'}
          </div>
        </div>
      </div>

      {/* Dragged File Ghost */}
      {frame < 48 && (
        <div style={{ position: 'absolute', left: curX - 38, top: curY - 26, width: 88, height: 56, borderRadius: 8, backgroundColor: KAE_PALETTE.burgundy, border: `2px solid ${KAE_PALETTE.brassLight}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 11, fontWeight: 900, color: KAE_PALETTE.cream, opacity: 0.92 }}>
          REF.PNG
        </div>
      )}

      {/* Animated Cursor */}
      <div style={{ position: 'absolute', left: curX, top: curY, transform: `scale(${frame >= 72 && frame <= 78 ? 0.88 : 1.15})`, zIndex: 60 }}>
        <svg width="32" height="40" viewBox="0 0 34 42">
          <path d="M3 2 L3 34 L11 26 L18 39 L23 36 L16 23 L28 23 Z" fill="#FFFFFF" stroke="#14100F" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-07: Blender 3D 立方体高空砸落裂地 + 26 块碎石四散
 * ============================================================================ */
export const KAE07CubeSlam3D: React.FC<{
  badgeText?: string;
  showSafeZone?: boolean;
}> = ({ badgeText = '一起交给 AI 自动接管', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const shake = frame >= 12 && frame <= 22 ? Math.sin((frame - 12) * 2.5) * 6 : 0;

  return (
    <KaeStage bg="#EAE2D7" showSafeZone={showSafeZone}>
      <AbsoluteFill style={{ transform: `translateY(${shake}px)` }}>
        <OffthreadVideo src={staticFile('kae-3d/3d_cube_drop.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <HeaderBar stepLabel="STEP 02 · HANDOFF TO AI" rightTag="BLENDER 3D SLAM" />
      <div style={{ position: 'absolute', top: 214, left: 44, backgroundColor: KAE_PALETTE.espresso, border: `2px solid ${KAE_PALETTE.brass}`, borderRadius: 14, padding: '12px 24px', fontFamily: FONT_SERIF, fontSize: 30, fontWeight: 900, color: KAE_PALETTE.cream }}>
        {badgeText}
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-08: 12 轨专业剪辑台自动铺轨 + 圆形口播蒙版 + 伸手撕破片段
 * ============================================================================ */
export const KAE08ProNLE12Tracks: React.FC<{
  headerText?: string;
  showSafeZone?: boolean;
}> = ({ headerText = 'AUTO-EDIT ENGINE · 12 ACTIVE TRACKS', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const playX = interpolate(frame, [0, 110], [110, 650], { extrapolateRight: 'clamp' });
  const ripP = interpolate(frame, [78, 108], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const tracks = ['3D BLENDER', 'MG KINETIC', 'MATTE ALPHA', 'KEYFRAMES', 'SUBTITLE AI', 'A-ROLL CAM', 'BEZIER CURVE', 'DIALOGUE VO', 'FOLEY SNAP', 'WHOOSH BUS', 'SUB IMPACT', 'MIX MASTER'];
  const colors = ['#8B1E28', '#C88B4B', '#A93A43', '#D49A52', '#B86A3A', '#566E7C', '#E6BD83', '#3E8F85', '#8B1E28', '#9C6B43', '#7A2A32', '#647C70'];

  return (
    <KaeStage bg="#141212" showSafeZone={showSafeZone}>
      <div style={{ position: 'absolute', top: 36, left: 0, right: 0, height: 42, borderBottom: '1px solid rgba(230,189,131,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: KAE_PALETTE.brassLight }}>
        <span>{headerText}</span>
        <span style={{ color: KAE_PALETTE.burgundyBright }}>● REC 00:58</span>
      </div>
      <div style={{ position: 'absolute', top: 96, left: 16, right: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {tracks.map((tr, i) => {
          const appear = interpolate(frame, [i * 3, i * 3 + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={tr} style={{ height: 42, display: 'flex', alignItems: 'center', gap: 10, opacity: appear }}>
              <div style={{ width: 96, fontFamily: FONT_MONO, fontSize: 10, fontWeight: 800, color: 'rgba(245,237,226,0.68)', textAlign: 'right' }}>{tr}</div>
              <div style={{ flex: 1, height: '100%', display: 'flex', gap: 6 }}>
                {[0, 1, 2, 3].map((b) => (
                  <div key={b} style={{ flex: 1 + ((i + b) % 2) * 0.35, height: '100%', borderRadius: 6, backgroundColor: colors[i], border: '1px solid rgba(255,255,255,0.16)', opacity: i === 0 && b === 0 ? 1 - ripP : 0.92 }} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {/* Sweeping Red Playhead */}
      <div style={{ position: 'absolute', top: 78, bottom: 520, left: playX, width: 3, backgroundColor: '#D63844', boxShadow: '0 0 14px #D63844', zIndex: 20 }} />
      {/* Bottom-Right Circular Brass-Rimmed Speaker Mask */}
      <div style={{ position: 'absolute', left: 410, top: 752 + Math.sin(frame * 0.18) * 4, width: 248, height: 248, borderRadius: 124, padding: 6, backgroundColor: KAE_PALETTE.creamCard, border: `2.5px solid ${KAE_PALETTE.brass}`, boxShadow: '0 22px 48px rgba(0,0,0,0.45)', overflow: 'hidden', zIndex: 30 }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 120, overflow: 'hidden', position: 'relative' }}>
          <WarmStudioBackdrop />
        </div>
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-09: Blender 3D 暖调建筑影棚陀螺仪播放棱柱
 * ============================================================================ */
export const KAE09CinemaStage3D: React.FC<{
  showSafeZone?: boolean;
}> = ({ showSafeZone = false }) => (
  <KaeStage bg="#ECE2D6" showSafeZone={showSafeZone}>
    <OffthreadVideo src={staticFile('kae-3d/3d_cinema_stage.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </KaeStage>
);

/* ============================================================================
 * KAE-10: 0.5s 精准留白冻结条 + 弹性手风琴 SKILL 规则卡 + 美术馆大留白
 * ============================================================================ */
export const KAE10SkillAccordionAndSilence: React.FC<{
  rule1?: string;
  rule2?: string;
  rule3?: string;
  showSafeZone?: boolean;
}> = ({ rule1 = '讲对比 → 拉分屏对比', rule2 = '抛重点 → 给高定动效', rule3 = '遇转折 → 主动大留白', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 11, stiffness: 170 } });
  const r2 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 11, stiffness: 170 } });
  const r3 = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 11, stiffness: 170 } });
  const dynHeight = 86 + r1 * 84 + r2 * 84 + r3 * 84;
  const rules = [
    { p: r1, num: '01', txt: rule1, dark: true },
    { p: r2, num: '02', txt: rule2, dark: false },
    { p: r3, num: '03', txt: rule3, dark: true },
  ];

  return (
    <KaeStage showSafeZone={showSafeZone}>
      <WarmStudioBackdrop />
      {/* Top 0.5s Silence Pill */}
      <div style={{ position: 'absolute', top: 176, left: 140, width: 440, backgroundColor: 'rgba(28,22,21,0.92)', border: `1.5px solid ${KAE_PALETTE.brass}`, borderRadius: 99, padding: '10px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: KAE_PALETTE.brassLight }}>● 0.5s 精准留白</span>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center', height: 22 }}>
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} style={{ width: 4, height: frame >= 50 && frame <= 75 ? 2 : 5 + Math.abs(Math.sin(frame * 0.25 + i)) * 14, borderRadius: 2, backgroundColor: KAE_PALETTE.burgundyBright }} />
          ))}
        </div>
      </div>

      {/* Chest-High Elastic Extending SKILL.md Card */}
      <div style={{ position: 'absolute', left: 56, top: 632 + Math.sin(frame * 0.18) * 4, width: 608, height: dynHeight, backgroundColor: 'rgba(250,245,238,0.96)', border: `2.5px solid ${KAE_PALETTE.espresso}`, borderTopWidth: 7, borderTopColor: KAE_PALETTE.burgundy, borderRadius: 20, padding: '18px 24px', boxSizing: 'border-box', overflow: 'hidden', boxShadow: '0 24px 52px rgba(20,12,10,0.32)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 42 }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: KAE_PALETTE.burgundy, letterSpacing: 1.6 }}>SKILL.md · 剪辑判断规则</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: KAE_PALETTE.muted }}>AUTO RULES</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
          {rules.map((r) => (
            <div key={r.num} style={{ height: 70, borderRadius: 14, backgroundColor: r.dark ? KAE_PALETTE.espresso : KAE_PALETTE.burgundy, border: `1.5px solid ${KAE_PALETTE.brassLight}`, padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: r.p, transform: `translateY(${interpolate(r.p, [0, 1], [18, 0])}px)` }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: KAE_PALETTE.brassLight }}>{r.num}</span>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 25, fontWeight: 900, color: KAE_PALETTE.cream }}>{r.txt}</span>
            </div>
          ))}
        </div>
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-11: Blender 3D AI vs 人类剪辑师不间断双拳手擂台对决
 * ============================================================================ */
export const KAE11BoxingFight3D: React.FC<{
  headline?: string;
  leftFighter?: string;
  rightFighter?: string;
  showSafeZone?: boolean;
}> = ({ headline = '剪辑师，还有必要存在吗？', leftFighter = '⚡ AI 拳手', rightFighter = '🥊 人类剪辑师', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const hitFrames = [11, 20, 43, 51, 75, 82, 106];
  const flash = hitFrames.some((h) => Math.abs(frame - h) <= 2);

  return (
    <KaeStage bg="#0D0A09" showSafeZone={showSafeZone}>
      <OffthreadVideo src={staticFile('kae-3d/3d_boxers_fight.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      {flash && <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,224,168,0.18)' }} />}
      <HeaderBar stepLabel="ROUND 01 · AI VS HUMAN EDITOR" rightTag="BLENDER 3D FIGHT" dark />
      <div style={{ position: 'absolute', top: 204, left: 44, width: 576 }}>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 44, fontWeight: 900, color: KAE_PALETTE.cream, textShadow: '0 6px 24px rgba(0,0,0,0.75)' }}>{headline}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
          <div style={{ backgroundColor: 'rgba(28,22,21,0.88)', border: `2px solid ${KAE_PALETTE.brassLight}`, borderRadius: 10, padding: '6px 16px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: KAE_PALETTE.brassLight }}>{leftFighter}</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: KAE_PALETTE.cream, alignSelf: 'center' }}>VS</div>
          <div style={{ backgroundColor: KAE_PALETTE.burgundy, border: `2px solid ${KAE_PALETTE.brassLight}`, borderRadius: 10, padding: '6px 16px', fontFamily: FONT_SERIF, fontSize: 16, fontWeight: 900, color: KAE_PALETTE.cream }}>{rightFighter}</div>
        </div>
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-12: 极简暖金指针倒流时钟 (Reclaimed Time Clock 03:45 -> 00:02)
 * ============================================================================ */
export const KAE12RewindClock: React.FC<{
  headline?: string;
  cardText?: string;
  showSafeZone?: boolean;
}> = ({ headline = '省下熬夜调动画的时间', cardText = '把体力活交给 AI', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 155 } });
  const rewind = interpolate(frame, [10, 82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const minAngle = interpolate(rewind, [0, 1], [1080, 12]);
  const hourAngle = interpolate(rewind, [0, 1], [90, 2]);
  const hrs = Math.max(0, Math.round(interpolate(rewind, [0, 0.85], [3, 0], { extrapolateRight: 'clamp' })));
  const mins = Math.round(interpolate(rewind, [0, 1], [45, 2]));

  return (
    <KaeStage bg="#F3EAE0" showSafeZone={showSafeZone}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(139,30,40,0.09) 1.3px, transparent 1.3px)', backgroundSize: '24px 24px' }} />
      <HeaderBar stepLabel="TIME RECLAIMED · AI EFFICIENCY" rightTag="03:45 → 00:02" />
      <div style={{ position: 'absolute', top: 224, left: 44, width: 576, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, opacity: enter, transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})` }}>
        <div style={{ width: 256, height: 256, borderRadius: '50%', backgroundColor: KAE_PALETTE.creamCard, border: `4px solid ${KAE_PALETTE.espresso}`, boxShadow: '0 24px 52px rgba(28,22,21,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="244" height="244" viewBox="0 0 244 244">
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              const r1 = i % 3 === 0 ? 94 : 102;
              return <line key={i} x1={122 + Math.sin(a) * r1} y1={122 - Math.cos(a) * r1} x2={122 + Math.sin(a) * 112} y2={122 - Math.cos(a) * 112} stroke={i % 3 === 0 ? KAE_PALETTE.burgundy : KAE_PALETTE.brass} strokeWidth={i % 3 === 0 ? 4 : 2} strokeLinecap="round" />;
            })}
            <circle cx="122" cy="122" r="82" fill="none" stroke="rgba(139,30,40,0.16)" strokeWidth="6" />
            <circle cx="122" cy="122" r="82" fill="none" stroke={KAE_PALETTE.burgundy} strokeWidth="6" strokeDasharray="515" strokeDashoffset={515 * rewind} transform="rotate(-90 122 122)" strokeLinecap="round" />
            <line x1="122" y1="122" x2="122" y2="68" stroke={KAE_PALETTE.espresso} strokeWidth="6" strokeLinecap="round" transform={`rotate(${hourAngle} 122 122)`} />
            <line x1="122" y1="122" x2="122" y2="42" stroke={KAE_PALETTE.burgundy} strokeWidth="4" strokeLinecap="round" transform={`rotate(${minAngle} 122 122)`} />
            <circle cx="122" cy="122" r="8" fill={KAE_PALETTE.brass} stroke={KAE_PALETTE.espresso} strokeWidth="2.5" />
          </svg>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 900, color: KAE_PALETTE.burgundy, letterSpacing: 4 }}>
            {String(hrs).padStart(2, '0')}:{String(mins).padStart(2, '0')} <span style={{ fontSize: 18, color: KAE_PALETTE.muted }}>{hrs > 0 ? 'AM' : 'MIN'}</span>
          </div>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: KAE_PALETTE.espresso, marginTop: 4 }}>{headline}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 48, top: 750, width: 280, backgroundColor: KAE_PALETTE.espresso, border: `1.5px solid ${KAE_PALETTE.brass}`, borderLeftWidth: 5, borderLeftColor: KAE_PALETTE.burgundy, borderRadius: 12, padding: '15px 18px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 800, color: KAE_PALETTE.brassLight, letterSpacing: 1.5 }}>AUTO KEYFRAMING</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 23, fontWeight: 900, color: KAE_PALETTE.cream, marginTop: 4 }}>{cardText}</div>
      </div>
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-13: 16:9 -> 9:16 3D 旋转变形画幅 + 飞入三卡筛选交互
 * ============================================================================ */
export const KAE13AspectMorphCards: React.FC<{
  pack1?: string;
  pack2?: string;
  pack3?: string;
  showSafeZone?: boolean;
}> = ({ pack1 = '100+ 动效三维库', pack2 = '竖屏剪辑 SKILL', pack3 = 'H3 本地工作流', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const morph = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 11.5, stiffness: 145 } });
  const skipT = spring({ frame: Math.max(0, frame - 84), fps, config: { damping: 11.5, stiffness: 155 } });
  const w = interpolate(morph, [0, 1], [230, 114]);
  const h = interpolate(morph, [0, 1], [126, 198]);
  const rotZ = interpolate(morph, [0, 1], [0, 360]);

  return (
    <KaeStage showSafeZone={showSafeZone}>
      <WarmStudioBackdrop />
      {frame < 56 ? (
        <div style={{ position: 'absolute', top: 186, left: 56, display: 'flex', alignItems: 'center', gap: 22 }}>
          <div style={{ width: w, height: h, borderRadius: 16, backgroundColor: morph > 0.45 ? 'rgba(139,30,40,0.94)' : 'rgba(28,22,21,0.88)', border: `3px solid ${KAE_PALETTE.brassLight}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(${rotZ}deg)` }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: KAE_PALETTE.cream }}>{morph > 0.45 ? '9:16' : '16:9'}</span>
            <span style={{ fontFamily: FONT_SANS, fontSize: 13, fontWeight: 800, color: KAE_PALETTE.brassLight, marginTop: 4 }}>{morph > 0.45 ? '竖屏稀缺' : '横版扎堆'}</span>
          </div>
          {morph > 0.35 && (
            <div style={{ opacity: morph }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 900, color: KAE_PALETTE.burgundy, letterSpacing: 2 }}>MOBILE NATIVE</div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: KAE_PALETTE.espresso }}>竖屏口播全方案</div>
            </div>
          )}
        </div>
      ) : (
        [
          { num: '01', name: pack1, x: 54, rot: -5, isStep1: false, isStep2: false },
          { num: '02', name: pack2, x: 258, rot: 1, isStep1: false, isStep2: true },
          { num: '03', name: pack3, x: 462, rot: 5, isStep1: true, isStep2: false },
        ].map((c, i) => {
          const p = spring({ frame: Math.max(0, frame - (56 + i * 7)), fps, config: { damping: 11, stiffness: 175 } });
          const flyX = c.isStep1 ? skipT * 360 : 0;
          const sc = c.isStep2 ? interpolate(skipT, [0, 1], [1, 1.24]) : 1;
          return (
            <div key={c.num} style={{ position: 'absolute', left: c.x + flyX, top: 180 + Math.sin(frame * 0.2 + i) * 5, width: 184, height: 116, borderRadius: 16, backgroundColor: c.isStep2 && skipT > 0.2 ? KAE_PALETTE.burgundy : 'rgba(28,22,21,0.92)', border: `2px solid ${KAE_PALETTE.brassLight}`, padding: '14px 16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: p * (c.isStep1 ? 1 - skipT : 1), transform: `rotate(${c.rot * (1 - (c.isStep2 ? skipT : 0))}deg) scale(${p * sc})`, zIndex: c.isStep2 ? 20 : 10 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 900, color: KAE_PALETTE.brassLight }}>{c.isStep2 && skipT > 0.2 ? '★ 直达 STEP 02' : `PACK ${c.num}`}</div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 19, fontWeight: 900, color: KAE_PALETTE.cream }}>{c.name}</div>
            </div>
          );
        })
      )}
    </KaeStage>
  );
};

/* ============================================================================
 * KAE-14: 暖调酒红 3D 机械三连键帽 + 胸口立体「竖屏」物理按压按键
 * ============================================================================ */
export const KAE14WarmKeycapsCTA: React.FC<{
  ctaPrompt?: string;
  keycapText?: string;
  showSafeZone?: boolean;
}> = ({ ctaPrompt = '评论区回复 · 领取全套竖屏方案', keycapText = '竖屏', showSafeZone = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 50) {
    return (
      <KaeStage bg="#F0E6D8" showSafeZone={showSafeZone}>
        <OffthreadVideo src={staticFile('kae-3d/3d_keycaps_warm.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <HeaderBar stepLabel="SAVE & BOOKMARK" rightTag="BLENDER 3D KEYCAPS" />
      </KaeStage>
    );
  }

  const lf = frame - 50;
  const pop = spring({ frame: lf, fps, config: { damping: 11.5, stiffness: 170 } });
  const pressFrame = 34;
  const isPressed = lf >= pressFrame && lf <= pressFrame + 12;
  const pressDepth = isPressed ? interpolate(lf, [pressFrame, pressFrame + 5, pressFrame + 12], [0, 14, 0]) : 0;
  const burst = interpolate(lf, [pressFrame + 2, pressFrame + 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const curX = interpolate(lf, [6, pressFrame], [580, 392], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const curY = interpolate(lf, [6, pressFrame], [960, 790], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });

  return (
    <KaeStage showSafeZone={showSafeZone}>
      <WarmStudioBackdrop />
      <div style={{ position: 'absolute', top: 695 + Math.sin(lf * 0.2) * 4, left: 0, width: 720, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: pop, transform: `scale(${interpolate(pop, [0, 1], [0.78, 1])})` }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: KAE_PALETTE.cream, backgroundColor: 'rgba(28,22,21,0.82)', border: '1px solid rgba(230,189,131,0.55)', borderRadius: 99, padding: '4px 16px', letterSpacing: 2 }}>
          {ctaPrompt}
        </div>
        <div style={{ position: 'relative', marginTop: 4 }}>
          {burst > 0.01 && burst < 0.99 && (
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 240 + burst * 200, height: 110 + burst * 140, transform: 'translate(-50%, -50%)', borderRadius: 99, border: `3px solid ${KAE_PALETTE.brassLight}`, opacity: 1 - burst, boxShadow: `0 0 36px ${KAE_PALETTE.brassLight}` }} />
          )}
          <div style={{ backgroundColor: KAE_PALETTE.burgundy, border: `3px solid ${KAE_PALETTE.brassLight}`, borderBottomWidth: Math.max(3, 14 - pressDepth), borderBottomColor: KAE_PALETTE.burgundyDeep, borderRadius: 20, padding: '16px 52px', transform: `translateY(${pressDepth}px)`, boxShadow: `0 ${20 - pressDepth}px 44px rgba(24,8,10,0.52)` }}>
            <span style={{ fontFamily: FONT_SERIF, fontSize: 52, fontWeight: 900, color: KAE_PALETTE.cream, letterSpacing: 10 }}>{keycapText}</span>
          </div>
        </div>
      </div>
      {lf >= 6 && (
        <div style={{ position: 'absolute', left: curX, top: curY + pressDepth * 0.7, transform: `scale(${isPressed ? 0.92 : 1.18})` }}>
          <svg width="34" height="42" viewBox="0 0 34 42">
            <path d="M3 2 L3 34 L11 26 L18 39 L23 36 L16 23 L28 23 Z" fill="#FFFFFF" stroke="#14100F" strokeWidth="2.8" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </KaeStage>
  );
};
