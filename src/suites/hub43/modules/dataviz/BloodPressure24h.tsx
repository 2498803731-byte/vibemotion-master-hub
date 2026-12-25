import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { ensureChineseFontLoaded, FONT_FAMILY } from './fonts';

export const bpPointSchema = z.object({
  value: z.number(),
  time: z.string(),
  activity: z.string(),
  x: z.number(),
  y: z.number(),
});

export const bloodPressureSchema = z.object({
  mainTitle: z.string(),
  leftTitle: z.string(),
  leftSubtitle: z.string(),
  rightTitle: z.string(),
  rightSubtitle: z.string(),
  sleepBadgeText: z.string(),
  dayLabel: z.string(),
  nightLabel: z.string(),
  bottomCaption: z.string(),
  redColor: z.string(),
  blueColor: z.string(),
  points: z.array(bpPointSchema),
});

export type BloodPressureProps = z.infer<typeof bloodPressureSchema>;

export const defaultBloodPressureProps: BloodPressureProps = {
  mainTitle: '24小时血压变化',
  leftTitle: '他的24小时血压记录',
  leftSubtitle: '已确诊高血压',
  rightTitle: '正常血压参考曲线',
  rightSubtitle: '趋势示意',
  sleepBadgeText: '睡眠中自动测量',
  dayLabel: '白天',
  nightLabel: '夜间',
  bottomCaption: '单次测量难以呈现全天波动',
  redColor: '#E81B3B',
  blueColor: '#1278E0',
  // Exact pixel-calibrated coordinates relative to Left Card (860 x 672)
  points: [
    { value: 148, time: '07:30', activity: '起床', x: 81.4, y: 353.6 },
    { value: 132, time: '10:00', activity: '办公', x: 251.4, y: 453.5 },
    { value: 158, time: '16:00', activity: '跑步', x: 423.2, y: 293.2 },
    { value: 165, time: '21:00', activity: '看球', x: 594.1, y: 249.0 },
    { value: 136, time: '深夜', activity: '', x: 759.2, y: 425.6 },
  ],
};

// Card layout constants (1920 x 1080)
const CARD_W = 860;
const CARD_H = 672;
const CARD_Y = 207;
const LEFT_CARD_X = 76;
const RIGHT_CARD_X = 984;
const CARD_RADIUS = 26;

// 5 evenly spaced gridlines inside both cards
const GRID_YS = [225, 306.5, 388, 469.5, 551];
const GRID_X_START = 40;
const GRID_X_END = 820;

// Timing constants (60 fps, 360 frames = 6.0s)
const CARDS_IN_FRAME = 15; // Left and right cards appear simultaneously
const LINE_START_FRAME = 60; // Left & right lines begin moving simultaneously
const LINE_END_FRAME = 252; // Left & right lines finish simultaneously (3.20s sweep)
const CAPTION_START_FRAME = 248; // Bottom summary rises cleanly as lines land

const LINE_EASING = Easing.inOut(Easing.sin);

interface Point2D {
  x: number;
  y: number;
}

