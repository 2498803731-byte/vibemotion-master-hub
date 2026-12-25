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
import { getBoilTransform } from './boil';
import { SparkleSticker } from './HandDrawnSvg';
import { ScrapbookBg, ScrapbookStyle } from './ScrapbookBg';
import { WashiTape } from './DieCutSticker';
import { FONT_MONO, FONT_SANS, THEME } from './theme';

export type FrameStyle = 'polaroid' | 'viewfinder' | 'diecut';

export interface PresenterPose {
  /** 'fullscreen' shows edge-to-edge crisp B-Roll; 'framed' puts presenter inside Polaroid/Viewfinder over ScrapbookBg */
  mode: 'fullscreen' | 'framed';
  frameStyle?: FrameStyle;
  bgVariant?: ScrapbookStyle;
  x?: number;
  y?: number;
  width?: number;
  rotate?: number;
  takeLabel?: string;
  sectionStartFrame?: number;
}

/**
 * 统一视频画框引擎（PresenterFrameRig）
 * - 单一 <OffthreadVideo> 实例贯穿全片，确保音画 100% 精准同步、零爆音、零跳帧！
 * - 口播段自动切换为「手账点阵背景 + 3:4 拍立得/取景框画框 + 和纸胶带 + 呼吸漂浮 + REC时间码 + 星芒贴纸」
 * - 实拍/手表操作教程段自动切换为「全屏无遮挡实拍」，保留每一处手部与表盘细节！
 */
