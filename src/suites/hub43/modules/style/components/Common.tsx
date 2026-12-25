import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const FONT_SANS =
  '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif';
export const FONT_SERIF =
  '"SimSun", "Songti SC", "Georgia", "Times New Roman", serif';
export const FONT_MONO =
  '"Cascadia Code", "Consolas", "Courier New", monospace';

/**
 * Clean chapter tag shown in the combined Showreel so the user can easily identify each MG style.
 */
export const ShowreelBadge: React.FC<{
  index: string;
  title: string;
  source: string;
  dark?: boolean;
}> = ({ index, title, source, dark = true }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [0, 14], [-18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 38,
        left: 38,
        right: 38,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 99,
        opacity,
        transform: `translateY(${y}px)`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '10px 22px',
          borderRadius: 999,
          background: dark ? 'rgba(10, 16, 28, 0.72)' : 'rgba(255, 255, 255, 0.85)',
          border: dark
            ? '1.5px solid rgba(255,255,255,0.22)'
            : '1.5px solid rgba(20,20,20,0.18)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 800,
            fontSize: 22,
            color: '#fff',
            background: '#2563EB',
            padding: '4px 12px',
            borderRadius: 999,
            letterSpacing: 1,
          }}
        >
          {index}
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 700,
            fontSize: 24,
            color: dark ? '#F8FAFC' : '#0F172A',
            letterSpacing: 0.5,
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 20,
          fontWeight: 600,
          color: dark ? 'rgba(226,232,240,0.85)' : 'rgba(30,41,59,0.85)',
          background: dark ? 'rgba(15,23,42,0.6)' : 'rgba(255,255,255,0.75)',
          padding: '8px 16px',
          borderRadius: 999,
          border: dark
            ? '1px solid rgba(255,255,255,0.14)'
            : '1px solid rgba(15,23,42,0.14)',
        }}
      >
        {source}
      </div>
    </div>
  );
};

/**
 * Stylized cutout talking-head portrait placeholder with studio lighting & subtle breathing.
 * Replace this component with your real keyed <Video> / <Img> footage in production!
 */
export const SpeakerCutout: React.FC<{
  width?: number;
  height?: number;
  outlineColor?: string;
  outlineWidth?: number;
  glow?: boolean;
  monochrome?: boolean;
  label?: string;
  style?: React.CSSProperties;
}> = ({
  width = 560,
  height = 700,
  outlineColor = 'rgba(255,255,255,0.9)',
  outlineWidth = 6,
  glow = true,
  monochrome = false,
  label = '口播人像区（可替换为抠像视频）',
  style,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame / 14) * 3.5;

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        transform: `translateY(${breathY}px)`,
        filter: monochrome
          ? 'grayscale(100%) contrast(1.15)'
          : glow
            ? `drop-shadow(0 0 18px ${outlineColor})`
            : 'drop-shadow(0 16px 32px rgba(0,0,0,0.45))',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 400 500"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="60%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE2CC" />
            <stop offset="100%" stopColor="#E6B89C" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#27272A" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>

        {/* Outer cutout stroke silhouette */}
        <g
          stroke={outlineColor}
          strokeWidth={outlineWidth * 2}
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M55,500 L72,360 C78,320 120,295 162,286 L168,245 C140,226 128,195 128,155 C128,88 158,48 200,48 C242,48 272,88 272,155 C272,195 260,226 232,245 L238,286 C280,295 322,320 328,360 L345,500 Z" />
        </g>

        {/* Hair Back */}
        <path
          d="M122,160 C118,82 154,44 200,44 C246,44 282,82 278,160 C276,225 266,275 256,310 L144,310 C134,275 124,225 122,160 Z"
          fill="url(#hairGrad)"
        />
        {/* Shoulders / Blazer */}
        <path
          d="M55,500 L72,360 C78,318 122,294 166,286 L234,286 C278,294 322,318 328,360 L345,500 Z"
          fill="url(#suitGrad)"
        />
        {/* Inner White Shirt V-Neck */}
        <path d="M162,286 L200,395 L238,286 Z" fill="#F1F5F9" />
        {/* Lapels */}
        <path
          d="M162,286 L132,332 L175,372 L200,395 Z"
          fill="#334155"
          opacity={0.7}
        />
        <path
          d="M238,286 L268,332 L225,372 L200,395 Z"
          fill="#334155"
          opacity={0.7}
        />
        {/* Neck */}
        <path
          d="M174,230 L226,230 L232,292 C210,308 190,308 168,292 Z"
          fill="url(#skinGrad)"
        />
        {/* Head */}
        <ellipse cx="200" cy="166" rx="58" ry="72" fill="url(#skinGrad)" />
        {/* Hair Front Bangs */}
        <path
          d="M138,148 C142,84 176,58 206,58 C240,58 262,92 262,150 C250,118 225,102 200,104 C172,106 150,124 138,148 Z"
          fill="url(#hairGrad)"
        />
        {/* Minimalist Eyes & Smile */}
        <circle cx="179" cy="164" r="4.5" fill="#1E293B" />
        <circle cx="221" cy="164" r="4.5" fill="#1E293B" />
        <path
          d="M185,196 Q200,208 215,196"
          stroke="#B45309"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Clip-on Lapel Mic */}
        <rect x="150" y="346" width="16" height="22" rx="4" fill="#38BDF8" />
        <circle cx="158" cy="353" r="3" fill="#0F172A" />
      </svg>

      {label && (
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(15, 23, 42, 0.78)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#E2E8F0',
            fontFamily: FONT_SANS,
            fontSize: 18,
            padding: '6px 16px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

/**
 * Circular Talking-Head Picture-in-Picture avatar used in science/business/editorial styles.
 */
export const CircularSpeakerPiP: React.FC<{
  size?: number;
  borderColor?: string;
  style?: React.CSSProperties;
}> = ({ size = 190, borderColor = '#FFFFFF', style }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 10) * 0.015;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        border: `5px solid ${borderColor}`,
        background: 'linear-gradient(145deg, #334155 0%, #1E293B 100%)',
        boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
        position: 'relative',
        transform: `scale(${pulse})`,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <SpeakerCutout
          width={size * 1.15}
          height={size * 1.45}
          outlineWidth={0}
          glow={false}
          label=""
        />
      </div>
    </div>
  );
};

/**
 * Subtle warm paper grain background for editorial/retro styles.
 */
export const PaperBackdrop: React.FC<{ tint?: string }> = ({
  tint = '#EAE5DC',
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: tint,
        backgroundImage: `
          radial-gradient(rgba(0,0,0,0.045) 1px, transparent 0),
          radial-gradient(rgba(0,0,0,0.03) 1px, transparent 0),
          linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.06) 100%)
        `,
        backgroundSize: '26px 26px, 41px 41px, 100% 100%',
        backgroundPosition: '0 0, 13px 13px, 0 0',
      }}
    />
  );
};

/**
 * Subtle animated dark grid background used in high-end tech & magazine templates.
 */
export const AnimatedDarkGrid: React.FC<{
  bg?: string;
  lineColor?: string;
  cellSize?: number;
}> = ({
  bg = '#070B14',
  lineColor = 'rgba(148, 163, 184, 0.14)',
  cellSize = 54,
}) => {
  const frame = useCurrentFrame();
  const offset = (frame * 0.6) % cellSize;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: bg,
        backgroundImage: `
          linear-gradient(to right, ${lineColor} 1px, transparent 1px),
          linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)
        `,
        backgroundSize: `${cellSize}px ${cellSize}px`,
        backgroundPosition: `0px ${offset}px`,
      }}
    />
  );
};
