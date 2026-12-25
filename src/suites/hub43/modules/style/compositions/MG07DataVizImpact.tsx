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
  CircularSpeakerPiP,
  FONT_MONO,
  FONT_SANS,
  ShowreelBadge,
} from '../components/Common';

/** Sub-scene A: 数据倍增阶梯对比图（5kW → 40kW → 120kW → 600kW + ×120 弧形箭头） */
const RackPowerEscalationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tiers = [
    { power: '≈5kW', label: '传统机柜', height: 260, cols: 1, color: '#64748B', delay: 4 },
    { power: '≈40kW', label: '云计算', height: 320, cols: 1, color: '#38BDF8', delay: 14 },
    { power: '≈120kW', label: 'GB200', height: 390, cols: 2, color: '#22C55E', delay: 24 },
    { power: '≈600kW', label: '新一代AI', height: 470, cols: 3, color: '#F59E0B', delay: 34 },
  ];

  const arcDraw = interpolate(frame, [42, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgePop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 65%, #111E33 0%, #05080F 72%)',
      }}
    >
      {/* Top-right Circular Host */}
      <div style={{ position: 'absolute', top: 150, right: 64 }}>
        <CircularSpeakerPiP size={185} borderColor="#7DD3FC" />
      </div>

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 64,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
          }}
        >
          单机柜功耗演进
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            color: '#38BDF8',
            marginTop: 8,
          }}
        >
          AI DATA CENTER POWER SCALING
        </div>
      </div>

      {/* Curved ×120 Multiplier Arrow SVG */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}
      >
        <path
          d="M 165 1120 Q 520 580 865 880"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="1100"
          strokeDashoffset={1100 * (1 - arcDraw)}
        />
        {arcDraw > 0.9 && (
          <polygon points="875,890 842,882 864,856" fill="#38BDF8" />
        )}
      </svg>

      {/* ×120 Highlight Badge */}
      <div
        style={{
          position: 'absolute',
          top: 635,
          left: '50%',
          transform: `translateX(-50%) scale(${badgePop})`,
          opacity: badgePop,
          fontFamily: FONT_MONO,
          fontSize: 108,
          fontWeight: 900,
          color: '#FFFFFF',
          textShadow: '0 0 40px rgba(56,189,248,0.85)',
          zIndex: 25,
        }}
      >
        ×120
      </div>

      {/* 4 Server Rack Columns */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          right: 56,
          bottom: 240,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 24,
        }}
      >
        {tiers.map((t) => {
          const pop = spring({
            frame: Math.max(0, frame - t.delay),
            fps,
            config: { damping: 14, stiffness: 130 },
          });
          return (
            <div
              key={t.power}
              style={{
                flex: t.cols === 3 ? 1.55 : t.cols === 2 ? 1.2 : 0.95,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${interpolate(pop, [0, 1], [160, 0])}px)`,
                opacity: pop,
              }}
            >
              {/* Floating Glow Glass Metric Plate */}
              <div
                style={{
                  marginBottom: 20,
                  padding: '14px 18px',
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${t.color}33 0%, rgba(15,23,42,0.88) 100%)`,
                  border: `2px solid ${t.color}`,
                  boxShadow: `0 0 28px ${t.color}44`,
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 38,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  {t.power}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 20,
                    color: '#CBD5E1',
                    marginTop: 4,
                  }}
                >
                  {t.label}
                </div>
              </div>

              {/* Stylized Glowing Server Rack Body */}
              <div
                style={{
                  width: '100%',
                  height: t.height,
                  borderRadius: 12,
                  background: 'linear-gradient(180deg, #1E293B 0%, #090D16 100%)',
                  border: `2px solid ${t.color}88`,
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: `0 18px 40px rgba(0,0,0,0.6), inset 0 0 24px ${t.color}22`,
                }}
              >
                {Array.from({ length: 8 }).map((_, row) => (
                  <div
                    key={row}
                    style={{
                      height: 16,
                      borderRadius: 4,
                      background: `repeating-linear-gradient(90deg, ${t.color} 0px, ${t.color} 18px, #0F172A 18px, #0F172A 26px)`,
                      opacity: 0.45 + ((row + Math.floor(frame / 4)) % 3) * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene B: 双轨实时波形对比数据卡（云计算 vs AI数据中心 15倍波动，视频6招牌图表） */
const DualWaveformCompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const drawRatio = interpolate(frame, [10, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Generate smooth low-variance wave for Cloud Computing
  const totalPts = 90;
  const visiblePts = Math.max(2, Math.floor(totalPts * drawRatio));
  const cloudPts = Array.from({ length: visiblePts }, (_, i) => {
    const x = 40 + (i / (totalPts - 1)) * 760;
    const y = 78 + Math.sin(i * 0.55) * 14 + Math.cos(i * 1.3) * 9;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  // Generate dramatic 15x-variance wave for AI Data Center
  const aiPts = Array.from({ length: visiblePts }, (_, i) => {
    const x = 40 + (i / (totalPts - 1)) * 760;
    const spike =
      i === 48
        ? 195
        : Math.sin(i * 0.85) * 95 +
          Math.cos(i * 2.1) * 68 +
          Math.sin(i * 3.7) * 40;
    const y = Math.max(22, Math.min(390, 195 + spike));
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const rulerPop = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #1E293B 0%, #090D16 100%)',
      }}
    >
      {/* Top-left Circular Speaker */}
      <div style={{ position: 'absolute', top: 155, left: 60, zIndex: 30 }}>
        <CircularSpeakerPiP size={200} borderColor="#FFFFFF" />
      </div>

      {/* White Data Visualization Card */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          right: 56,
          top: 295,
          bottom: 240,
          borderRadius: 34,
          background: '#F8FAFC',
          boxShadow: '0 32px 80px rgba(0,0,0,0.55)',
          padding: '64px 44px 48px',
          transform: `scale(${interpolate(cardEnter, [0, 1], [0.92, 1])})`,
          opacity: cardEnter,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 56,
            fontWeight: 900,
            color: '#0F172A',
            paddingLeft: 90,
          }}
        >
          数据中心功率波动
        </div>

        {/* Track 1: Cloud Computing */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 800,
                color: '#1D4ED8',
              }}
            >
              ▌ 云计算数据中心
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: '#64748B',
              }}
            >
              Cloud Computing Data Center
            </span>
          </div>
          <div
            style={{
              height: 170,
              borderRadius: 18,
              background: '#EEF2FF',
              border: '2px solid #C7D2FE',
              overflow: 'hidden',
            }}
          >
            <svg viewBox="0 0 840 160" width="100%" height="100%">
              <polyline
                points={cloudPts}
                fill="none"
                stroke="#4F46E5"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Track 2: AI Data Center */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 800,
                color: '#15803D',
              }}
            >
              ▌ AI 数据中心
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: '#64748B',
              }}
            >
              AI Data Center (15× Spike)
            </span>
          </div>
          <div
            style={{
              height: 440,
              borderRadius: 18,
              background: '#F0FDF4',
              border: '2px solid #BBF7D0',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <svg viewBox="0 0 840 420" width="100%" height="100%">
              <polyline
                points={aiPts}
                fill="none"
                stroke="#16A34A"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              {/* Vertical Dashed Amplitude Comparison Ruler */}
              {rulerPop > 0.05 && (
                <g opacity={rulerPop}>
                  <line
                    x1="470"
                    y1="26"
                    x2="470"
                    y2="392"
                    stroke="#1D4ED8"
                    strokeWidth="6"
                    strokeDasharray="14 10"
                  />
                  <line x1="440" y1="26" x2="500" y2="26" stroke="#1D4ED8" strokeWidth="6" />
                  <line x1="440" y1="392" x2="500" y2="392" stroke="#1D4ED8" strokeWidth="6" />
                </g>
              )}
            </svg>

            {/* 15x Callout Tag */}
            <div
              style={{
                position: 'absolute',
                right: 34,
                top: 28,
                background: '#1D4ED8',
                color: '#FFFFFF',
                padding: '12px 24px',
                borderRadius: 14,
                fontFamily: FONT_SANS,
                fontSize: 32,
                fontWeight: 900,
                transform: `scale(${rulerPop})`,
                opacity: rulerPop,
                boxShadow: '0 10px 24px rgba(29,78,216,0.35)',
              }}
            >
              用电波动 ≈ 15 倍！
            </div>
          </div>
        </div>

        <div
          style={{
            textAlign: 'right',
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: '#94A3B8',
          }}
        >
          数据可视化对比卡片 · 专业财经科普风
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene C: 巨型滚动数字冲击屏（$50,000,000 → -80% 电流框） */
const GiantCounterImpactScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSecond = frame >= 42;
  const count1 = Math.floor(
    interpolate(frame, [0, 26], [0, 50000000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const count2 = Math.floor(
    interpolate(frame, [42, 64], [0, 80], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const pop = spring({
    frame: isSecond ? Math.max(0, frame - 42) : frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        background: isSecond
          ? 'radial-gradient(circle at 50% 50%, #0C2545 0%, #030712 75%)'
          : 'radial-gradient(circle at 50% 50%, #3B2809 0%, #09090B 75%)',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Top & Bottom Electric Border Lines */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 620,
          height: 6,
          background: isSecond ? '#38BDF8' : '#F59E0B',
          boxShadow: isSecond
            ? '0 0 28px #38BDF8'
            : '0 0 28px #F59E0B',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 620,
          height: 6,
          background: isSecond ? '#38BDF8' : '#F59E0B',
          boxShadow: isSecond
            ? '0 0 28px #38BDF8'
            : '0 0 28px #F59E0B',
        }}
      />

      {/* Counter Content */}
      <div
        style={{
          textAlign: 'center',
          transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])})`,
          opacity: pop,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 700,
            color: isSecond ? '#BAE6FD' : '#FDE68A',
            letterSpacing: 6,
            marginBottom: 24,
          }}
        >
          {isSecond ? '现场接线与调试时间' : '单次重大宕机经济损失'}
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: isSecond ? 240 : 126,
            fontWeight: 900,
            color: isSecond ? '#FFFFFF' : '#FBBF24',
            letterSpacing: isSecond ? 4 : -2,
            textShadow: isSecond
              ? '0 0 54px rgba(56,189,248,0.85)'
              : '0 0 54px rgba(245,158,11,0.75)',
            lineHeight: 1.05,
          }}
        >
          {isSecond ? `-${count2}%` : `$${count1.toLocaleString('en-US')}`}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface MG07Props {
  showBadge?: boolean;
}

/**
 * MG07: 数据可视化冲击组（阶梯倍增图 + 15倍波形对比 + 巨型滚动数字，源自视频6《小Lin说》）
 */
export const MG07DataVizImpact: React.FC<MG07Props> = ({
  showBadge = false,
}) => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={80}>
        <RackPowerEscalationScene />
      </Sequence>
      <Sequence from={80} durationInFrames={80}>
        <DualWaveformCompareScene />
      </Sequence>
      <Sequence from={160} durationInFrames={80}>
        <GiantCounterImpactScene />
      </Sequence>

      {showBadge && (
        <ShowreelBadge
          index="MG-07"
          title="数据可视化 · 阶梯/波形/大数字"
          source="参考视频6 · 财经说服力"
        />
      )}
    </AbsoluteFill>
  );
};
