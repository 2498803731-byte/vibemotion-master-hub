import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  AdaptiveStage,
  AspectMode,
  ASPECT_CONFIG,
  clampInterp,
  easeSpring,
  FONT_MONO,
  FONT_SANS,
  getSafeZone,
  GridDraftingBackground,
  PixelHandCursor,
} from '../components/shared';

export const mg01Schema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  showSafeZone: z.boolean().default(false),
  beforeWord: z.string().default('render'),
  afterWord: z.string().default('渲染'),
  prefixLabel: z.string().default('现如今，不用'),
  recBadge: z.string().default('REC 05'),
  fpsBadge: z.string().default('24 FPS · STORYBOARD'),
  accentLime: z.string().default('#B8E858'),
});

export type MG01Props = z.infer<typeof mg01Schema>;

export const mg01DefaultProps: MG01Props = {
  aspect: '9:16',
  showSafeZone: false,
  beforeWord: 'render',
  afterWord: '渲染',
  prefixLabel: '现如今，不用',
  recBadge: 'REC 05',
  fpsBadge: '24 FPS · STORYBOARD',
  accentLime: '#B8E858',
};

export const MG01BlueprintCursorSwap: React.FC<MG01Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = props.aspect === '9:16';
  const dim = ASPECT_CONFIG[props.aspect];
  const sz = getSafeZone(props.aspect);

  // Phase 1 (0..42): 3D extruded "render" word lands on architectural drafting desk
  const enter = easeSpring(frame, fps, 4, 15, 130);
  // Phase 2 (32..68): Pixel hand cursor drags a bright lime-green selection box around the word
  const boxDrag = clampInterp(frame, [34, 68], [0, 1]);
  // Phase 3 (74..105): Click + snap swap to Chinese word ("渲染") with spring pop
  const swapped = frame >= 76;
  const swapPop = easeSpring(frame, fps, 76, 11, 180);
  const clicking = (frame >= 32 && frame <= 37) || (frame >= 74 && frame <= 80);

  // Layout anchor coordinates inside safe zone
  const centerX = sz.left + sz.width / 2;
  const centerY = isV ? sz.centerY - 24 : sz.centerY + 8;
  const boxW = isV ? 460 : 540;
  const boxH = isV ? 196 : 210;
  const boxLeft = centerX - boxW / 2;
  const boxTop = centerY - boxH / 2;

  // Cursor path: approaches top-left -> drags to bottom-right -> clicks center -> parks
  let curX = boxLeft - 90;
  let curY = boxTop - 60;
  if (frame < 34) {
    const t = easeSpring(frame, fps, 10, 16, 120);
    curX = clampInterp(t, [0, 1], [centerX + 260, boxLeft + 6]);
    curY = clampInterp(t, [0, 1], [centerY + 260, boxTop + 6]);
  } else if (frame <= 70) {
    curX = boxLeft + 6 + boxDrag * (boxW - 12);
    curY = boxTop + 6 + boxDrag * (boxH - 12);
  } else {
    const t = easeSpring(frame, fps, 70, 14, 140);
    curX = clampInterp(t, [0, 1], [boxLeft + boxW - 6, centerX + 110]);
    curY = clampInterp(t, [0, 1], [boxTop + boxH - 6, centerY + 46]);
  }

  // Filmstrip horizontal drift
  const filmOffset = -frame * 1.6;

  return (
    <AdaptiveStage aspect={props.aspect as AspectMode} showSafeZone={props.showSafeZone}>
      <GridDraftingBackground bg="#F4F5F7" lineColor="rgba(22, 28, 42, 0.08)" size={32} />

      {/* Subtle architectural vignette & paper grain border */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 44%, transparent 45%, rgba(18, 22, 34, 0.09) 100%)',
        }}
      />

      {/* Top/Bottom Decorative 35mm Film Strip Edges */}
      <div
        style={{
          position: 'absolute',
          top: isV ? sz.top - 58 : 22,
          left: -120 + filmOffset,
          width: dim.logicalW + 520,
          height: 44,
          backgroundColor: '#161920',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '0 16px',
          opacity: 0.9,
          transform: isV ? 'rotate(-2.2deg)' : 'rotate(-1.2deg)',
        }}
      >
        {Array.from({ length: 42 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 24,
              height: 15,
              borderRadius: 3,
              backgroundColor: i % 5 === 0 ? props.accentLime : '#F4F5F7',
              flexShrink: 0,
              opacity: i % 5 === 0 ? 0.95 : 0.78,
            }}
          />
        ))}
      </div>

      {/* Top HUD Metadata inside safe zone */}
      <div
        style={{
          position: 'absolute',
          top: sz.top + 18,
          left: sz.left + 8,
          right: sz.right + 8,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT_MONO,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: '#151821',
            color: '#F8F9FB',
            padding: '6px 14px',
            borderRadius: 99,
            fontSize: 13.5,
            fontWeight: 700,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: frame % 24 < 12 ? '#FF4655' : '#7A1F28',
            }}
          />
          {props.recBadge}
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#4E5668',
            letterSpacing: 1.2,
          }}
        >
          {props.fpsBadge}
        </div>
      </div>

      {/* Decorative Drafting Compass Circle & Crosshairs */}
      <svg
        width={dim.logicalW}
        height={dim.logicalH}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <circle
          cx={centerX}
          cy={centerY}
          r={isV ? 215 : 230}
          fill="none"
          stroke="rgba(25, 30, 44, 0.14)"
          strokeWidth={1.5}
          strokeDasharray="6 8"
        />
        <line
          x1={sz.left + 12}
          y1={centerY}
          x2={dim.logicalW - sz.right - 12}
          y2={centerY}
          stroke="rgba(25, 30, 44, 0.12)"
          strokeWidth={1}
        />
        <line
          x1={centerX}
          y1={sz.top + 70}
          x2={centerX}
          y2={dim.logicalH - sz.bottom - 70}
          stroke="rgba(25, 30, 44, 0.12)"
          strokeWidth={1}
        />
      </svg>

      {/* Prefix pill above the hero word */}
      <div
        style={{
          position: 'absolute',
          left: centerX,
          top: boxTop - 68,
          transform: `translateX(-50%) scale(${0.85 + 0.15 * enter})`,
          opacity: enter,
          backgroundColor: '#141720',
          color: '#FFFFFF',
          padding: '9px 22px',
          borderRadius: 10,
          fontFamily: FONT_SANS,
          fontSize: isV ? 24 : 26,
          fontWeight: 800,
          letterSpacing: 2,
          boxShadow: '0 10px 24px rgba(15, 18, 28, 0.16)',
          whiteSpace: 'nowrap',
        }}
      >
        {props.prefixLabel}
      </div>

      {/* Lime-green Rubber-band Selection Box dragged by Pixel Cursor */}
      {boxDrag > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: boxLeft,
            top: boxTop,
            width: Math.max(12, boxW * boxDrag),
            height: Math.max(12, boxH * boxDrag),
            backgroundColor: swapped ? props.accentLime : `${props.accentLime}44`,
            border: `3px solid ${swapped ? '#141720' : '#79B024'}`,
            borderRadius: swapped ? 16 : 4,
            boxShadow: swapped
              ? '10px 10px 0px #141720, 0 24px 48px rgba(0,0,0,0.16)'
              : 'none',
            transition: 'background-color 0.08s',
          }}
        >
          {/* 4 Vector Resize Corner Handles */}
          {[
            { top: -6, left: -6 },
            { top: -6, right: -6 },
            { bottom: -6, left: -6 },
            { bottom: -6, right: -6 },
          ].map((pos, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: 11,
                height: 11,
                backgroundColor: '#FFFFFF',
                border: '2.5px solid #141720',
                ...pos,
              }}
            />
          ))}
          {/* Live pixel dimension readout badge */}
          <div
            style={{
              position: 'absolute',
              right: 8,
              top: -28,
              backgroundColor: '#141720',
              color: props.accentLime,
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: 4,
            }}
          >
            {Math.round(boxW * boxDrag)} × {Math.round(boxH * boxDrag)} px
          </div>
        </div>
      )}

      {/* Hero Extruded Word: 'render' -> snaps to '渲染' */}
      <div
        style={{
          position: 'absolute',
          left: centerX,
          top: centerY,
          transform: `translate(-50%, -50%) scale(${swapped ? 0.86 + 0.16 * swapPop : 0.85 + 0.15 * enter})`,
          fontFamily: swapped ? FONT_SANS : FONT_MONO,
          fontSize: swapped ? (isV ? 116 : 128) : isV ? 98 : 114,
          fontWeight: 900,
          color: '#12151C',
          letterSpacing: swapped ? 12 : -3,
          textShadow: swapped
            ? '0 6px 0 rgba(255,255,255,0.45)'
            : '4px 4px 0 #D2D6E0, 8px 8px 0 #1B1F2A',
          whiteSpace: 'nowrap',
          userSelect: 'none',
        }}
      >
        {swapped ? props.afterWord : props.beforeWord}
      </div>

      {/* Bottom Drafting Spec Bar inside safe zone */}
      <div
        style={{
          position: 'absolute',
          bottom: sz.bottom + 20,
          left: sz.left + 8,
          right: sz.right + 8,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1.5px solid rgba(20, 24, 34, 0.18)',
          paddingTop: 12,
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          color: '#4A5264',
        }}
      >
        <span>GRID: 32px · SNAP: ON</span>
        <span style={{ color: '#141720', fontWeight: 800 }}>
          {swapped ? 'STATUS: REALTIME AI GEN ✓' : 'STATUS: SELECTING NODE...'}
        </span>
      </div>

      {/* Animated Pixel Hand Cursor */}
      <PixelHandCursor x={curX} y={curY} scale={isV ? 1.1 : 1.15} clicking={clicking} />
    </AdaptiveStage>
  );
};
