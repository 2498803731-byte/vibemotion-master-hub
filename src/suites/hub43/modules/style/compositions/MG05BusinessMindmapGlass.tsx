import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  FONT_MONO,
  FONT_SANS,
  ShowreelBadge,
  SpeakerCutout,
} from '../components/Common';

/** Sub-scene A: 科技思维导图分支树展开（视频2：豆包 / ChatGPT / DeepSeek / 可灵AI / 即梦AI） */
const MindmapTreeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tools = [
    { name: '豆包 AI', tag: '全能对话', color: '#3B82F6', icon: '💬' },
    { name: 'ChatGPT', tag: '深度推理', color: '#10B981', icon: '🧠' },
    { name: 'DeepSeek', tag: '开源算力', color: '#6366F1', icon: '🐳' },
    { name: '可灵 AI', tag: '视频生成', color: '#0EA5E9', icon: '🎬' },
    { name: '即梦 AI', tag: '视觉创意', color: '#EC4899', icon: '✨' },
  ];

  const trunkProgress = interpolate(frame, [0, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 25% 20%, #CBD5E1 0%, #94A3B8 48%, #64748B 100%)',
      }}
    >
      {/* Subtle misty atmospheric rings */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 75% 70%, rgba(255,255,255,0.45) 0%, transparent 60%)',
        }}
      />

      {/* Section Title */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 86,
          fontFamily: FONT_SANS,
          fontSize: 56,
          fontWeight: 900,
          color: '#0F172A',
          letterSpacing: 3,
        }}
      >
        AI 工具矩阵 · 分支导图
      </div>

      {/* SVG Main Trunk + Horizontal Branch Connectors */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Vertical main line */}
        <line
          x1="180"
          y1="340"
          x2="180"
          y2={340 + 1140 * trunkProgress}
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {tools.map((_, i) => {
          const cy = 420 + i * 240;
          const branchP = interpolate(frame, [8 + i * 10, 20 + i * 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <g key={i}>
              <line
                x1="180"
                y1={cy}
                x2={180 + 160 * branchP}
                y2={cy}
                stroke="#FFFFFF"
                strokeWidth="5"
              />
              <circle cx="180" cy={cy} r={12 * branchP} fill="#2563EB" stroke="#fff" strokeWidth="4" />
            </g>
          );
        })}
      </svg>

      {/* Animated Tool Nodes */}
      {tools.map((tool, i) => {
        const pop = spring({
          frame: Math.max(0, frame - (10 + i * 10)),
          fps,
          config: { damping: 14, stiffness: 150 },
        });
        const cy = 420 + i * 240;
        return (
          <div
            key={tool.name}
            style={{
              position: 'absolute',
              left: 345,
              top: cy - 72,
              right: 84,
              height: 144,
              borderRadius: 24,
              background: 'rgba(255,255,255,0.88)',
              border: '2px solid rgba(255,255,255,0.95)',
              boxShadow: '0 18px 40px rgba(15,23,42,0.18)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 32px',
              gap: 28,
              transform: `translateX(${interpolate(pop, [0, 1], [120, 0])}px) scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
              opacity: pop,
            }}
          >
            <div
              style={{
                width: 92,
                height: 92,
                borderRadius: 22,
                background: tool.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 48,
                boxShadow: `0 10px 24px ${tool.color}55`,
              }}
            >
              {tool.icon}
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#0F172A',
                }}
              >
                {tool.name}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#475569',
                }}
              >
                {tool.tag}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Sub-scene B: 毛玻璃三列虚线图标卡（视频2：不会创新 / 不会突破 / 不会变通） */
const GlassThreeCardsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { icon: '💡', title: '不\n会\n创\n新', color: '#FACC15', delay: 10 },
    { icon: '🚀', title: '不\n会\n突\n破', color: '#38BDF8', delay: 24 },
    { icon: '🧭', title: '不\n会\n变\n通', color: '#34D399', delay: 38 },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(145deg, #2C3E38 0%, #4E5B52 45%, #232A27 100%)',
      }}
    >
      {/* Top Rounded Talking-Head Window */}
      <div
        style={{
          position: 'absolute',
          top: 195,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 580,
          height: 540,
          borderRadius: 42,
          overflow: 'hidden',
          border: '4px solid rgba(255,255,255,0.55)',
          background: 'linear-gradient(160deg, #3F3F46 0%, #18181B 100%)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{ position: 'absolute', left: '50%', top: 20, transform: 'translateX(-50%)' }}>
          <SpeakerCutout width={540} height={660} outlineWidth={0} glow={false} label="" />
        </div>
      </div>

      {/* Bottom 3 Dashed Glassmorphism Cards */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          top: 830,
          height: 760,
          display: 'flex',
          gap: 28,
        }}
      >
        {cards.map((c) => {
          const pop = spring({
            frame: Math.max(0, frame - c.delay),
            fps,
            config: { damping: 14, stiffness: 135 },
          });
          return (
            <div
              key={c.title}
              style={{
                flex: 1,
                borderRadius: 34,
                background: 'rgba(255,255,255,0.14)',
                border: '3px dashed rgba(255,255,255,0.48)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 22px 50px rgba(0,0,0,0.28)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 36,
                transform: `translateY(${interpolate(pop, [0, 1], [150, 0])}px) scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
                opacity: pop,
              }}
            >
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: '50%',
                  background: `${c.color}28`,
                  border: `3px solid ${c.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 56,
                }}
              >
                {c.icon}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 64,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.25,
                  textAlign: 'center',
                  whiteSpace: 'pre-line',
                  textShadow: '0 6px 18px rgba(0,0,0,0.35)',
                }}
              >
                {c.title}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene C: 20° 斜线分割双屏 + 关键词胶囊条（视频2：用AI做辅助） */
const DiagonalSplitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitSlide = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const tags = [
    { text: '更有意义', delay: 18 },
    { text: '更有创造性', delay: 30 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#1E140E' }}>
      {/* Upper Diagonal Half: Speaker */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: 'polygon(0 0, 100% 0, 100% 48%, 0 64%)',
          background: 'linear-gradient(155deg, #3B2820 0%, #1C130E 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 230,
            transform: 'translateX(-50%)',
          }}
        >
          <SpeakerCutout width={720} height={880} outlineWidth={0} glow={false} label="" />
        </div>
      </div>

      {/* Lower Diagonal Half: Tech Concept + Keywords */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: 'polygon(0 64%, 100% 48%, 100% 100%, 0 100%)',
          background: 'linear-gradient(160deg, #0F172A 0%, #1E293B 60%, #020617 100%)',
          transform: `translateY(${interpolate(splitSlide, [0, 1], [160, 0])}px)`,
        }}
      >
        {/* Glowing AI Neural Badge on Right */}
        <div
          style={{
            position: 'absolute',
            right: 88,
            bottom: 240,
            width: 340,
            height: 340,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(30,58,138,0.2) 60%, transparent 72%)',
            border: '3px solid rgba(56,189,248,0.65)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 60px rgba(56,189,248,0.35)',
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 96,
              fontWeight: 900,
              color: '#38BDF8',
            }}
          >
            AI
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 30,
              color: '#E0F2FE',
              letterSpacing: 4,
            }}
          >
            智能辅助引擎
          </div>
        </div>

        {/* Left Staggered Capsule Tags */}
        <div
          style={{
            position: 'absolute',
            left: 84,
            bottom: 320,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          {tags.map((t) => {
            const p = spring({
              frame: Math.max(0, frame - t.delay),
              fps,
              config: { damping: 14, stiffness: 150 },
            });
            return (
              <div
                key={t.text}
                style={{
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '2px solid rgba(255,255,255,0.42)',
                  borderRadius: 16,
                  padding: '22px 42px',
                  fontFamily: FONT_SANS,
                  fontSize: 52,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  boxShadow: '0 16px 36px rgba(0,0,0,0.45)',
                  transform: `translateX(${interpolate(p, [0, 1], [-180, 0])}px)`,
                  opacity: p,
                }}
              >
                {t.text}
              </div>
            );
          })}
        </div>
      </div>

      {/* Glowing Diagonal Divider Line */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 30 }}
      >
        <line
          x1="0"
          y1="1229"
          x2="1080"
          y2="922"
          stroke="#F8FAFC"
          strokeWidth="6"
          opacity={0.9}
        />
      </svg>
    </AbsoluteFill>
  );
};

export interface MG05Props {
  showBadge?: boolean;
}

/**
 * MG05: 高级商业口播包装组（导图树 + 毛玻璃三卡 + 斜切分屏，源自视频2《粗剪精剪对比》）
 */
export const MG05BusinessMindmapGlass: React.FC<MG05Props> = ({
  showBadge = false,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={80}>
        <MindmapTreeScene />
      </Sequence>
      <Sequence from={80} durationInFrames={80}>
        <GlassThreeCardsScene />
      </Sequence>
      <Sequence from={160} durationInFrames={80}>
        <DiagonalSplitScene />
      </Sequence>

      {showBadge && (
        <ShowreelBadge
          index="MG-05"
          title="商业干货 · 导图/毛玻璃/斜屏"
          source="参考视频2 · 高级精剪"
          dark={frame >= 80}
        />
      )}
    </AbsoluteFill>
  );
};