// Evaluate cubic Bezier at t in [0, 1]
function evalCubicBezier(p0: Point2D, p1: Point2D, p2: Point2D, p3: Point2D, t: number): Point2D {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

// Two-segment C1-smooth cubic Bezier fitted to the reference image's blue curve
const BLUE_SEG1 = {
  p0: { x: 45.1, y: 429.0 },
  p1: { x: 138.0, y: 394.5 },
  p2: { x: 232.0, y: 361.3 },
  p3: { x: 321.6, y: 361.3 },
};
const BLUE_SEG2 = {
  p0: { x: 321.6, y: 361.3 },
  p1: { x: 458.0, y: 361.3 },
  p2: { x: 618.0, y: 433.0 },
  p3: { x: 782.4, y: 506.3 },
};

const BLUE_PATH_D = `M ${BLUE_SEG1.p0.x} ${BLUE_SEG1.p0.y} C ${BLUE_SEG1.p1.x} ${BLUE_SEG1.p1.y}, ${BLUE_SEG1.p2.x} ${BLUE_SEG1.p2.y}, ${BLUE_SEG1.p3.x} ${BLUE_SEG1.p3.y} C ${BLUE_SEG2.p1.x} ${BLUE_SEG2.p1.y}, ${BLUE_SEG2.p2.x} ${BLUE_SEG2.p2.y}, ${BLUE_SEG2.p3.x} ${BLUE_SEG2.p3.y}`;

// Pre-sample the blue Bezier curve for exact arc-length & moving tip tracking
function buildSampledCurve(samplesPerSeg = 120): { pts: Point2D[]; cumLens: number[]; totalLen: number } {
  const pts: Point2D[] = [];
  for (let i = 0; i <= samplesPerSeg; i++) {
    pts.push(evalCubicBezier(BLUE_SEG1.p0, BLUE_SEG1.p1, BLUE_SEG1.p2, BLUE_SEG1.p3, i / samplesPerSeg));
  }
  for (let i = 1; i <= samplesPerSeg; i++) {
    pts.push(evalCubicBezier(BLUE_SEG2.p0, BLUE_SEG2.p1, BLUE_SEG2.p2, BLUE_SEG2.p3, i / samplesPerSeg));
  }
  const cumLens: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    cumLens.push(total);
  }
  return { pts, cumLens, totalLen: total };
}

const BLUE_CURVE_DATA = buildSampledCurve(120);

function samplePolylineAtLength(pts: Point2D[], cumLens: number[], targetLen: number): Point2D {
  if (targetLen <= 0) return pts[0];
  const lastIdx = pts.length - 1;
  if (targetLen >= cumLens[lastIdx]) return pts[lastIdx];
  let lo = 0;
  let hi = lastIdx;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (cumLens[mid] <= targetLen) lo = mid;
    else hi = mid;
  }
  const segLen = cumLens[hi] - cumLens[lo];
  const ratio = segLen > 0 ? (targetLen - cumLens[lo]) / segLen : 0;
  return {
    x: pts[lo].x + (pts[hi].x - pts[lo].x) * ratio,
    y: pts[lo].y + (pts[hi].y - pts[lo].y) * ratio,
  };
}

// Invert monotonic easing function to find the exact frame when lineProgress reaches targetRatio
function frameForProgress(targetRatio: number): number {
  if (targetRatio <= 0) return LINE_START_FRAME;
  if (targetRatio >= 1) return LINE_END_FRAME;
  let lo = 0;
  let hi = 1;
  for (let iter = 0; iter < 24; iter++) {
    const mid = (lo + hi) * 0.5;
    if (LINE_EASING(mid) < targetRatio) lo = mid;
    else hi = mid;
  }
  return LINE_START_FRAME + ((lo + hi) * 0.5) * (LINE_END_FRAME - LINE_START_FRAME);
}

