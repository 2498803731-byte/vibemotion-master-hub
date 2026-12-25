import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AnimatedDarkGrid,
  FONT_SANS,
  FONT_SERIF,
  ShowreelBadge,
  SpeakerCutout,
} from '../components/Common';

interface MagazineCover {
  brand: string;
  subtitle: string;
  issue: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  tag: string;
}

const COVERS: MagazineCover[] = [
  {
    brand: 'VOGUE',
    subtitle: 'VISUAL AESTHETICS',
    issue: 'ISSUE 01 · 2026',
    accent: '#93C5FD',
    bgFrom: '#1E3A5F',
    bgTo: '#0B132B',
    tag: '高级光影构图',
  },
  {
    brand: 'HARPER',
    subtitle: 'NEW CHAPTER',
    issue: 'ISSUE 02 · 2026',
    accent: '#C4B5FD',
    bgFrom: '#312E81',
    bgTo: '#0F172A',
    tag: '空间层次美学',
  },
  {
    brand: 'ELLE',
    subtitle: 'MODERN CREATOR',
    issue: 'ISSUE 03 · 2026',
    accent: '#67E8F9',
    bgFrom: '#164E63',
    bgTo: '#09111E',
    tag: '杂志感叙事',
  },
];

export interface MG01Props {
  showBadge?: boolean;
  quoteLine1?: string;
  quoteLine2?: string;
  englishDisplay?: string;
}

/**
 * MG01: 杂志风 3D 卡片轮播 + 多层聚光灯底（源自视频4《高级感口播包装教学》）
 * 精确复现 4 层顶部聚光灯羽化渐变 + 蓝紫渐变磨砂背板 + 顶部 3:4 卡片顺时针 3D 轮转高亮 + 柔光描边口播
 */
