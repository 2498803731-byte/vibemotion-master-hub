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
  FONT_SERIF,
  PaperBackdrop,
  ShowreelBadge,
  SpeakerCutout,
} from '../components/Common';

/** Sub-scene A: 复古纸纹 + 人物遮挡巨型橙字 + 底部三图编号网格（视频3核心版式） */
const PaperMaskedHeadlineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const cards = [
    { num: '01', title: '买菜便捷', bg: '#78350F', icon: '🥬', delay: 22 },
    { num: '02', title: '看病省心', bg: '#1E3A5F', icon: '🏥', delay: 34 },
    { num: '03', title: '出行高效', bg: '#312E81', icon: '🚇', delay: 46 },
  ];

  return (
    <AbsoluteFill>
      <PaperBackdrop tint="#E5E0D5" />

      {/* Giant Orange Bilingual Headline BEHIND the speaker cutout! */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 40,
          right: 40,
          textAlign: 'center',
          zIndex: 10,
          transform: `scale(${interpolate(titleEnter, [0, 1], [1.22, 1])})`,
          opacity: titleEnter,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 330,
            fontWeight: 900,
            color: '#EA580C',
            lineHeight: 0.92,
            letterSpacing: 36,
            textShadow: '0 10px 26px rgba(234,88,12,0.22)',
          }}
        >
          舒心
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_SERIF,
            fontSize: 82,
            fontWeight: 900,
            color: '#C2410C',
            letterSpacing: 14,
          }}
        >
          COMFORTABLE
        </div>
      </div>

      {/* Speaker Cutout IN FRONT OF giant headline (Spatial Layering Depth!) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 215,
          transform: 'translateX(-50%)',
          zIndex: 20,
        }}
      >
        <SpeakerCutout
          width={580}
          height={720}
          outlineColor="rgba(255,255,255,0.65)"
          outlineWidth={4}
          glow={false}
          label=""
        />
      </div>

      {/* Bottom 3-Column Numbered Photo Cards */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          right: 56,
          bottom: 240,
          display: 'flex',
          gap: 24,
          zIndex: 30,
        }}
      >
        {cards.map((c) => {
          const pop = spring({
            frame: Math.max(0, frame - c.delay),
            fps,
            config: { damping: 14, stiffness: 145 },
          });
          const y = interpolate(pop, [0, 1], [180, 0]);
          return (
            <div
              key={c.num}
              style={{
                flex: 1,
                transform: `translateY(${y}px)`,
                opacity: pop,
              }}
            >
              <div
                style={{
                  height: 360,
                  borderRadius: 18,
                  background: `linear-gradient(160deg, ${c.bg} 0%, #0F172A 100%)`,
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 96,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div>{c.icon}</div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55) 100%)',
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 44,
                    fontWeight: 900,
                    color: '#EA580C',
                  }}
                >
                  {c.num}
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#18181B',
                  }}
                >
                  {c.title}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Subtitle Strip */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          right: 56,
          bottom: 120,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontSize: 34,
          fontWeight: 700,
          color: '#27272A',
          letterSpacing: 2,
        }}
      >
        人物遮挡巨型中英大字 · 电影海报空间层次感
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene B: 双列竖屏对比 + 红色手绘大叉（❌）盖章 + 压迫感背字（视频3） */
const DualRejectStampScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const rightEnter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Dramatic red brush X stamp
  const stroke1 = interpolate(frame, [26, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stroke2 = interpolate(frame, [34, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0C' }}>
      {/* Top 2 side-by-side vertical comparison cards */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 52,
          right: 52,
          height: 880,
          display: 'flex',
          gap: 28,
        }}
      >
        {/* Left Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 26,
            background: 'linear-gradient(170deg, #334155 0%, #0F172A 100%)',
            border: '2px solid rgba(255,255,255,0.2)',
            position: 'relative',
            overflow: 'hidden',
            transform: `translateY(${interpolate(leftEnter, [0, 1], [-120, 0])}px)`,
            opacity: leftEnter,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 150,
              backgroundColor: '#DC2626',
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 54,
              fontWeight: 900,
              writingMode: 'vertical-rl',
              padding: '28px 18px',
              borderRadius: 14,
              letterSpacing: 12,
              boxShadow: '0 12px 28px rgba(220,38,38,0.45)',
            }}
          >
            市中心
          </div>
        </div>

        {/* Right Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 26,
            background: 'linear-gradient(170deg, #475569 0%, #1E1B4B 100%)',
            border: '2px solid rgba(255,255,255,0.2)',
            position: 'relative',
            overflow: 'hidden',
            transform: `translateY(${interpolate(rightEnter, [0, 1], [-120, 0])}px)`,
            opacity: rightEnter,
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: 34,
              top: 150,
              backgroundColor: '#D97706',
              color: '#FFFFFF',
              fontFamily: FONT_SANS,
              fontSize: 54,
              fontWeight: 900,
              writingMode: 'vertical-rl',
              padding: '28px 18px',
              borderRadius: 14,
              letterSpacing: 12,
              boxShadow: '0 12px 28px rgba(217,119,6,0.45)',
            }}
          >
            高价房
          </div>
        </div>
      </div>

      {/* Center Foreground Speaker */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 140,
          transform: 'translateX(-50%)',
          zIndex: 20,
        }}
      >
        <SpeakerCutout
          width={680}
          height={860}
          outlineColor="rgba(255,255,255,0.45)"
          outlineWidth={4}
          glow={false}
          label=""
        />
      </div>

      {/* Dramatic Hand-Brushed Red Cross Stamp Over Chest */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 35,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 12px 24px rgba(220,38,38,0.65))',
        }}
      >
        <path
          d="M 330 1120 L 750 1480"
          stroke="#EF4444"
          strokeWidth="54"
          strokeLinecap="round"
          strokeDasharray="600"
          strokeDashoffset={600 * (1 - stroke1)}
        />
        <path
          d="M 750 1120 L 330 1480"
          stroke="#EF4444"
          strokeWidth="54"
          strokeLinecap="round"
          strokeDasharray="600"
          strokeDashoffset={600 * (1 - stroke2)}
        />
      </svg>

      {/* Bilingual Dark Glass Keyword Capsule at Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 185,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 40,
          display: 'flex',
          gap: 24,
        }}
      >
        {[
          { cn: '适合自己', en: 'Suitable' },
          { cn: '才最踏实', en: 'Comfortable' },
        ].map((pill, i) => {
          const p = spring({
            frame: Math.max(0, frame - 52 - i * 10),
            fps,
            config: { damping: 14, stiffness: 140 },
          });
          return (
            <div
              key={pill.cn}
              style={{
                background: 'rgba(15, 23, 42, 0.86)',
                border: '2px solid rgba(255,255,255,0.28)',
                borderRadius: 18,
                padding: '18px 34px',
                textAlign: 'center',
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 44,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                {pill.cn}
              </div>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 22,
                  color: '#F59E0B',
                  letterSpacing: 2,
                }}
              >
                {pill.en}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export interface MG04Props {
  showBadge?: boolean;
}

/**
 * MG04: 人物遮挡巨型双语标题 + 三列编号图卡 + 双列大叉否决（源自视频3《口播剪辑分享》）
 */
export const MG04SpeakerMaskTypography: React.FC<MG04Props> = ({
  showBadge = false,
}) => {
  const frame = useCurrentFrame();
  const isLightScene = frame < 110;
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={110}>
        <PaperMaskedHeadlineScene />
      </Sequence>
      <Sequence from={110} durationInFrames={100}>
        <DualRejectStampScene />
      </Sequence>

      {showBadge && (
        <ShowreelBadge
          index="MG-04"
          title="人物遮挡大字 · 双语海报"
          source="参考视频3 · 强张力干货"
          dark={!isLightScene}
        />
      )}
    </AbsoluteFill>
  );
};
