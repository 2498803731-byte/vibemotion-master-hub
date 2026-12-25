import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONT_MONO, FONT_SERIF, THEME } from './theme';

export type ScrapbookStyle = 'editorial' | 'kraft' | 'deepteal';

/**
 * 特色手账背景（默认 editorial 杂志点阵纸）
 * - 底色 #F3EFE7 + 20px #367588 细点阵 + 60px 淡网格
 * - 左右装订虚线 + 8.5% 透明度大号斜体英文水印 + 2 个缓慢漂浮柔和 #367588 圆形色块
 * - 顶部安全线内刊号与栏目名
 */
export const ScrapbookBg: React.FC<{
  variant?: ScrapbookStyle;
  issueLabel?: string;
  authorLabel?: string;
  watermarkText?: string;
  watermarkSub?: string;
}> = ({
  variant = 'editorial',
  issueLabel = 'ISSUE 09 · WATCH AIR',
  authorLabel = 'TECH JOURNAL',
  watermarkText = 'WATCH AIR',
  watermarkSub = 'GUIDE 09',
}) => {
  const frame = useCurrentFrame();
  const isDark = variant === 'deepteal';

  const bgColor =
    variant === 'kraft'
      ? THEME.bgKraft
      : variant === 'deepteal'
        ? THEME.bgDeepTeal
        : THEME.bgEditorial;

  const blob1X = 180 + Math.sin(frame / 65) * 36;
  const blob1Y = 460 + Math.cos(frame / 72) * 28;
  const blob2X = 820 + Math.cos(frame / 58) * 34;
  const blob2Y = 1280 + Math.sin(frame / 68) * 32;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: 'hidden' }}>
      {/* 20px fine dot grid + 60px subtle editorial grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isDark
            ? `
              radial-gradient(rgba(255, 255, 255, 0.14) 1.4px, transparent 1.4px),
              linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)
            `
            : `
              radial-gradient(rgba(54, 117, 136, 0.24) 1.3px, transparent 1.3px),
              linear-gradient(to right, rgba(54, 117, 136, 0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(54, 117, 136, 0.08) 1px, transparent 1px)
            `,
          backgroundSize: '20px 20px, 60px 60px, 60px 60px',
        }}
      />

      {/* 2 Slow Floating Soft #367588 Circles (10% opacity, flat editorial feel - zero neon) */}
      <div
        style={{
          position: 'absolute',
          left: blob1X - 240,
          top: blob1Y - 240,
          width: 480,
          height: 480,
          borderRadius: '50%',
          backgroundColor: isDark
            ? 'rgba(154, 208, 223, 0.08)'
            : 'rgba(54, 117, 136, 0.10)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: blob2X - 280,
          top: blob2Y - 280,
          width: 560,
          height: 560,
          borderRadius: '50%',
          backgroundColor: isDark
            ? 'rgba(154, 208, 223, 0.07)'
            : 'rgba(54, 117, 136, 0.09)',
        }}
      />

      {/* Oversized 8.5% Italic Serif English Watermark */}
      <div
        style={{
          position: 'absolute',
          left: -40,
          top: 520,
          fontFamily: FONT_SERIF,
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: 210,
          lineHeight: 0.92,
          letterSpacing: 12,
          color: isDark ? THEME.white : THEME.primary,
          opacity: 0.085,
          transform: 'rotate(-8deg)',
          whiteSpace: 'nowrap',
          userSelect: 'none',
        }}
      >
        {watermarkText}
        <br />
        {watermarkSub}
      </div>

      {/* Left & Right Editorial Binding Dashed Lines */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          bottom: 180,
          left: 34,
          borderLeft: `2px dashed ${isDark ? 'rgba(255,255,255,0.22)' : 'rgba(54,117,136,0.28)'}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 155,
          bottom: 180,
          right: 34,
          borderRight: `2px dashed ${isDark ? 'rgba(255,255,255,0.22)' : 'rgba(54,117,136,0.28)'}`,
        }}
      />

      {/* Top Editorial Running Header (just below y=150 status bar) */}
      <div
        style={{
          position: 'absolute',
          top: 156,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 10,
          borderBottom: `1.5px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(54,117,136,0.28)'}`,
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2.5,
          color: isDark ? THEME.primaryLight : THEME.primary,
        }}
      >
        <span>{issueLabel}</span>
        <span>{authorLabel}</span>
      </div>
    </AbsoluteFill>
  );
};