export const MG01MagazineCarousel: React.FC<MG01Props> = ({
  showBadge = false,
  quoteLine1 = '“剪辑之下',
  quoteLine2 = '自是无境”',
  englishDisplay = 'PRESIDENT',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..28): Center card rises from behind speaker
  const centerEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Phase 2 (26..48): Side cards spread out from center
  const sideSpread = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  // Phase 3 (60..180): Smooth clockwise 3-card rotation steps
  const rotStep1 = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const rotStep2 = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const phase = rotStep1 + rotStep2; // 0 -> 1 -> 2

  // Card panel entrance
  const panelScale = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  // Quote text blur-in
  const textProgress = interpolate(frame, [20, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textBlur = interpolate(textProgress, [0, 1], [14, 0]);
  const textX = interpolate(textProgress, [0, 1], [48, 0]);

  // Compute 3-slot orbital coordinates for each card
  // Slot 0 = Center Front, Slot 1 = Right Back, Slot 2 = Left Back
  const renderCard = (cover: MagazineCover, idx: number) => {
    // Angle around ellipse: 0 = front center, 120deg = right back, 240deg = left back
    const baseSlot = idx; // 0, 1, 2
    const currentPos = (baseSlot + phase) % 3;
    const angleRad = (currentPos / 3) * Math.PI * 2;

    const rawX = Math.sin(angleRad) * 290;
    const depth = Math.cos(angleRad); // 1 at front, -0.5 at back

    // Apply initial spread before rotation starts
    const x = idx === 0 ? rawX : rawX * sideSpread;
    const scaleBase = interpolate(depth, [-0.5, 1], [0.78, 1.06]);
    const yBase = interpolate(depth, [-0.5, 1], [-18, 16]);
    const enterY = idx === 0 ? interpolate(centerEnter, [0, 1], [210, 0]) : 0;
    const enterScale = idx === 0 ? interpolate(centerEnter, [0, 1], [0.45, 1]) : sideSpread;
    const opacity =
      idx === 0
        ? interpolate(centerEnter, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' })
        : interpolate(sideSpread, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }) *
          interpolate(depth, [-0.5, 1], [0.76, 1]);

    const zIndex = Math.round((depth + 1) * 10);
    const isFocused = depth > 0.4;
    const glowStrength = interpolate(depth, [0.2, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <div
        key={cover.brand}
        style={{
          position: 'absolute',
          left: '50%',
          top: 215,
          width: 310,
          height: 414, // Exact 3:4 ratio from Video 4
          marginLeft: -155,
          borderRadius: 16,
          overflow: 'hidden',
          transform: `translate(${x}px, ${yBase + enterY}px) scale(${scaleBase * enterScale})`,
          opacity,
          zIndex,
          background: `linear-gradient(155deg, ${cover.bgFrom} 0%, ${cover.bgTo} 100%)`,
          border: `2.5px solid rgba(255,255,255,${0.25 + glowStrength * 0.65})`,
          boxShadow: isFocused
            ? `0 24px 60px rgba(56, 189, 248, 0.45), 0 0 36px rgba(147, 197, 253, ${0.45 * glowStrength})`
            : '0 18px 36px rgba(0, 0, 0, 0.55)',
          filter: isFocused
            ? `brightness(${1 + 0.14 * glowStrength}) saturate(${1 + 0.25 * glowStrength})`
            : 'brightness(0.75) saturate(0.7)',
        }}
      >
        {/* Fashion cover interior artwork */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 35%, ${cover.accent}44 0%, transparent 65%)`,
          }}
        />
        {/* Top Masthead */}
        <div
          style={{
            textAlign: 'center',
            paddingTop: 20,
            fontFamily: FONT_SERIF,
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: 6,
            color: '#F8FAFC',
            textShadow: '0 4px 20px rgba(0,0,0,0.45)',
          }}
        >
          {cover.brand}
        </div>
        {/* Editorial Graphic Silhouette inside cover */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 118,
            transform: 'translateX(-50%)',
            width: 170,
            height: 210,
            borderRadius: '90px 90px 18px 18px',
            background: `linear-gradient(180deg, ${cover.accent}66 0%, rgba(15,23,42,0.85) 100%)`,
            border: `1.5px solid ${cover.accent}88`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.85)',
              boxShadow: `0 0 24px ${cover.accent}`,
            }}
          />
          <div
            style={{
              width: 96,
              height: 76,
              borderRadius: '44px 44px 12px 12px',
              background: 'rgba(255,255,255,0.22)',
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          />
        </div>
        {/* Bottom Cover Lines */}
        <div
          style={{
            position: 'absolute',
            bottom: 20,
            left: 18,
            right: 18,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 20,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: 2,
            }}
          >
            {cover.tag}
          </div>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 13,
              letterSpacing: 3,
              color: cover.accent,
            }}
          >
            {cover.subtitle} · {cover.issue}
          </div>
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B1321', overflow: 'hidden' }}>
      {/* Animated Dark Grid */}
      <AnimatedDarkGrid bg="#0A101D" lineColor="rgba(147, 197, 253, 0.11)" cellSize={56} />

      {/* 4-Layer Top Spotlight Feathered Gradients (Exact Hex Palette from Video 4!) */}
      <div
        style={{
          position: 'absolute',
          top: -280,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 1500,
          height: 1500,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at 50% 25%, #E3E9F1 0%, rgba(128,162,206,0.82) 22%, rgba(50,85,125,0.64) 48%, rgba(46,69,97,0.51) 70%, transparent 86%)',
          filter: 'blur(36px)',
          opacity: 0.92,
        }}
      />

      {/* Top right tiny editorial fine print */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          right: 54,
          width: 310,
          textAlign: 'right',
          fontFamily: FONT_SERIF,
          fontSize: 15,
          lineHeight: 1.5,
          color: 'rgba(226, 232, 240, 0.65)',
          opacity: textProgress,
        }}
      >
        To create the collage texture, layer gradient glow cards with editorial
        serif typography and soft studio rim light.
      </div>

      {/* 3D Rotating Magazine Cards Stage */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
        {COVERS.map((c, i) => renderCard(c, i))}
      </div>

      {/* Blue-Purple Gradient Frosted Card Behind Speaker (#345FBD -> white, 46deg) */}
      <div
        style={{
          position: 'absolute',
          left: 96,
          right: 96,
          top: 760,
          height: 920,
          borderRadius: 28,
          background:
            'linear-gradient(46deg, #345FBD 0%, #5B83D9 52%, rgba(226,232,240,0.92) 100%)',
          border: '2px solid rgba(255,255,255,0.38)',
          boxShadow: '0 30px 90px rgba(8, 15, 36, 0.72)',
          transform: `scale(${interpolate(panelScale, [0, 1], [0.92, 1])})`,
          opacity: panelScale,
          overflow: 'hidden',
          zIndex: 15,
        }}
      >
        {/* Subtle blueprint lines inside gradient card */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Oversized vertical watermark serif text inside left of panel */}
        <div
          style={{
            position: 'absolute',
            left: 28,
            top: 90,
            fontFamily: FONT_SERIF,
            fontSize: 96,
            lineHeight: 0.96,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.42)',
            letterSpacing: 4,
            opacity: textProgress,
          }}
        >
          MAG
          <br />
          INE
          <br />
          GAL
        </div>
      </div>

      {/* Foreground Talking Head Cutout with Soft White Glow Stroke */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 210,
          transform: 'translateX(-48%)',
          zIndex: 25,
        }}
      >
        <SpeakerCutout
          width={680}
          height={860}
          outlineColor="rgba(255,255,255,0.72)"
          outlineWidth={5}
          glow
          label=""
        />
      </div>

      {/* Magazine Editorial Typography Layer on Top of Foreground */}
      <div
        style={{
          position: 'absolute',
          right: 112,
          bottom: 430,
          zIndex: 35,
          textAlign: 'right',
          opacity: textProgress,
          filter: `blur(${textBlur}px)`,
          transform: `translateX(${textX}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 64,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.32,
            letterSpacing: 4,
            textShadow: '0 8px 26px rgba(0,0,0,0.65)',
          }}
        >
          {quoteLine1}
          <br />
          {quoteLine2}
        </div>
      </div>

      {/* Huge Serif English Display Title */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          bottom: 225,
          zIndex: 35,
          textAlign: 'center',
          fontFamily: FONT_SERIF,
          fontSize: 132,
          fontWeight: 700,
          letterSpacing: 8,
          color: '#F8FAFC',
          textShadow: '0 10px 30px rgba(0,0,0,0.55)',
          opacity: textProgress,
          filter: `blur(${textBlur}px)`,
        }}
      >
        {englishDisplay}
      </div>

      {/* Bottom Footer Credit */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 120,
          textAlign: 'center',
          fontFamily: FONT_SERIF,
          color: 'rgba(226,232,240,0.72)',
          fontSize: 22,
          letterSpacing: 3,
          zIndex: 35,
          opacity: textProgress,
        }}
      >
        MAGAZINE COVER · STUDIO EDITORIAL MOTION
      </div>

      {showBadge && (
        <ShowreelBadge
          index="MG-01"
          title="杂志风 3D 卡片轮播"
          source="参考视频4 · 冷蓝高级感"
        />
      )}
    </AbsoluteFill>
  );
};
