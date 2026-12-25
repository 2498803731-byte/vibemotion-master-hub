import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getBoilTransform } from './boil';
import { THEME } from './theme';

/**
 * 手绘弯曲连接箭头（#367588，stroke-dashoffset 逐笔绘出 + 6fps 微抖动）
 */
export const HandDrawnArrow: React.FC<{
  d: string;
  headPoints: string;
  delay?: number;
  duration?: number;
  color?: string;
  strokeWidth?: number;
  seed?: number;
}> = ({
  d,
  headPoints,
  delay = 0,
  duration = 16,
  color = THEME.primary,
  strokeWidth = 7,
  seed = 7,
}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headOpacity = interpolate(frame - delay, [duration * 0.72, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boil = getBoilTransform(frame, seed);

  if (draw <= 0.01) return null;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 60,
        transform: `translate(${boil.dx * 0.5}px, ${boil.dy * 0.5}px)`,
      }}
    >
      {/* Crisp white die-cut backing stroke so arrow stays legible over B-roll too */}
      <path
        d={d}
        fill="none"
        stroke={THEME.white}
        strokeWidth={strokeWidth + 9}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1000"
        strokeDashoffset={1000 * (1 - draw)}
      />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1000"
        strokeDashoffset={1000 * (1 - draw)}
      />
      <polyline
        points={headPoints}
        fill="none"
        stroke={THEME.white}
        strokeWidth={strokeWidth + 9}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={headOpacity}
      />
      <polyline
        points={headPoints}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={headOpacity}
      />
    </svg>
  );
};

/**
 * 手绘下划线（#367588）
 */
export const HandDrawnUnderline: React.FC<{
  width: number;
  delay?: number;
  color?: string;
}> = ({ width, delay = 8, color = THEME.primary }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame - delay, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={18}
      viewBox={`0 0 ${width} 18`}
      style={{ display: 'block', marginTop: 4, overflow: 'visible' }}
    >
      <path
        d={`M 4 12 Q ${width * 0.35} 3, ${width * 0.7} 10 T ${width - 4} 8`}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={width + 80}
        strokeDashoffset={(width + 80) * (1 - draw)}
      />
    </svg>
  );
};

/**
 * 画框右下角附属装饰：#367588 白边手绘四角星芒贴纸
 */
export const SparkleSticker: React.FC<{
  size?: number;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ size = 78, delay = 20, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 11, stiffness: 170 },
  });
  const spin = Math.sin(frame / 28) * 10;

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `scale(${pop}) rotate(${spin}deg)`,
        opacity: pop,
        filter: 'drop-shadow(0 6px 12px rgba(28,32,36,0.16))',
        ...style,
      }}
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        {/* White die-cut outer silhouette */}
        <path
          d="M50 4 C54 34, 66 46, 96 50 C66 54, 54 66, 50 96 C46 66, 34 54, 4 50 C34 46, 46 34, 50 4 Z"
          fill={THEME.white}
          stroke={THEME.white}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        {/* #367588 inner hand-drawn 4-point star */}
        <path
          d="M50 14 C53 38, 62 47, 86 50 C62 53, 53 62, 50 86 C47 62, 38 53, 14 50 C38 47, 47 38, 50 14 Z"
          fill={THEME.primary}
        />
        <circle cx="50" cy="50" r="6" fill={THEME.paper} />
      </svg>
    </div>
  );
};