export const PresenterFrameRig: React.FC<{
  videoSrc: string;
  pose: PresenterPose;
  /** Optional smooth transition pose for 22-frame Easing.inOut(cubic) morphing within framed segments */
  prevPose?: PresenterPose;
  transitionProgress?: number;
  issueLabel?: string;
  authorLabel?: string;
  watermarkText?: string;
  watermarkSub?: string;
  brandLabel?: string;
  muted?: boolean;
}> = ({
  videoSrc,
  pose,
  prevPose,
  transitionProgress = 1,
  issueLabel = 'VOL.09 · HUAWEI WATCH AIR',
  authorLabel = '9 HIDDEN TIPS',
  watermarkText = 'WATCH AIR',
  watermarkSub = 'GUIDE 09',
  brandLabel = 'WATCH AIR',
  muted = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isFramed = pose.mode === 'framed';
  const localFrame = Math.max(0, frame - (pose.sectionStartFrame ?? 0));

  // Smooth spring entrance when a framed talking-head section begins
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 145 },
  });

  // Subtle breathing float (±6px) + 6fps subtle boil
  const breathY = Math.sin(frame / 18) * 6;
  const boil = getBoilTransform(frame, 3);

  // Morph coordinates if transitioning between two framed poses
  const t = Easing.inOut(Easing.cubic)(
    Math.max(0, Math.min(1, transitionProgress))
  );
  const baseW =
    prevPose && prevPose.mode === 'framed'
      ? interpolate(t, [0, 1], [prevPose.width ?? 670, pose.width ?? 670])
      : pose.width ?? 670;
  const baseX =
    prevPose && prevPose.mode === 'framed'
      ? interpolate(t, [0, 1], [prevPose.x ?? 205, pose.x ?? 205])
      : pose.x ?? 205;
  const baseY =
    prevPose && prevPose.mode === 'framed'
      ? interpolate(t, [0, 1], [prevPose.y ?? 640, pose.y ?? 640])
      : pose.y ?? 640;
  const baseRot =
    prevPose && prevPose.mode === 'framed'
      ? interpolate(t, [0, 1], [prevPose.rotate ?? -1.8, pose.rotate ?? -1.8])
      : pose.rotate ?? -1.8;

  // Entrance lift (+60px -> 0) and tilt (-6deg -> baseRot)
  const enterY = isFramed ? interpolate(enter, [0, 1], [60, 0]) : 0;
  const enterRot = isFramed ? interpolate(enter, [0, 1], [-6, baseRot]) : 0;

  // Format REC live timecode (MM:SS:FF)
  const mins = Math.floor(frame / (fps * 60));
  const secs = Math.floor((frame / fps) % 60);
  const frms = frame % fps;
  const timecode = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frms).padStart(2, '0')}`;

  const frameStyle = pose.frameStyle ?? 'polaroid';
  const padSide = isFramed
    ? frameStyle === 'polaroid'
      ? 22
      : frameStyle === 'diecut'
        ? 14
        : 10
    : 0;
  const padBottom = isFramed
    ? frameStyle === 'polaroid'
      ? 86
      : padSide
    : 0;

  const videoHeight = isFramed ? Math.round((baseW - padSide * 2) * (4 / 3)) : 1920;
  const totalHeight = isFramed ? videoHeight + padSide + padBottom : 1920;

  return (
    <AbsoluteFill>
      {/* Editorial Scrapbook Background visible whenever in framed presenter mode */}
      {isFramed && (
        <ScrapbookBg
          variant={pose.bgVariant ?? 'editorial'}
          issueLabel={issueLabel}
          authorLabel={authorLabel}
          watermarkText={watermarkText}
          watermarkSub={watermarkSub}
        />
      )}

      {/* Unified Video Frame Container */}
      <div
        style={{
          position: 'absolute',
          left: isFramed ? baseX : 0,
          top: isFramed ? baseY : 0,
          width: isFramed ? baseW : 1080,
          height: totalHeight,
          transform: isFramed
            ? `translate(${boil.dx * 0.45}px, ${enterY + breathY + boil.dy * 0.45}px) rotate(${enterRot + boil.dr * 0.3}deg)`
            : 'none',
          backgroundColor: isFramed
            ? frameStyle === 'polaroid'
              ? THEME.paper
              : THEME.white
            : '#000000',
          paddingTop: padSide,
          paddingLeft: padSide,
          paddingRight: padSide,
          paddingBottom: padBottom,
          borderRadius: isFramed
            ? frameStyle === 'diecut'
              ? 34
              : frameStyle === 'polaroid'
                ? 12
                : 8
            : 0,
          border:
            isFramed && frameStyle === 'viewfinder'
              ? `3px solid ${THEME.primary}`
              : isFramed && frameStyle === 'polaroid'
                ? '1.5px solid rgba(54,117,136,0.18)'
                : 'none',
          boxShadow: isFramed ? THEME.shadowFrame : 'none',
          zIndex: 20,
        }}
      >
        {/* Inner Clipped Video Viewport (3:4 portrait crop focused slightly upper so head & shoulders sit nicely) */}
        <div
          style={{
            width: '100%',
            height: isFramed ? videoHeight : '100%',
            overflow: 'hidden',
            borderRadius: isFramed
              ? frameStyle === 'diecut'
                ? 22
                : 4
              : 0,
            position: 'relative',
            backgroundColor: '#111',
          }}
        >
          <OffthreadVideo
            src={staticFile(videoSrc)}
            muted={muted}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: isFramed ? '50% 34%' : '50% 50%',
            }}
          />

          {/* Minimalist Translucent REC Live Timecode (top-left of framed video) */}
          {isFramed && (
            <div
              style={{
                position: 'absolute',
                top: 16,
                left: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 12px',
                borderRadius: 6,
                backgroundColor: 'rgba(28, 32, 36, 0.56)',
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: THEME.white,
                letterSpacing: 1,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  backgroundColor: '#E11D48',
                  opacity: frame % 24 < 14 ? 1 : 0.25,
                }}
              />
              <span>REC {timecode}</span>
            </div>
          )}

          {/* Viewfinder Corner L-Brackets when frameStyle === 'viewfinder' */}
          {isFramed && frameStyle === 'viewfinder' && (
            <>
              <div style={{ position: 'absolute', top: 14, left: 14, width: 28, height: 28, borderTop: `4px solid ${THEME.primary}`, borderLeft: `4px solid ${THEME.primary}` }} />
              <div style={{ position: 'absolute', top: 14, right: 14, width: 28, height: 28, borderTop: `4px solid ${THEME.primary}`, borderRight: `4px solid ${THEME.primary}` }} />
              <div style={{ position: 'absolute', bottom: 14, left: 14, width: 28, height: 28, borderBottom: `4px solid ${THEME.primary}`, borderLeft: `4px solid ${THEME.primary}` }} />
              <div style={{ position: 'absolute', bottom: 14, right: 14, width: 28, height: 28, borderBottom: `4px solid ${THEME.primary}`, borderRight: `4px solid ${THEME.primary}` }} />
            </>
          )}
        </div>

        {/* Polaroid Bottom Handwritten-Style Caption Strip */}
        {isFramed && frameStyle === 'polaroid' && (
          <div
            style={{
              position: 'absolute',
              left: padSide + 6,
              right: padSide + 6,
              bottom: 22,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: baseW < 450 ? 20 : 28,
                fontWeight: 900,
                color: THEME.primary,
                letterSpacing: 2,
              }}
            >
              {brandLabel}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: baseW < 450 ? 17 : 22,
                fontWeight: 700,
                color: THEME.textSubtle,
                letterSpacing: 1.5,
              }}
            >
              {pose.takeLabel ?? 'TAKE 01'}
            </span>
          </div>
        )}

        {/* Top Washi Tape pressing onto frame at localFrame + 12 */}
        {isFramed && (
          <WashiTape
            width={baseW < 450 ? 136 : 196}
            height={baseW < 450 ? 34 : 44}
            rotate={-2.5}
            delay={(pose.sectionStartFrame ?? 0) + 12}
            style={{
              position: 'absolute',
              top: -20,
              left: '50%',
              marginLeft: baseW < 450 ? -68 : -98,
              zIndex: 30,
            }}
          />
        )}

        {/* Bottom-Right #367588 White-Bordered Hand-Drawn 4-Point Sparkle Sticker */}
        {isFramed && (
          <SparkleSticker
            size={baseW < 450 ? 64 : 88}
            delay={(pose.sectionStartFrame ?? 0) + 20}
            style={{
              position: 'absolute',
              right: -28,
              bottom: -24,
              zIndex: 35,
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
