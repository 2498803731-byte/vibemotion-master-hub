import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CircularSpeakerPiP,
  FONT_SANS,
  FONT_SERIF,
  PaperBackdrop,
  ShowreelBadge,
  SpeakerCutout,
} from '../components/Common';

export interface MG02Props {
  showBadge?: boolean;
  keyword1?: string;
  keyword2?: string;
}

/**
 * MG02: 黑白红复古杂志拼贴风（源自视频5《学会这套口播排版_质感直接拉满》）
 * 复现：开场粗黑毛笔涂鸦扫屏 -> 右上角圆形口播+红色矩形锚点 -> 中左黑白抠像缩放向左上漂移
 *      -> 斜向引导线线性蒙版生长 -> “半露式”错位红底关键词卡（重点词一 / 重点词二）
 */
export const MG02RetroCollage: React.FC<MG02Props> = ({
  showBadge = false,
  keyword1 = '打破常规排版',
  keyword2 = '强化视觉记忆',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Opening Ink Brush Stroke Wipe (frames 0..26)
  const brush1 = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brush2 = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brushFade = interpolate(frame, [20, 32], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Top-right circular speaker slides left into frame
  const pipEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const pipX = interpolate(pipEnter, [0, 1], [260, 0]);

  // 3. Center monochrome subject enters large, then scales down & shifts top-left (frame 42..72)
  const subjectEnter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const shiftProgress = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 20, stiffness: 75 },
  });
  const subjectScale = interpolate(shiftProgress, [0, 1], [1.06, 0.78]);
  const subjectX = interpolate(shiftProgress, [0, 1], [0, -140]);
  const subjectY = interpolate(shiftProgress, [0, 1], [80, -145]);

  // 4. Diagonal guide line linear reveal (frame 58..88)
  const lineDraw = interpolate(frame, [58, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 5. Half-exposed red highlight keyword cards slide in staggered
  const kw1Enter = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const kw2Enter = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Vintage Newspaper Paper Texture */}
      <PaperBackdrop tint="#ECE8E0" />

      {/* Subtle halftone & editorial margin border */}
      <div
        style={{
          position: 'absolute',
          inset: 34,
          border: '2px solid rgba(24,24,27,0.16)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Editorial Stamp Top Left */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 72,
          fontFamily: FONT_SERIF,
          fontSize: 22,
          letterSpacing: 6,
          color: 'rgba(24,24,27,0.45)',
          fontWeight: 700,
        }}
      >
        EDITORIAL COLLAGE / VOL.05
      </div>

      {/* Top-right Red Accent Anchor Block + Circular Talking Head */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          right: 72,
          transform: `translateX(${pipX}px)`,
          opacity: pipEnter,
          display: 'flex',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        {/* Red decorative block behind right edge of circle (Video 5 signature!) */}
        <div
          style={{
            position: 'absolute',
            right: -36,
            top: 90,
            width: 145,
            height: 112,
            backgroundColor: '#E11D2E',
            boxShadow: '0 10px 26px rgba(225,29,46,0.32)',
          }}
        />
        <CircularSpeakerPiP size={300} borderColor="#18181B" />
      </div>

      {/* Monochrome Subject Cutout with Offset Shadow Stroke & Oval Base */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 560,
          transform: `translate(calc(-50% + ${subjectX}px), ${subjectY}px) scale(${subjectScale * subjectEnter})`,
          opacity: subjectEnter,
          zIndex: 15,
        }}
      >
        {/* Oval base plate matching Video 5 */}
        <div
          style={{
            position: 'absolute',
            bottom: -18,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 470,
            height: 120,
            borderRadius: '50%',
            backgroundColor: '#52525B',
            opacity: 0.85,
          }}
        />
        {/* Offset Gray Shadow Cutout Layer */}
        <div
          style={{
            position: 'absolute',
            left: -18,
            top: -10,
            opacity: 0.28,
            filter: 'brightness(0.4)',
          }}
        >
          <SpeakerCutout
            width={450}
            height={560}
            outlineColor="#71717A"
            outlineWidth={4}
            glow={false}
            monochrome
            label=""
          />
        </div>
        {/* Main Monochrome Subject */}
        <SpeakerCutout
          width={450}
          height={560}
          outlineColor="#D4D4D8"
          outlineWidth={5}
          glow={false}
          monochrome
          label=""
        />
      </div>

      {/* Diagonal Guide Line (Linear Mask Grow Animation from Video 5) */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 18,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M 190 920 C 310 1180, 560 1350, 960 1620"
          fill="none"
          stroke="#18181B"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={1200 * (1 - lineDraw)}
        />
        {/* Small accent cross/dot at line origin */}
        <circle
          cx="190"
          cy="920"
          r={10 * lineDraw}
          fill="#E11D2E"
        />
      </svg>

      {/* Half-Exposed Red Rectangle Keyword Cards (Video 5 signature!) */}
      {/* Keyword 1 - Left Aligned */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 1180,
          zIndex: 30,
          transform: `translateX(${interpolate(kw1Enter, [0, 1], [-180, 0])}px)`,
          opacity: kw1Enter,
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', paddingRight: 40 }}>
          {/* Half-height / half-width red rectangle behind text */}
          <div
            style={{
              position: 'absolute',
              left: -16,
              top: 6,
              width: '62%',
              height: '92%',
              backgroundColor: '#E11D2E',
              zIndex: -1,
            }}
          />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 96,
              fontWeight: 900,
              color: '#111111',
              letterSpacing: 6,
              lineHeight: 1.1,
              textShadow: '2px 2px 0 rgba(255,255,255,0.25)',
            }}
          >
            {keyword1}
          </div>
          {/* Bottom horizontal line accent */}
          <div
            style={{
              marginTop: 10,
              height: 6,
              width: '115%',
              backgroundColor: '#18181B',
            }}
          />
        </div>
      </div>

      {/* Keyword 2 - Staggered Right Aligned */}
      <div
        style={{
          position: 'absolute',
          right: 95,
          top: 1385,
          zIndex: 30,
          transform: `translateX(${interpolate(kw2Enter, [0, 1], [180, 0])}px)`,
          opacity: kw2Enter,
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', paddingLeft: 28 }}>
          {/* Half-exposed red block */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 10,
              width: '64%',
              height: '90%',
              backgroundColor: '#E11D2E',
              zIndex: -1,
            }}
          />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 96,
              fontWeight: 900,
              color: '#111111',
              letterSpacing: 6,
              lineHeight: 1.1,
            }}
          >
            {keyword2}
          </div>
          <div
            style={{
              marginTop: 10,
              height: 6,
              width: '108%',
              backgroundColor: '#18181B',
            }}
          />
        </div>
      </div>

      {/* Bottom Magazine Caption */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          bottom: 130,
          right: 110,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT_SANS,
          fontSize: 26,
          color: '#3F3F46',
          borderTop: '2px solid rgba(24,24,27,0.2)',
          paddingTop: 22,
          opacity: kw2Enter,
        }}
      >
        <span style={{ fontWeight: 700, color: '#E11D2E' }}>■ 半露红底重点词</span>
        <span>黑白红强对比 · 杂志拼贴质感</span>
      </div>

      {/* Opening Ink Brush X-Swipe Overlay (Negative Doodle Effect from Video 5) */}
      {brushFade > 0.01 && (
        <svg
          viewBox="0 0 1080 1920"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 60,
            opacity: brushFade,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M -120 350 L 1220 1580"
            stroke="#09090B"
            strokeWidth="220"
            strokeLinecap="round"
            strokeDasharray="2200"
            strokeDashoffset={2200 * (1 - brush1)}
          />
          <path
            d="M 1200 320 L -120 1620"
            stroke="#09090B"
            strokeWidth="210"
            strokeLinecap="round"
            strokeDasharray="2200"
            strokeDashoffset={2200 * (1 - brush2)}
          />
        </svg>
      )}

      {showBadge && (
        <ShowreelBadge
          index="MG-02"
          title="黑白红复古杂志拼贴"
          source="参考视频5 · 半露红底字"
          dark={false}
        />
      )}
    </AbsoluteFill>
  );
};
