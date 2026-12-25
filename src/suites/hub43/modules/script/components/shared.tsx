import React from 'react';
import { interpolate, spring } from 'remotion';

// True Full-HD 9:16 Short-Video Canvas (Douyin / Reels / Shorts / Jianying)
export const CANVAS_W = 1080;
export const CANVAS_H = 1920;
export const LOGICAL_W = 720;
export const LOGICAL_H = 1280;
export const STAGE_SCALE = CANVAS_W / LOGICAL_W; // 1.5x crisp vector scale
export const FPS = 30;

// Jianying / Douyin 9:16 Safe Zone in Logical 720x1280 coordinates
// (Multiply by 1.5 for 1080x1920 pixels: Top 228px, Bottom 396px, Left 60px, Right 144px)
export const SAFE_ZONE = {
  top: 152,
  bottom: 264,
  left: 40,
  right: 96,
  width: LOGICAL_W - 40 - 96, // 584px logical (876px @ 1080p)
  height: LOGICAL_H - 152 - 264, // 864px logical (1296px @ 1920p)
  centerY: 152 + (LOGICAL_H - 152 - 264) / 2, // 584px (45.6% from top!)
} as const;

export const FONT_SANS = '"PingFang SC", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';
export const FONT_SERIF = '"Georgia", "Noto Serif SC", "Songti SC", serif';
export const FONT_MONO = '"Consolas", "JetBrains Mono", "SFMono-Regular", monospace';

/**
 * Scales a 720x1280 logical 9:16 composition cleanly to 1080x1920 crisp vector pixels,
 * and optionally renders the Jianying / Douyin 9:16 Safe-Zone guide overlay on top.
 */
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

/**
 * Authentic Jianying (剪映) / Douyin 9:16 Short-Video Platform Safe Zone Guide Overlay.
 * Drawn in logical 720x1280 coordinates (scales 1.5x to 1080x1920).
 */
