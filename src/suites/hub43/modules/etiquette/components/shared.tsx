import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const CANVAS_W = 1080;
export const CANVAS_H = 1920;
export const LOGICAL_W = 720;
export const LOGICAL_H = 1280;
export const STAGE_SCALE = CANVAS_W / LOGICAL_W; // 1.5x

/**
 * Jianying / Douyin 9:16 Safe Zone in Logical 720x1280 coordinates
 * (1.5x => Top 228px, Bottom 396px, Left 60px, Right 144px)
 */
export const SAFE_ZONE = {
  top: 152,
  bottom: 264,
  left: 40,
  right: 96,
  width: LOGICAL_W - 40 - 96, // 584 logical (876px @ 1080p)
  height: LOGICAL_H - 152 - 264, // 864 logical (1296px @ 1920p)
} as const;

/**
 * Esther Hong Kong Business Etiquette Luxury Palette
 * Harmonized directly with her camel leather shirt, crimson scarf & gold gift box.
 */
export const PALETTE = {
  ivory: '#FAF5EE',
  paper: '#F3ECE1',
  paperWarm: '#EADFD0',
  espresso: '#1B1614',
  espressoDeep: '#120E0D',
  ink: '#241D1A',
  muted: '#6E625B',
  crimson: '#B82330',
  crimsonBright: '#D93442',
  crimsonSoft: 'rgba(184, 35, 48, 0.12)',
  gold: '#C9953E',
  goldLight: '#ECC87D',
  goldGlow: 'rgba(236, 200, 125, 0.38)',
  emerald: '#256958',
  emeraldLight: '#4CA790',
  emeraldSoft: 'rgba(37, 105, 88, 0.12)',
  white: '#FFFFFF',
  shadowCard: '0 14px 36px rgba(18, 14, 13, 0.24), 0 4px 12px rgba(18, 14, 13, 0.14)',
  shadowPaper: '0 10px 24px rgba(36, 29, 26, 0.14), 0 3px 8px rgba(36, 29, 26, 0.08)',
} as const;

export const FONT_SANS = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';
export const FONT_SERIF = '"Songti SC", "SimSun", "Georgia", "Noto Serif SC", serif';
export const FONT_MONO = '"Cascadia Code", "Consolas", "SFMono-Regular", monospace';

/** 6fps subtle stop-motion hand-crafted boil (from sticker-mg skill) */
export function getBoilTransform(frame: number, seed = 1) {
  const step = Math.floor(frame / 5);
  const dx = Math.sin(step * 12.9898 + seed * 78.233) * 1.1;
  const dy = Math.cos(step * 4.1414 + seed * 37.719) * 1.1;
  const dr = Math.sin(step * 7.31 + seed * 19.17) * 0.35;
  return { dx, dy, dr };
}

/** Smooth 1.5x VerticalStage wrapper with optional Jianying 9:16 Safe Zone guide */
export const VerticalStage: React.FC<{
  children: React.ReactNode;
  showSafeZone?: boolean;
}> = ({ children, showSafeZone = false }) => (
  <div
    style={{
      position: 'relative',
      width: CANVAS_W,
      height: CANVAS_H,
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: LOGICAL_W,
        height: LOGICAL_H,
        transform: `scale(${STAGE_SCALE})`,
        transformOrigin: 'top left',
        overflow: 'hidden',
      }}
    >
      {children}
      {showSafeZone && <SafeZoneOverlay />}
    </div>
  </div>
);

/** Animated highlighter marker sweep behind key editorial phrases (from vibe-mg-3d-studio) */
export const HighlighterSpan: React.FC<{
  children: React.ReactNode;
  startFrame: number;
  duration?: number;
  color?: string;
  textColor?: string;
}> = ({ children, startFrame, duration = 14, color = '#ECC87D', textColor }) => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [startFrame, startFrame + duration], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '0 6px',
        color: textColor,
        zIndex: 1,
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: 2,
          height: '44%',
          width: `${pct}%`,
          backgroundColor: color,
          borderRadius: 4,
          zIndex: -1,
          opacity: 0.78,
        }}
      />
      {children}
    </span>
  );
};

