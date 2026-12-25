import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';

export const FONT_SANS =
  '"Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, -apple-system, sans-serif';
export const FONT_SERIF =
  '"Georgia", "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif';
export const FONT_MONO =
  '"JetBrains Mono", "Fira Code", "Cascadia Code", "Consolas", monospace';

// Portrait logical 720x1280 Jianying / Douyin Safe Zone
export const PORTRAIT_SAFE = {
  width: 720,
  height: 1280,
  top: 152,
  bottom: 264,
  left: 40,
  right: 96,
  safeW: 584,
  safeH: 864,
};

export const LANDSCAPE_SAFE = {
  width: 1280,
  height: 720,
  padX: 64,
  padY: 44,
};

export const LandscapeStage: React.FC<{
  background?: string;
  showSafeZone?: boolean;
  children: React.ReactNode;
}> = ({ background = '#07090f', showSafeZone = false, children }) => {
  const { width, height } = useVideoConfig();
  const scaleX = width / LANDSCAPE_SAFE.width;
  const scaleY = height / LANDSCAPE_SAFE.height;

  return (
    <AbsoluteFill style={{ background, overflow: 'hidden', fontFamily: FONT_SANS }}>
      <div
        style={{
          width: LANDSCAPE_SAFE.width,
          height: LANDSCAPE_SAFE.height,
          transform: `scale(${scaleX}, ${scaleY})`,
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
        {showSafeZone && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 999,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: LANDSCAPE_SAFE.padX,
                top: LANDSCAPE_SAFE.padY,
                right: LANDSCAPE_SAFE.padX,
                bottom: LANDSCAPE_SAFE.padY,
                border: '1.5px dashed rgba(56, 189, 248, 0.75)',
                borderRadius: 8,
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  left: 10,
                  fontSize: 12,
                  fontFamily: FONT_MONO,
                  color: '#38bdf8',
                  background: 'rgba(7,9,15,0.75)',
                  padding: '2px 6px',
                  borderRadius: 4,
                }}
              >
                16:9 TITLE SAFE (90%)
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const PortraitStage: React.FC<{
  background?: string;
  showSafeZone?: boolean;
  children: React.ReactNode;
}> = ({ background = '#07090f', showSafeZone = false, children }) => {
  const { width, height } = useVideoConfig();
  const scaleX = width / PORTRAIT_SAFE.width;
  const scaleY = height / PORTRAIT_SAFE.height;

  return (
    <AbsoluteFill style={{ background, overflow: 'hidden', fontFamily: FONT_SANS }}>
      <div
        style={{
          width: PORTRAIT_SAFE.width,
          height: PORTRAIT_SAFE.height,
          transform: `scale(${scaleX}, ${scaleY})`,
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
        {showSafeZone && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 999,
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: PORTRAIT_SAFE.top, background: 'rgba(244, 63, 94, 0.16)', borderBottom: '1px dashed rgba(244, 63, 94, 0.7)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: PORTRAIT_SAFE.bottom, background: 'rgba(244, 63, 94, 0.16)', borderTop: '1px dashed rgba(244, 63, 94, 0.7)' }} />
            <div style={{ position: 'absolute', top: PORTRAIT_SAFE.top, bottom: PORTRAIT_SAFE.bottom, right: 0, width: PORTRAIT_SAFE.right, background: 'rgba(245, 158, 11, 0.14)', borderLeft: '1px dashed rgba(245, 158, 11, 0.7)' }} />
            <div style={{ position: 'absolute', top: PORTRAIT_SAFE.top, bottom: PORTRAIT_SAFE.bottom, left: 0, width: PORTRAIT_SAFE.left, background: 'rgba(245, 158, 11, 0.10)', borderRight: '1px dashed rgba(245, 158, 11, 0.5)' }} />
            <div
              style={{
                position: 'absolute',
                left: PORTRAIT_SAFE.left,
                top: PORTRAIT_SAFE.top,
                width: PORTRAIT_SAFE.safeW,
                height: PORTRAIT_SAFE.safeH,
                border: '1.5px solid rgba(52, 211, 153, 0.8)',
                borderRadius: 6,
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 8,
                  left: 10,
                  fontSize: 12,
                  fontFamily: FONT_MONO,
                  color: '#34d399',
                  background: 'rgba(7,9,15,0.82)',
                  padding: '2px 8px',
                  borderRadius: 4,
                }}
              >
                剪映 / 抖音 9:16 核心安全区 (584×864)
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