export const SafeZoneOverlay: React.FC = () => {
  const { top, bottom, left, right } = SAFE_ZONE;
  const dangerBg = 'rgba(255, 59, 92, 0.14)';
  const guideStroke = '#00F0FF';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 999,
        fontFamily: FONT_SANS,
      }}
    >
      {/* Dimmed unsafe margins (Top, Bottom, Left, Right) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: top, backgroundColor: dangerBg }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: bottom, backgroundColor: dangerBg }} />
      <div style={{ position: 'absolute', top, bottom, left: 0, width: left, backgroundColor: dangerBg }} />
      <div style={{ position: 'absolute', top, bottom, right: 0, width: right, backgroundColor: dangerBg }} />

      {/* Dashed Safe Zone Border Box */}
      <div
        style={{
          position: 'absolute',
          top,
          bottom,
          left,
          right,
          border: `2px dashed ${guideStroke}`,
          boxShadow: '0 0 0 1px rgba(0,0,0,0.45)',
        }}
      >
        {/* Top-left safe-zone pill tag */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: 'rgba(0, 18, 28, 0.78)',
            border: `1px solid ${guideStroke}`,
            color: guideStroke,
            fontSize: 13,
            fontWeight: 700,
            fontFamily: FONT_MONO,
            padding: '3px 9px',
            borderRadius: 5,
          }}
        >
          剪映 9:16 安全区 (876×1296)
        </div>

        {/* Center Crosshair */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: 22, height: 1.5, backgroundColor: 'rgba(0,240,255,0.45)', transform: 'translate(-50%, -50%)' }} />
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: 1.5, height: 22, backgroundColor: 'rgba(0,240,255,0.45)', transform: 'translate(-50%, -50%)' }} />
      </div>

      {/* Top Platform Header Ghost (状态栏 + 推荐/关注) */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 24,
          color: 'rgba(255,255,255,0.65)',
          fontSize: 18,
          fontWeight: 700,
          textShadow: '0 1px 4px rgba(0,0,0,0.7)',
        }}
      >
        <span style={{ opacity: 0.6 }}>关注</span>
        <span style={{ borderBottom: '2.5px solid #FFF', paddingBottom: 3 }}>推荐</span>
        <span style={{ opacity: 0.6 }}>同城</span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: top - 24,
          left: left + 6,
          fontSize: 12,
          color: 'rgba(255, 130, 150, 0.95)',
          fontWeight: 700,
          textShadow: '0 1px 3px rgba(0,0,0,0.8)',
        }}
      >
        ▲ 顶栏避让区 (228px)
      </div>

      {/* Right Platform Action Bar Ghost (头像 / 点赞 / 评论 / 收藏 / 转发) */}
      <div
        style={{
          position: 'absolute',
          right: 20,
          bottom: 278,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
          opacity: 0.72,
        }}
      >
        {['头像', '赞', '评', '藏', '转'].map((lbl, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div
              style={{
                width: idx === 0 ? 52 : 42,
                height: idx === 0 ? 52 : 42,
                borderRadius: '50%',
                border: '2px dashed rgba(255,255,255,0.85)',
                backgroundColor: 'rgba(0,0,0,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFF',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {lbl}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Platform Caption + Nav Ghost */}
      <div
        style={{
          position: 'absolute',
          left: left,
          right: right + 16,
          bottom: 92,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          opacity: 0.75,
        }}
      >
        <div style={{ fontSize: 12, color: 'rgba(255, 130, 150, 0.95)', fontWeight: 700, textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
          ▼ 底部文案 / 账号 / 进度条避让区 (396px)
        </div>
        <div style={{ width: '48%', height: 18, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.35)' }} />
        <div style={{ width: '88%', height: 14, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.24)' }} />
        <div style={{ width: '68%', height: 14, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.20)' }} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 64,
          borderTop: '1px solid rgba(255,255,255,0.25)',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          color: 'rgba(255,255,255,0.55)',
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        <span>首页</span>
        <span>朋友</span>
        <span>+</span>
        <span>消息</span>
        <span>我</span>
      </div>
    </div>
  );
};

export const DotPaperBackground: React.FC<{
  bg?: string;
  dotColor?: string;
  spacing?: number;
}> = ({ bg = '#ECEBE6', dotColor = 'rgba(40, 40, 38, 0.16)', spacing = 24 }) => (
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

export const GridPaperBackground: React.FC<{
  bg?: string;
  lineColor?: string;
  size?: number;
}> = ({ bg = '#F2F1EC', lineColor = 'rgba(30, 30, 28, 0.075)', size = 36 }) => (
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

export const CropMarks: React.FC<{
  color?: string;
  size?: number;
  opacity?: number;
}> = ({ color = 'rgba(30,30,28,0.32)', size = 18, opacity = 1 }) => {
  const { top, bottom, left, right } = SAFE_ZONE;
  const corner = (style: React.CSSProperties) => (
    <div style={{ position: 'absolute', width: size, height: size, opacity, ...style }} />
  );
  return (
    <>
      {corner({ top: top + 6, left: left + 6, borderTop: `1.5px solid ${color}`, borderLeft: `1.5px solid ${color}` })}
      {corner({ top: top + 6, right: right + 6, borderTop: `1.5px solid ${color}`, borderRight: `1.5px solid ${color}` })}
      {corner({ bottom: bottom + 6, left: left + 6, borderBottom: `1.5px solid ${color}`, borderLeft: `1.5px solid ${color}` })}
      {corner({ bottom: bottom + 6, right: right + 6, borderBottom: `1.5px solid ${color}`, borderRight: `1.5px solid ${color}` })}
    </>
  );
};

export const HighlighterSpan: React.FC<{
  children: React.ReactNode;
  progress: number;
  color?: string;
}> = ({ children, progress, color = '#F7DF4B' }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 6px' }}>
      <span
        style={{
          position: 'absolute',
          left: 0,
          bottom: 2,
          height: '86%',
          width: `${clamped * 100}%`,
          backgroundColor: color,
          zIndex: 0,
          borderRadius: 3,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
};

export const WaveformBars: React.FC<{
  frame: number;
  count?: number;
  width?: number;
  height?: number;
  color?: string;
  playheadProgress?: number;
}> = ({ frame, count = 44, width = 460, height = 64, color = '#C84B31', playheadProgress }) => {
  const barW = Math.max(3, width / count - 3);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {Array.from({ length: count }).map((_, i) => {
        const seed = Math.sin(i * 1.9 + 0.4) * 0.5 + Math.cos(i * 0.7) * 0.5;
        const anim = Math.sin(frame * 0.18 + i * 0.45) * 0.22;
        const env = Math.sin((i / (count - 1)) * Math.PI);
        const amp = Math.max(0.12, Math.min(1, (Math.abs(seed) * 0.72 + 0.25 + anim) * (0.45 + 0.65 * env)));
        const h = amp * (height - 8);
        const x = (i / count) * width;
        const y = (height - h) / 2;
        const passed = playheadProgress !== undefined ? i / count <= playheadProgress : true;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barW}
            height={h}
            rx={barW / 2}
            fill={color}
            opacity={passed ? 0.95 : 0.28}
          />
        );
      })}
      {playheadProgress !== undefined && (
        <line
          x1={playheadProgress * width}
          y1={0}
          x2={playheadProgress * width}
          y2={height}
          stroke="#1C1D21"
          strokeWidth={2}
        />
      )}
    </svg>
  );
};

export const easeSpring = (frame: number, fps = FPS, delay = 0, damping = 16, stiffness = 135) =>
  spring({ frame: Math.max(0, frame - delay), fps, config: { damping, stiffness } });

export const clampInterp = (
  value: number,
  input: [number, number],
  output: [number, number]
) => interpolate(value, input, output, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