export const BloodPressure24h: React.FC<BloodPressureProps> = (props) => {
  ensureChineseFontLoaded();

  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const {
    mainTitle,
    leftTitle,
    leftSubtitle,
    rightTitle,
    rightSubtitle,
    sleepBadgeText,
    dayLabel,
    nightLabel,
    bottomCaption,
    redColor,
    blueColor,
    points,
  } = props;

  // --- 1. Top Title Animation (frames 0..28) ---
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 130, mass: 0.85 },
  });
  const titleOpacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(titleSpring, [0, 1], [20, 0]);

  // --- 2. Synchronized Left & Right Cards Entrance (frame 15) ---
  const cardsSpring = spring({
    frame: Math.max(0, frame - CARDS_IN_FRAME),
    fps,
    config: { damping: 18, stiffness: 115, mass: 0.9 },
  });
  const cardsOpacity = interpolate(frame, [CARDS_IN_FRAME, CARDS_IN_FRAME + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardsY = interpolate(cardsSpring, [0, 1], [34, 0]);
  const cardsScale = interpolate(cardsSpring, [0, 1], [0.965, 1]);

  // Synchronized card header text (title & subtitle inside both cards)
  const cardHeaderOpacity = interpolate(frame, [CARDS_IN_FRAME + 10, CARDS_IN_FRAME + 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardHeaderY = interpolate(frame, [CARDS_IN_FRAME + 10, CARDS_IN_FRAME + 30], [14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Synchronized X-axis base labels entrance
  const axisOpacity = interpolate(frame, [CARDS_IN_FRAME + 22, CARDS_IN_FRAME + 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const axisY = interpolate(frame, [CARDS_IN_FRAME + 22, CARDS_IN_FRAME + 42], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // --- 3. Synchronized Dual-Line Progress (LINE_START_FRAME -> LINE_END_FRAME) ---
  const rawLineT = interpolate(frame, [LINE_START_FRAME, LINE_END_FRAME], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineProgress = LINE_EASING(rawLineT);

  // Left polyline geometry & exact per-vertex trigger frames
  const leftCumLens: number[] = [0];
  let leftTotalLen = 0;
  for (let i = 1; i < points.length; i++) {
    leftTotalLen += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    leftCumLens.push(leftTotalLen);
  }
  const leftPathD = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const leftHitFrames = leftCumLens.map((len) =>
    leftTotalLen > 0 ? frameForProgress(len / leftTotalLen) : LINE_START_FRAME
  );

  const leftDrawnLen = lineProgress * leftTotalLen;
  const leftTip = samplePolylineAtLength(points, leftCumLens, leftDrawnLen);

  // Right blue curve exact tip
  const blueDrawnLen = lineProgress * BLUE_CURVE_DATA.totalLen;
  const blueTip = samplePolylineAtLength(
    BLUE_CURVE_DATA.pts,
    BLUE_CURVE_DATA.cumLens,
    blueDrawnLen
  );

  // Leading spark visibility while drawing (fades in at start, fades out cleanly at landing)
  const tipOpacity =
    frame < LINE_START_FRAME || frame > LINE_END_FRAME + 10
      ? 0
      : interpolate(
          frame,
          [LINE_START_FRAME, LINE_START_FRAME + 8, LINE_END_FRAME - 6, LINE_END_FRAME + 6],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

  // "睡眠中自动测量" pill badge appears as the red line descends from 165 toward 136 (深夜)
  const sleepTriggerFrame = Math.round(
    leftHitFrames[3] + (leftHitFrames[4] - leftHitFrames[3]) * 0.48
  );
  const sleepBadgeOpacity = interpolate(frame, [sleepTriggerFrame, LINE_END_FRAME], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const sleepBadgeY = interpolate(frame, [sleepTriggerFrame, LINE_END_FRAME], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Subtle ambient glow pulse once both lines finish
  const postGlowBoost =
    frame > LINE_END_FRAME
      ? 0.34 + 0.06 * Math.sin(((frame - LINE_END_FRAME) / fps) * Math.PI * 1.4)
      : 0.34;

  // --- 4. Bottom Summary Caption (appears smoothly as both lines land) ---
  const captionOpacity = interpolate(frame, [CAPTION_START_FRAME, CAPTION_START_FRAME + 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const captionY = interpolate(frame, [CAPTION_START_FRAME, CAPTION_START_FRAME + 28], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Shared card container styling
  const cardBaseStyle: React.CSSProperties = {
    position: 'absolute',
    top: CARD_Y,
    width: CARD_W,
    height: CARD_H,
    borderRadius: CARD_RADIUS,
    background: 'linear-gradient(180deg, #1E1F25 0%, #1B1C22 100%)',
    border: '2px solid #47464C',
    boxShadow:
      'inset 0 1px 0 rgba(255, 255, 255, 0.13), inset 0 -1px 0 rgba(0, 0, 0, 0.35), 0 24px 60px rgba(0, 0, 0, 0.5)',
    overflow: 'hidden',
    opacity: cardsOpacity,
    transform: `translateY(${cardsY}px) scale(${cardsScale})`,
    transformOrigin: 'center center',
  };

  // Render the 5 horizontal gridlines (synchronized left-to-right wipe on both cards)
  const renderGridlines = () =>
    GRID_YS.map((gy, idx) => {
      const startF = CARDS_IN_FRAME + 14 + idx * 2;
      const lineScaleX = interpolate(frame, [startF, startF + 22], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });
      const lineOp = interpolate(frame, [startF, startF + 16], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return (
        <line
          key={gy}
          x1={GRID_X_START}
          y1={gy}
          x2={GRID_X_START + (GRID_X_END - GRID_X_START) * lineScaleX}
          y2={gy}
          stroke="rgba(255, 255, 255, 0.105)"
          strokeWidth={1.5}
          opacity={lineOp}
        />
      );
    });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0C0C0C',
        fontFamily: FONT_FAMILY,
        color: '#F6F7FA',
        overflow: 'hidden',
      }}
    >
      {/* Subtle dark matte backdrop gradient */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 48%, rgba(28, 30, 38, 0.32) 0%, rgba(12, 12, 12, 0) 70%)',
        }}
      />

      {/* Top Main Title */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: '0.02em',
          color: '#FFFFFF',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          lineHeight: 1.15,
        }}
      >
        {mainTitle}
      </div>

      {/* ================= LEFT CARD: 他的24小时血压记录 ================= */}
      <div style={{ ...cardBaseStyle, left: LEFT_CARD_X }}>
        {/* Subtle ambient red inner glow that builds as the red line draws */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 68% 45% at 50% 56%, rgba(232, 27, 59, 0.12) 0%, rgba(232, 27, 59, 0) 72%)',
            opacity: interpolate(lineProgress, [0, 1], [0, 1]),
            pointerEvents: 'none',
          }}
        />

        {/* Header */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 40,
            opacity: cardHeaderOpacity,
            transform: `translateY(${cardHeaderY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 50,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.15,
              letterSpacing: '0.01em',
            }}
          >
            {leftTitle}
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 32,
              fontWeight: 400,
              color: '#9FA2AB',
              lineHeight: 1.2,
            }}
          >
            {leftSubtitle}
          </div>
        </div>

        {/* SVG Chart Layer */}
        <svg
          width={CARD_W}
          height={CARD_H}
          viewBox={`0 0 ${CARD_W} ${CARD_H}`}
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <filter id="redLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="10" result="blur" />
            </filter>
            <filter id="redTipGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6" result="blur" />
            </filter>
          </defs>

          {/* 5 Horizontal Gridlines */}
          {renderGridlines()}

          {/* Soft Glowing Red Backdrop Line */}
          {lineProgress > 0 && (
            <path
              d={leftPathD}
              fill="none"
              stroke={redColor}
              strokeWidth={18}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={leftTotalLen}
              strokeDashoffset={leftTotalLen * (1 - lineProgress)}
              opacity={postGlowBoost}
              filter="url(#redLineGlow)"
            />
          )}

          {/* Crisp Main Red Polyline */}
          {lineProgress > 0 && (
            <path
              d={leftPathD}
              fill="none"
              stroke={redColor}
              strokeWidth={7.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={leftTotalLen}
              strokeDashoffset={leftTotalLen * (1 - lineProgress)}
            />
          )}

          {/* Active Moving Tip Indicator while drawing */}
          {tipOpacity > 0 && (
            <g opacity={tipOpacity}>
              <circle
                cx={leftTip.x}
                cy={leftTip.y}
                r={13}
                fill={redColor}
                opacity={0.55}
                filter="url(#redTipGlow)"
              />
              <circle cx={leftTip.x} cy={leftTip.y} r={6.5} fill="#FF526E" />
              <circle cx={leftTip.x} cy={leftTip.y} r={3.2} fill="#FFFFFF" />
            </g>
          )}

          {/* Data Nodes + Expanding Pulse Ripples */}
          {points.map((pt, idx) => {
            const trigger = leftHitFrames[idx];
            if (frame < trigger) return null;
            const localF = frame - trigger;
            const dotScale = spring({
              frame: localF,
              fps,
              config: { damping: 13, stiffness: 220, mass: 0.7 },
            });
            const isPeak = pt.value === 165;
            const rippleT = interpolate(localF, [0, isPeak ? 34 : 26], [0, 1], {
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const rippleR = interpolate(rippleT, [0, 1], [12, isPeak ? 42 : 32]);
            const rippleOp = interpolate(rippleT, [0, 1], [isPeak ? 0.65 : 0.48, 0]);

            return (
              <g key={pt.time}>
                {rippleOp > 0.01 && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={rippleR}
                    fill="none"
                    stroke={redColor}
                    strokeWidth={isPeak ? 3 : 2.2}
                    opacity={rippleOp}
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={12.5 * dotScale}
                  fill={redColor}
                />
              </g>
            );
          })}
        </svg>

        {/* Red Value Numbers above each point */}
        {points.map((pt, idx) => {
          const trigger = leftHitFrames[idx];
          if (frame < trigger) return null;
          const localF = frame - trigger;
          const numSpring = spring({
            frame: localF,
            fps,
            config: { damping: 15, stiffness: 200, mass: 0.75 },
          });
          const numOp = interpolate(localF, [0, 10], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const numYOffset = interpolate(numSpring, [0, 1], [14, 0]);
          const numScale = interpolate(numSpring, [0, 1], [0.85, 1]);
          // Subtle per-point offset so numbers sit cleanly above dots without colliding with diagonal strokes
          const labelTop = pt.value === 132 ? pt.y - 66 : pt.y - 60;
          const labelLeft = pt.value === 136 ? pt.x + 12 : pt.x;

          return (
            <div
              key={`val-${pt.time}`}
              style={{
                position: 'absolute',
                left: labelLeft,
                top: labelTop,
                transform: `translate(-50%, ${numYOffset}px) scale(${numScale})`,
                fontSize: 38,
                fontWeight: 800,
                color: redColor,
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '0.01em',
                opacity: numOp,
                lineHeight: 1,
                textShadow: '0 2px 12px rgba(232, 27, 59, 0.25)',
                whiteSpace: 'nowrap',
              }}
            >
              {pt.value}
            </div>
          );
        })}

        {/* Pill Badge: 睡眠中自动测量 */}
        <div
          style={{
            position: 'absolute',
            left: 527,
            top: 489,
            width: 291,
            height: 54,
            borderRadius: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.085)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 27,
            fontWeight: 500,
            color: '#ECEEF2',
            letterSpacing: '0.02em',
            opacity: sleepBadgeOpacity,
            transform: `translateY(${sleepBadgeY}px)`,
          }}
        >
          {sleepBadgeText}
        </div>

        {/* Left Card X-Axis Labels */}
        {points.map((pt, idx) => {
          const trigger = leftHitFrames[idx];
          // Labels appear cleanly with the card and brighten crisply as the line passes each timestamp
          const hitBoost = interpolate(frame, [trigger - 2, trigger + 10], [0.72, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={`axis-${pt.time}`}
              style={{
                position: 'absolute',
                left: pt.x,
                top: 562,
                transform: `translate(-50%, ${axisY}px)`,
                textAlign: 'center',
                opacity: axisOpacity * hitBoost,
                whiteSpace: 'nowrap',
              }}
            >
              <div
                style={{
                  fontSize: 31,
                  fontWeight: 700,
                  color: '#F4F5F8',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1.2,
                }}
              >
                {pt.time}
              </div>
              {pt.activity ? (
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 30,
                    fontWeight: 400,
                    color: '#C7CAD2',
                    lineHeight: 1.2,
                  }}
                >
                  {pt.activity}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* ================= RIGHT CARD: 正常血压参考曲线 ================= */}
      <div style={{ ...cardBaseStyle, left: RIGHT_CARD_X }}>
        {/* Subtle ambient blue inner glow synced with line progress */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 68% 42% at 48% 60%, rgba(18, 120, 224, 0.11) 0%, rgba(18, 120, 224, 0) 72%)',
            opacity: interpolate(lineProgress, [0, 1], [0, 1]),
            pointerEvents: 'none',
          }}
        />

        {/* Header */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 40,
            opacity: cardHeaderOpacity,
            transform: `translateY(${cardHeaderY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 50,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.15,
              letterSpacing: '0.01em',
            }}
          >
            {rightTitle}
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 32,
              fontWeight: 400,
              color: '#9FA2AB',
              lineHeight: 1.2,
            }}
          >
            {rightSubtitle}
          </div>
        </div>

        {/* SVG Chart Layer */}
        <svg
          width={CARD_W}
          height={CARD_H}
          viewBox={`0 0 ${CARD_W} ${CARD_H}`}
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <filter id="blueLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="11" result="blur" />
            </filter>
            <filter id="blueTipGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6" result="blur" />
            </filter>
          </defs>

          {/* 5 Horizontal Gridlines (exact same heights as Left Card) */}
          {renderGridlines()}

          {/* Soft Glowing Blue Backdrop Curve */}
          {lineProgress > 0 && (
            <path
              d={BLUE_PATH_D}
              fill="none"
              stroke={blueColor}
              strokeWidth={20}
              strokeLinecap="round"
              strokeDasharray={BLUE_CURVE_DATA.totalLen}
              strokeDashoffset={BLUE_CURVE_DATA.totalLen * (1 - lineProgress)}
              opacity={postGlowBoost}
              filter="url(#blueLineGlow)"
            />
          )}

          {/* Crisp Main Blue Reference Curve (Left -> Right, exact same duration) */}
          {lineProgress > 0 && (
            <path
              d={BLUE_PATH_D}
              fill="none"
              stroke={blueColor}
              strokeWidth={8.5}
              strokeLinecap="round"
              strokeDasharray={BLUE_CURVE_DATA.totalLen}
              strokeDashoffset={BLUE_CURVE_DATA.totalLen * (1 - lineProgress)}
            />
          )}

          {/* Active Moving Tip Indicator while drawing */}
          {tipOpacity > 0 && (
            <g opacity={tipOpacity}>
              <circle
                cx={blueTip.x}
                cy={blueTip.y}
                r={13}
                fill={blueColor}
                opacity={0.55}
                filter="url(#blueTipGlow)"
              />
              <circle cx={blueTip.x} cy={blueTip.y} r={6.5} fill="#4DA3FF" />
              <circle cx={blueTip.x} cy={blueTip.y} r={3.2} fill="#FFFFFF" />
            </g>
          )}
        </svg>

        {/* Right Card X-Axis Labels: 白天 & 夜间 */}
        <div
          style={{
            position: 'absolute',
            left: 121.5,
            top: 576,
            transform: `translate(-50%, ${axisY}px)`,
            fontSize: 31,
            fontWeight: 500,
            color: '#ECEEF2',
            opacity:
              axisOpacity *
              interpolate(frame, [LINE_START_FRAME, LINE_START_FRAME + 14], [0.75, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            whiteSpace: 'nowrap',
          }}
        >
          {dayLabel}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 745,
            top: 576,
            transform: `translate(-50%, ${axisY}px)`,
            fontSize: 31,
            fontWeight: 500,
            color: '#ECEEF2',
            opacity:
              axisOpacity *
              interpolate(frame, [LINE_END_FRAME - 14, LINE_END_FRAME], [0.75, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            whiteSpace: 'nowrap',
          }}
        >
          {nightLabel}
        </div>
      </div>

      {/* Bottom Summary Caption */}
      <div
        style={{
          position: 'absolute',
          top: 948,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 47,
          fontWeight: 700,
          letterSpacing: '0.02em',
          color: '#F5F6F8',
          opacity: captionOpacity,
          transform: `translateY(${captionY}px)`,
          lineHeight: 1.2,
        }}
      >
        {bottomCaption}
      </div>
    </AbsoluteFill>
  );
};
