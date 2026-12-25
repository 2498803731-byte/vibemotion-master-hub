import React from 'react';
import { interpolate, spring } from 'remotion';

export type AspectMode = '9:16' | '16:9';

export const FPS = 30;
export const STAGE_SCALE = 1.5;

export const ASPECT_CONFIG = {
  '9:16': {
    canvasW: 1080,
    canvasH: 1920,
    logicalW: 720,
    logicalH: 1280,
    folder: '9x16',
  },
  '16:9': {
    canvasW: 1920,
    canvasH: 1080,
    logicalW: 1280,
    logicalH: 720,
    folder: '16x9',
  },
} as const;

// Jianying / Douyin 9:16 Safe Zone in Logical 720x1280 coordinates
export const SAFE_ZONE_9X16 = {
  top: 152,
  bottom: 264,
  left: 40,
  right: 96,
  width: 720 - 40 - 96, // 584px logical (876px @ 1080p)
  height: 1280 - 152 - 264, // 864px logical (1296px @ 1920p)
  centerY: 152 + (1280 - 152 - 264) / 2,
} as const;

export const SAFE_ZONE_16X9 = {
  top: 44,
  bottom: 44,
  left: 64,
  right: 64,
  width: 1280 - 128,
  height: 720 - 88,
  centerY: 360,
} as const;

export const getSafeZone = (aspect: AspectMode) =>
  aspect === '9:16' ? SAFE_ZONE_9X16 : SAFE_ZONE_16X9;

export const FONT_SANS =
  '"PingFang SC", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';
export const FONT_SERIF = '"Georgia", "Noto Serif SC", "Songti SC", serif';
export const FONT_MONO = '"Consolas", "JetBrains Mono", "SFMono-Regular", monospace';

export const easeSpring = (frame: number, fps = FPS, delay = 0, damping = 15, stiffness = 140) =>
  spring({ frame: Math.max(0, frame - delay), fps, config: { damping, stiffness } });

export const clampInterp = (value: number, input: [number, number], output: [number, number]) =>
  interpolate(value, input, output, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/**
 * Dual-aspect vector stage: renders crisp 1.5x scaled layouts for both
 * 9:16 (720x1280 -> 1080x1920) and 16:9 (1280x720 -> 1920x1080).
 */
export const AdaptiveStage: React.FC<{
  aspect: AspectMode;
  showSafeZone?: boolean;
  children: React.ReactNode;
}> = ({ aspect, showSafeZone = false, children }) => {
  const cfg = ASPECT_CONFIG[aspect];
  return (
    <div
      style={{
        position: 'relative',
        width: cfg.canvasW,
        height: cfg.canvasH,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: cfg.logicalW,
          height: cfg.logicalH,
          transform: `scale(${STAGE_SCALE})`,
          transformOrigin: 'top left',
          overflow: 'hidden',
        }}
      >
        {children}
        {showSafeZone &&
          (aspect === '9:16' ? <SafeZoneOverlay9x16 /> : <SafeZoneOverlay16x9 />)}
      </div>
    </div>
  );
};

export const SafeZoneOverlay9x16: React.FC = () => {
  const { top, bottom, left, right } = SAFE_ZONE_9X16;
  const dangerBg = 'rgba(255, 59, 92, 0.14)';
  const stroke = '#00F0FF';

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
          border: `2px dashed ${stroke}`,
          boxShadow: '0 0 0 1px rgba(0,0,0,0.4)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: 'rgba(0, 18, 28, 0.8)',
            border: `1px solid ${stroke}`,
            color: stroke,
            fontSize: 12.5,
            fontWeight: 700,
            fontFamily: FONT_MONO,
            padding: '3px 9px',
            borderRadius: 5,
          }}
        >
          剪映 9:16 安全区 (876×1296)
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 18,
          bottom: 278,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          opacity: 0.7,
        }}
      >
        {['头像', '赞', '评', '藏', '转'].map((lbl, idx) => (
          <div
            key={idx}
            style={{
              width: idx === 0 ? 48 : 40,
              height: idx === 0 ? 48 : 40,
              borderRadius: '50%',
              border: '2px dashed rgba(255,255,255,0.85)',
              backgroundColor: 'rgba(0,0,0,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {lbl}
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left,
          right: right + 16,
          bottom: 88,
          fontSize: 12,
          color: 'rgba(255, 130, 150, 0.95)',
          fontWeight: 700,
          textShadow: '0 1px 3px rgba(0,0,0,0.85)',
        }}
      >
        ▼ 底部文案 / 账号 / 进度条避让区 (396px)
      </div>
    </div>
  );
};

export const SafeZoneOverlay16x9: React.FC = () => {
  const { top, bottom, left, right } = SAFE_ZONE_16X9;
  const stroke = '#B8E858';
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 999, fontFamily: FONT_MONO }}>
      <div
        style={{
          position: 'absolute',
          top,
          bottom,
          left,
          right,
          border: `1.5px dashed ${stroke}`,
          boxShadow: '0 0 0 1px rgba(0,0,0,0.35)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 10,
            backgroundColor: 'rgba(14, 18, 22, 0.78)',
            border: `1px solid ${stroke}`,
            color: stroke,
            fontSize: 12,
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: 5,
          }}
        >
          16:9 横屏字幕/标题安全区 (1920×1080)
        </div>
      </div>
    </div>
  );
};

