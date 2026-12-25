import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AnimatedDarkGrid, FONT_MONO, FONT_SANS } from '../components/Common';
import { MG01MagazineCarousel } from './MG01MagazineCarousel';
import { MG02RetroCollage } from './MG02RetroCollage';
import { MG03SplitSliceAndPills } from './MG03SplitSliceAndPills';
import { MG04SpeakerMaskTypography } from './MG04SpeakerMaskTypography';
import { MG05BusinessMindmapGlass } from './MG05BusinessMindmapGlass';
import { MG06TechPowerFlow } from './MG06TechPowerFlow';
import { MG07DataVizImpact } from './MG07DataVizImpact';
import { MG08RhythmCards } from './MG08RhythmCards';

const ShowreelIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const fadeOut = interpolate(frame, [46, 59], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <AnimatedDarkGrid bg="#060B16" lineColor="rgba(56,189,248,0.14)" cellSize={54} />
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(37,99,235,0.34) 0%, transparent 68%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          zIndex: 10,
          textAlign: 'center',
          padding: '0 72px',
          transform: `scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
          opacity: pop,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '10px 28px',
            borderRadius: 999,
            background: 'rgba(37,99,235,0.24)',
            border: '2px solid #3B82F6',
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 800,
            color: '#93C5FD',
            letterSpacing: 4,
            marginBottom: 36,
          }}
        >
          9:16 VERTICAL MG SHOWREEL
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 96,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.2,
            letterSpacing: 4,
            textShadow: '0 10px 36px rgba(37,99,235,0.55)',
          }}
        >
          竖版口播 MG 动效
          <br />
          8 套精选预览合集
        </div>
        <div
          style={{
            marginTop: 40,
            fontFamily: FONT_SANS,
            fontSize: 34,
            color: '#94A3B8',
            letterSpacing: 2,
          }}
        >
          基于 6 个参考视频拆解 · Remotion 代码驱动可换文案
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const AllMGShowreel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      <Sequence from={0} durationInFrames={60}>
        <ShowreelIntro />
      </Sequence>
      <Sequence from={60} durationInFrames={180}>
        <MG01MagazineCarousel showBadge />
      </Sequence>
      <Sequence from={240} durationInFrames={180}>
        <MG02RetroCollage showBadge />
      </Sequence>
      <Sequence from={420} durationInFrames={240}>
        <MG03SplitSliceAndPills showBadge />
      </Sequence>
      <Sequence from={660} durationInFrames={210}>
        <MG04SpeakerMaskTypography showBadge />
      </Sequence>
      <Sequence from={870} durationInFrames={240}>
        <MG05BusinessMindmapGlass showBadge />
      </Sequence>
      <Sequence from={1110} durationInFrames={240}>
        <MG06TechPowerFlow showBadge />
      </Sequence>
      <Sequence from={1350} durationInFrames={240}>
        <MG07DataVizImpact showBadge />
      </Sequence>
      <Sequence from={1590} durationInFrames={210}>
        <MG08RhythmCards showBadge />
      </Sequence>
    </AbsoluteFill>
  );
};