/** Hand-torn Washi Tape sticker (harmonized in champagne gold / crimson) */
export const WashiTape: React.FC<{
  width?: number;
  height?: number;
  rotate?: number;
  delay?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ width = 128, height = 28, rotate = -2.5, delay = 8, color = 'rgba(201, 149, 62, 0.72)', style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const press = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const y = interpolate(press, [0, 1], [-22, 0]);
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: color,
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 5px, transparent 5px, transparent 12px)',
        clipPath:
          'polygon(2% 0%, 98% 0%, 100% 18%, 97% 38%, 100% 60%, 97% 82%, 99% 100%, 2% 100%, 0% 80%, 3% 58%, 0% 36%, 3% 16%)',
        transform: `translateY(${y}px) rotate(${rotate}deg) scale(${interpolate(press, [0, 1], [1.08, 1])})`,
        opacity: press,
        boxShadow: '0 3px 8px rgba(18,14,13,0.16)',
        ...style,
      }}
    />
  );
};

/** Die-cut white-bordered paper sticker with spring pop & 6fps subtle boil */
export const DieCutSticker: React.FC<{
  children: React.ReactNode;
  variant?: 'ivory' | 'crimson' | 'emerald' | 'dark';
  rotate?: number;
  delay?: number;
  seed?: number;
  withTape?: boolean;
  padding?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  variant = 'ivory',
  rotate = -1.5,
  delay = 0,
  seed = 1,
  withTape = false,
  padding = '12px 18px',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 12, stiffness: 175 },
  });
  const boil = getBoilTransform(frame, seed);

  const bgMap = {
    ivory: PALETTE.ivory,
    crimson: PALETTE.crimson,
    emerald: PALETTE.emerald,
    dark: PALETTE.espresso,
  };
  const fgMap = {
    ivory: PALETTE.ink,
    crimson: PALETTE.white,
    emerald: PALETTE.white,
    dark: PALETTE.ivory,
  };

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        transform: `translate(${boil.dx}px, ${boil.dy}px) rotate(${rotate + boil.dr}deg) scale(${pop})`,
        opacity: interpolate(pop, [0, 0.25], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.white,
          padding: 6,
          borderRadius: 18,
          boxShadow: PALETTE.shadowCard,
        }}
      >
        <div
          style={{
            backgroundColor: bgMap[variant],
            color: fgMap[variant],
            padding,
            borderRadius: 13,
            border: variant === 'ivory' ? '1.5px solid rgba(201,149,62,0.35)' : 'none',
          }}
        >
          {children}
        </div>
      </div>
      {withTape && (
        <WashiTape
          width={98}
          height={22}
          rotate={2.2}
          delay={delay + 6}
          style={{ position: 'absolute', top: -11, left: '50%', marginLeft: -49 }}
        />
      )}
    </div>
  );
};

/** 4-point hand-drawn sparkle accent */
export const SparkleIcon: React.FC<{
  size?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ size = 34, color = PALETTE.gold, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 11, stiffness: 180 } });
  const pulse = 1 + Math.sin(frame / 10) * 0.08;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      style={{
        transform: `scale(${pop * pulse}) rotate(${Math.sin(frame / 16) * 8}deg)`,
        opacity: pop,
        filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.22))',
        ...style,
      }}
    >
      <path
        d="M32 4 C34 22 42 30 60 32 C42 34 34 42 32 60 C30 42 22 34 4 32 C22 30 30 22 32 4 Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Preview-only Jianying / Douyin 9:16 Safe Zone Overlay */
export const SafeZoneOverlay: React.FC = () => {
  const { top, bottom, left, right } = SAFE_ZONE;
  const dangerBg = 'rgba(255, 59, 92, 0.14)';
  const guideStroke = '#00F0FF';

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 999, fontFamily: FONT_SANS }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: top, backgroundColor: dangerBg }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: bottom, backgroundColor: dangerBg }} />
      <div style={{ position: 'absolute', top, bottom, left: 0, width: left, backgroundColor: dangerBg }} />
      <div style={{ position: 'absolute', top, bottom, right: 0, width: right, backgroundColor: dangerBg }} />
      <div
        style={{
          position: 'absolute',
          top,
          bottom,
          left,
          right,
          border: `2px dashed ${guideStroke}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: 'rgba(0,18,28,0.8)',
            border: `1px solid ${guideStroke}`,
            color: guideStroke,
            fontSize: 12,
            fontWeight: 700,
            fontFamily: FONT_MONO,
            padding: '2px 8px',
            borderRadius: 4,
          }}
        >
          剪映 9:16 安全区 (876×1296)
        </div>
      </div>
    </div>
  );
};