/**
 * Signature pixelated OS pointer hand from '万物皆可vibe: 被Ai真实了!'
 */
export const PixelHandCursor: React.FC<{
  x: number;
  y: number;
  scale?: number;
  clicking?: boolean;
  rotate?: number;
}> = ({ x, y, scale = 1, clicking = false, rotate = 0 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-22%, -8%) scale(${scale * (clicking ? 0.88 : 1)}) rotate(${rotate}deg)`,
      transformOrigin: 'top left',
      filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.28))',
      zIndex: 120,
      pointerEvents: 'none',
    }}
  >
    <svg width="64" height="72" viewBox="0 0 16 18" shapeRendering="crispEdges">
      {/* Black pixel outline */}
      <path
        d="M5 0h2v6h2v1h2v1h2v1h1v5h-1v2h-1v2H5v-2H4v-2H3v-2H2v-2H1V8h3V7h1V0z"
        fill="#111318"
      />
      {/* White pixel fill */}
      <path
        d="M6 1h1v7h1V7h1v2h1V8h1v2h1V9h1v5h-1v2h-1v1H6v-1H5v-2H4v-2H3v-1H2V9h2v1h1v1h1V1z"
        fill="#F8F9FB"
      />
      {/* Subtle shading */}
      <rect x="6" y="15" width="5" height="1" fill="#D4D8E2" />
      <rect x="8" y="9" width="1" height="3" fill="#232732" />
      <rect x="10" y="9" width="1" height="3" fill="#232732" />
    </svg>
    {clicking && (
      <div
        style={{
          position: 'absolute',
          left: 10,
          top: -8,
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '3px solid #B8E858',
          opacity: 0.9,
        }}
      />
    )}
  </div>
);

export const GridDraftingBackground: React.FC<{
  bg?: string;
  lineColor?: string;
  size?: number;
}> = ({ bg = '#F3F4F6', lineColor = 'rgba(28, 34, 48, 0.085)', size = 32 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: bg,
      backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
      backgroundSize: `${size}px ${size}px`,
    }}
  />
);

export const DotPaperBackground: React.FC<{
  bg?: string;
  dotColor?: string;
  spacing?: number;
}> = ({ bg = '#F0F1EE', dotColor = 'rgba(28, 32, 42, 0.16)', spacing = 22 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: bg,
      backgroundImage: `radial-gradient(${dotColor} 1.3px, transparent 1.3px)`,
      backgroundSize: `${spacing}px ${spacing}px`,
    }}
  />
);

export const WindowBlindShadowOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => (
  <div
    style={{
      position: 'absolute',
      inset: -120,
      backgroundImage: `repeating-linear-gradient(-28deg, rgba(16, 20, 32, ${opacity}) 0px, rgba(16, 20, 32, ${opacity}) 34px, transparent 34px, transparent 84px)`,
      pointerEvents: 'none',
    }}
  />
);
