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
  AnimatedDarkGrid,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  ShowreelBadge,
  SpeakerCutout,
} from '../components/Common';

/** Sub-scene A: 三列竖向分屏切片（北京 / 上海 / 广州）+ 底部人物画中画 */
const ThreeColumnSliceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cols = [
    {
      cn: '北\n京',
      en: 'Beijing',
      grad: 'linear-gradient(180deg, #1E3A8A 0%, #0F172A 65%, #78350F 100%)',
      accent: '#60A5FA',
      icon: '🏛️',
      delay: 0,
    },
    {
      cn: '上\n海',
      en: 'Shanghai',
      grad: 'linear-gradient(180deg, #0369A1 0%, #1E293B 65%, #0F766E 100%)',
      accent: '#38BDF8',
      icon: '🗼',
      delay: 16,
    },
    {
      cn: '广\n州',
      en: 'Guangzhou',
      grad: 'linear-gradient(180deg, #0284C7 0%, #312E81 65%, #1E1B4B 100%)',
      accent: '#A78BFA',
      icon: '🌆',
      delay: 32,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      <div style={{ display: 'flex', width: '100%', height: '100%' }}>
        {cols.map((col) => {
          const enter = spring({
            frame: Math.max(0, frame - col.delay),
            fps,
            config: { damping: 16, stiffness: 130 },
          });
          const y = interpolate(enter, [0, 1], [-1920, 0]);
          const textPop = spring({
            frame: Math.max(0, frame - col.delay - 8),
            fps,
            config: { damping: 14, stiffness: 140 },
          });
          return (
            <div
              key={col.en}
              style={{
                flex: 1,
                height: '100%',
                background: col.grad,
                borderRight: '3px solid rgba(255,255,255,0.22)',
                position: 'relative',
                transform: `translateY(${y}px)`,
                overflow: 'hidden',
              }}
            >
              {/* Stylized landmark geometric glow */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `radial-gradient(circle at 50% 35%, ${col.accent}44 0%, transparent 65%)`,
                }}
              />
              {/* Architectural skyline bars */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '45%',
                  background:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 24px, transparent 24px, transparent 54px)',
                  opacity: 0.55,
                }}
              />
              {/* Vertical Title + Red English Subscript (Exact Video 1 style) */}
              <div
                style={{
                  position: 'absolute',
                  top: '36%',
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  transform: `scale(${interpolate(textPop, [0, 1], [0.5, 1])})`,
                  opacity: textPop,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 108,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    lineHeight: 1.15,
                    whiteSpace: 'pre-line',
                    textShadow: '0 10px 28px rgba(0,0,0,0.75)',
                  }}
                >
                  {col.cn}
                </div>
                <div
                  style={{
                    marginTop: -64,
                    fontFamily: FONT_SERIF,
                    fontStyle: 'italic',
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#EF4444',
                    letterSpacing: 2,
                    textShadow: '0 3px 12px rgba(0,0,0,0.85)',
                  }}
                >
                  {col.en}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Center Bottom Square Talking-Head PiP Box */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 185,
          transform: 'translateX(-50%)',
          width: 390,
          height: 390,
          borderRadius: 18,
          overflow: 'hidden',
          border: '6px solid #F8FAFC',
          background: 'linear-gradient(160deg, #27272A 0%, #09090B 100%)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
        }}
      >
        <div style={{ position: 'absolute', left: -30, top: 20 }}>
          <SpeakerCutout
            width={450}
            height={540}
            outlineWidth={0}
            glow={false}
            label=""
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene B: 倾斜彩色胶囊标签条 + 贴纸弹出（#01 / #02 / #03） */
const TiltedPillTagsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    {
      num: '#01',
      title: '美妆护肤',
      sub: 'BEAUTY & SKINCARE',
      grad: 'linear-gradient(90deg, #EC4899 0%, #F9A8D4 100%)',
      badge: '💄',
      delay: 4,
    },
    {
      num: '#02',
      title: '氛围穿搭',
      sub: 'DAILY OUTFIT',
      grad: 'linear-gradient(90deg, #2563EB 0%, #67E8F9 100%)',
      badge: '👗',
      delay: 20,
    },
    {
      num: '#03',
      title: '质感鞋包',
      sub: 'BAGS & SHOES',
      grad: 'linear-gradient(90deg, #EA580C 0%, #FDBA74 100%)',
      badge: '👜',
      delay: 36,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 28%, #452B1D 0%, #1C110B 72%)',
      }}
    >
      {/* Warm studio talking-head background */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 220,
          transform: 'translateX(-50%)',
        }}
      >
        <SpeakerCutout
          width={860}
          height={1080}
          outlineWidth={0}
          glow={false}
          label=""
        />
      </div>

      {/* Bottom stacked tilted capsule pills */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          right: 84,
          bottom: 240,
          display: 'flex',
          flexDirection: 'column',
          gap: 36,
        }}
      >
        {items.map((item) => {
          const pop = spring({
            frame: Math.max(0, frame - item.delay),
            fps,
            config: { damping: 12, stiffness: 150 },
          });
          const tx = interpolate(pop, [0, 1], [-420, 0]);
          return (
            <div
              key={item.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                transform: `translateX(${tx}px) skewX(-6deg)`,
                opacity: pop,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 66,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textShadow: '0 6px 18px rgba(0,0,0,0.75)',
                  minWidth: 148,
                }}
              >
                {item.num}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 128,
                  borderRadius: 28,
                  background: item.grad,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 40px',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
                  border: '2px solid rgba(255,255,255,0.45)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 54,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      textShadow: '0 4px 12px rgba(0,0,0,0.28)',
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      color: 'rgba(255,255,255,0.88)',
                      letterSpacing: 2,
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 78,
                    transform: 'skewX(6deg) translateY(-10px)',
                    filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.35))',
                  }}
                >
                  {item.badge}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene C: 斜切网格节点树（分析：时间 / 地点 / 人物） */
const SkewedNodeTreeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const nodes = [
    { label: '时间', en: 'TIMELINE', delay: 12 },
    { label: '地点', en: 'LOCATION', delay: 24 },
    { label: '人物', en: 'CHARACTER', delay: 36 },
  ];

  return (
    <AbsoluteFill>
      <AnimatedDarkGrid bg="#090D16" lineColor="rgba(255,255,255,0.16)" cellSize={58} />

      {/* Right-side Tilted Frosted Node Panel (Video 1 scene 8) */}
      <div
        style={{
          position: 'absolute',
          right: 68,
          top: 340,
          width: 630,
          height: 820,
          borderRadius: 42,
          background:
            'linear-gradient(150deg, rgba(226,232,240,0.34) 0%, rgba(148,163,184,0.16) 100%)',
          border: '2px solid rgba(255,255,255,0.35)',
          backdropFilter: 'blur(12px)',
          transform: `skewY(-8deg) scale(${panelEnter})`,
          opacity: panelEnter,
          boxShadow: '0 28px 70px rgba(0,0,0,0.55)',
          padding: 46,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Left Vertical Label "分析" */}
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 96,
            fontWeight: 900,
            color: '#FFFFFF',
            writingMode: 'vertical-rl',
            letterSpacing: 18,
            textShadow: '0 8px 20px rgba(0,0,0,0.5)',
            marginRight: 36,
          }}
        >
          分析
        </div>

        {/* Vertical White Stem + 3 Node Dots */}
        <div
          style={{
            width: 8,
            height: 540,
            backgroundColor: '#FFFFFF',
            borderRadius: 99,
            position: 'relative',
            marginRight: 44,
          }}
        >
          {[72, 270, 468].map((top, i) => {
            const dotPop = spring({
              frame: Math.max(0, frame - nodes[i].delay),
              fps,
              config: { damping: 12, stiffness: 160 },
            });
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: -13,
                  top: top - 17,
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  border: '6px solid #2563EB',
                  transform: `scale(${dotPop})`,
                }}
              />
            );
          })}
        </div>

        {/* 3 Blue Skewed Tag Blocks */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 54,
          }}
        >
          {nodes.map((node) => {
            const pop = spring({
              frame: Math.max(0, frame - node.delay),
              fps,
              config: { damping: 14, stiffness: 150 },
            });
            return (
              <div
                key={node.label}
                style={{
                  background: 'linear-gradient(90deg, #1D4ED8 0%, #3B82F6 100%)',
                  borderRadius: 16,
                  padding: '24px 36px',
                  boxShadow: '0 14px 32px rgba(29,78,216,0.45)',
                  border: '2px solid rgba(255,255,255,0.35)',
                  transform: `translateX(${interpolate(pop, [0, 1], [140, 0])}px)`,
                  opacity: pop,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 64,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    letterSpacing: 6,
                  }}
                >
                  {node.label}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    color: '#BFDBFE',
                    letterSpacing: 3,
                  }}
                >
                  {node.en}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom-left foreground speaker cutout with white outline */}
      <div
        style={{
          position: 'absolute',
          left: -40,
          bottom: 40,
          zIndex: 25,
        }}
      >
        <SpeakerCutout
          width={620}
          height={780}
          outlineColor="#FFFFFF"
          outlineWidth={6}
          glow
          label=""
        />
      </div>
    </AbsoluteFill>
  );
};

export interface MG03Props {
  showBadge?: boolean;
}

/**
 * MG03: 多格分屏切片 + 序号胶囊 + 斜切节点树（源自视频1《文字画面排版第二期》）
 */
export const MG03SplitSliceAndPills: React.FC<MG03Props> = ({
  showBadge = false,
}) => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={80}>
        <ThreeColumnSliceScene />
      </Sequence>
      <Sequence from={80} durationInFrames={80}>
        <TiltedPillTagsScene />
      </Sequence>
      <Sequence from={160} durationInFrames={80}>
        <SkewedNodeTreeScene />
      </Sequence>

      {showBadge && (
        <ShowreelBadge
          index="MG-03"
          title="分屏切片 · 胶囊 · 节点树"
          source="参考视频1 · 高频卡点"
        />
      )}
    </AbsoluteFill>
  );
};
