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

/** Sub-scene A: 二进制代码雨 + 蓝青电弧脉冲 + 打字机双语标题（小Lin说开场风格） */
const CodeRainArcIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headline = '算力的尽头是电力';
  const enLine = 'The Endgame of Computing Power is Electricity';
  const cnChars = Math.min(
    headline.length,
    Math.floor(interpolate(frame, [10, 38], [0, headline.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const enChars = Math.min(
    enLine.length,
    Math.floor(interpolate(frame, [4, 34], [0, enLine.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  const pipEnter = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Deterministic pseudo-random binary columns
  const columns = Array.from({ length: 18 }, (_, i) => ({
    x: i * 62 + 12,
    speed: 6 + (i % 4) * 3,
    seed: (i * 37) % 100,
    opacity: 0.14 + (i % 3) * 0.08,
  }));

  // Jagged electric arc polyline points animated by frame
  const arcPoints = Array.from({ length: 24 }, (_, i) => {
    const x = (i / 23) * 1080;
    const jitter =
      Math.sin(i * 2.7 + frame * 1.4) * 18 + Math.cos(i * 5.3 - frame * 2.1) * 10;
    return `${x.toFixed(1)},${(860 + jitter).toFixed(1)}`;
  }).join(' ');

  return (
    <AbsoluteFill style={{ backgroundColor: '#030711', overflow: 'hidden' }}>
      {/* Binary Matrix Rain */}
      {columns.map((col, idx) => {
        const yShift = (frame * col.speed + col.seed * 12) % 420;
        const bits = Array.from(
          { length: 28 },
          (_, r) => ((idx * 13 + r * 7 + Math.floor(frame / 4)) % 2).toString()
        ).join('\n');
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: col.x,
              top: -200 + yShift,
              fontFamily: FONT_MONO,
              fontSize: 22,
              lineHeight: 1.45,
              color: '#38BDF8',
              opacity: col.opacity,
              whiteSpace: 'pre',
            }}
          >
            {bits}
          </div>
        );
      })}

      {/* Center Circular Talking Head PiP */}
      <div
        style={{
          position: 'absolute',
          top: 430,
          left: '50%',
          transform: `translateX(-50%) scale(${pipEnter})`,
          opacity: pipEnter,
          zIndex: 20,
        }}
      >
        <CircularSpeakerPiP size={235} borderColor="#7DD3FC" />
      </div>

      {/* Horizontal Blue Electric Arc Beam */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15 }}
      >
        <defs>
          <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <polyline
          points={arcPoints}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="12"
          opacity={0.45}
          filter="url(#arcGlow)"
        />
        <polyline
          points={arcPoints}
          fill="none"
          stroke="#E0F2FE"
          strokeWidth="4"
        />
      </svg>

      {/* Bilingual Typewriter Title */}
      <div
        style={{
          position: 'absolute',
          top: 745,
          left: 60,
          right: 60,
          textAlign: 'center',
          zIndex: 25,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            color: '#93C5FD',
            letterSpacing: 2,
            marginBottom: 16,
            minHeight: 38,
          }}
        >
          {enLine.slice(0, enChars)}
          <span style={{ opacity: frame % 12 < 6 ? 1 : 0 }}>_</span>
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 92,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 10,
            textShadow: '0 0 36px rgba(56,189,248,0.85)',
          }}
        >
          {headline.slice(0, cnChars)}
          {cnChars < headline.length && (
            <span style={{ color: '#38BDF8' }}>|</span>
          )}
        </div>
      </div>

      {/* Bottom Tech Caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 220,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontSize: 30,
          color: 'rgba(186,230,253,0.75)',
          letterSpacing: 4,
        }}
      >
        代码雨 · 电弧光束 · 科普级视觉开场
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene B: 分级电力架构流程图 + 电流脉冲高亮 + 故障切红切换备用发电机（小Lin说核心动效） */
const PowerArchitectureFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frames 0..75: Normal sequential power flow activation (nodes 0..6)
  // Frames 78..165: Mains outage! Top 2 nodes flash RED, ATS switches to Diesel Backup!
  const isOutage = frame >= 82;
  const outagePulse = isOutage ? 0.6 + 0.4 * Math.sin(frame * 0.5) : 0;
  const backupEnter = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 14, stiffness: 135 },
  });

  const nodes = [
    { name: '高压电网', en: 'High-Voltage Power Grid', volt: '110kV', icon: '⚡' },
    { name: '变电站', en: 'Substation', volt: '10kV', icon: '🏭' },
    { name: 'ATS 自动投切', en: 'Automatic Transfer Switches', volt: 'SWITCH', icon: '🔀' },
    { name: '变压器', en: 'Transformer', volt: '400V', icon: '🔋' },
    { name: 'UPS 不间断电源', en: 'Uninterruptible Power Supply', volt: 'FILTER', icon: '🛡️' },
    { name: '服务器机柜', en: 'AI Server Cabinet', volt: '120kW', icon: '🖥️' },
    { name: '算力芯片', en: 'GPU Cluster Chip', volt: 'CORE', icon: '💎' },
  ];

  // Current flowing pulse position down the chain
  const activeStep = Math.floor(frame / 10);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 20%, #0E1B31 0%, #050912 75%)',
        overflow: 'hidden',
      }}
    >
      {/* Top-left Circular Host PiP */}
      <div style={{ position: 'absolute', top: 130, left: 54, zIndex: 30 }}>
        <CircularSpeakerPiP size={180} borderColor="#38BDF8" />
      </div>

      {/* Status Indicator Top-Right */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          right: 54,
          padding: '14px 26px',
          borderRadius: 14,
          background: isOutage ? 'rgba(220,38,38,0.22)' : 'rgba(14,165,233,0.18)',
          border: `2px solid ${isOutage ? '#EF4444' : '#38BDF8'}`,
          fontFamily: FONT_MONO,
          fontSize: 26,
          fontWeight: 800,
          color: isOutage ? '#FCA5A5' : '#7DD3FC',
          zIndex: 30,
        }}
      >
        {isOutage ? '⚠ 市电故障 · 切换备用电源' : '● 市电双路正常运行'}
      </div>

      {/* Red Outage Banner around Top 2 Nodes ("市电") */}
      {isOutage && (
        <div
          style={{
            position: 'absolute',
            left: 52,
            right: 52,
            top: 342,
            height: 368,
            borderRadius: 24,
            background: `rgba(220, 38, 38, ${0.18 + outagePulse * 0.14})`,
            border: `3px solid rgba(239, 68, 68, ${0.7 + outagePulse * 0.3})`,
            boxShadow: '0 0 44px rgba(239,68,68,0.42)',
            zIndex: 5,
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingRight: 36,
          }}
        >
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 54,
                fontWeight: 900,
                color: '#FCA5A5',
              }}
            >
              市电中断
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: '#FECACA',
              }}
            >
              MAINS FAILURE
            </div>
          </div>
        </div>
      )}

      {/* Vertical Flow Chain Nodes */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: 360,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          zIndex: 15,
        }}
      >
        {nodes.map((node, i) => {
          const enter = spring({
            frame: Math.max(0, frame - i * 5),
            fps,
            config: { damping: 16, stiffness: 150 },
          });
          const isRed = isOutage && i <= 1;
          const isLit = !isRed && (i <= activeStep || (isOutage && i >= 2));
          const isCurrent = !isOutage && i === Math.min(activeStep, 6);
          const isATS = i === 2;

          return (
            <div
              key={node.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
                opacity: enter,
              }}
            >
              <div
                style={{
                  width: isATS && isOutage ? 560 : 680,
                  height: 152,
                  borderRadius: 18,
                  background: isRed
                    ? 'linear-gradient(90deg, rgba(127,29,29,0.9) 0%, rgba(69,10,10,0.85) 100%)'
                    : isLit
                      ? 'linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(30,58,138,0.85) 100%)'
                      : 'rgba(15,23,42,0.65)',
                  border: isRed
                    ? '3px solid #EF4444'
                    : isCurrent || (isATS && isOutage)
                      ? '3.5px solid #38BDF8'
                      : isLit
                        ? '2px solid rgba(56,189,248,0.65)'
                        : '1.5px solid rgba(148,163,184,0.25)',
                  boxShadow: isRed
                    ? '0 0 28px rgba(239,68,68,0.55)'
                    : isCurrent || (isATS && isOutage)
                      ? '0 0 36px rgba(56,189,248,0.65)'
                      : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 28px',
                  gap: 22,
                  transition: 'width 0.3s ease',
                }}
              >
                <div
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 16,
                    background: isRed
                      ? 'rgba(239,68,68,0.25)'
                      : 'rgba(56,189,248,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 44,
                    flexShrink: 0,
                  }}
                >
                  {node.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 40,
                      fontWeight: 900,
                      color: isRed ? '#FCA5A5' : '#FFFFFF',
                    }}
                  >
                    {node.name}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      color: isRed ? '#F87171' : '#93C5FD',
                    }}
                  >
                    {node.en}
                  </div>
                </div>
                {/* Voltage pill badge */}
                <div
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    background: isRed ? '#991B1B' : '#0284C7',
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  {node.volt}
                </div>
              </div>

              {/* Backup Diesel Generator Node pops in next to ATS during outage! */}
              {isATS && isOutage && (
                <div
                  style={{
                    flex: 1,
                    height: 152,
                    borderRadius: 18,
                    background:
                      'linear-gradient(135deg, rgba(6,78,59,0.95) 0%, rgba(14,116,144,0.92) 100%)',
                    border: '3px solid #34D399',
                    boxShadow: '0 0 36px rgba(52,211,153,0.55)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 14,
                    transform: `translateX(${interpolate(backupEnter, [0, 1], [120, 0])}px) scale(${backupEnter})`,
                    opacity: backupEnter,
                  }}
                >
                  <div style={{ fontSize: 40 }}>⚡</div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 28,
                      fontWeight: 900,
                      color: '#ECFDF5',
                      textAlign: 'center',
                    }}
                  >
                    柴油发电机
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      color: '#6EE7B7',
                    }}
                  >
                    BACKUP ACTIVE
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Animated Electric Pulse Connector Dots between Cards */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 12 }}
      >
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const y1 = 360 + idx * 184 + 152;
          const y2 = y1 + 32;
          const broken = isOutage && idx <= 1;
          return (
            <line
              key={idx}
              x1="280"
              y1={y1}
              x2="280"
              y2={y2}
              stroke={broken ? '#EF4444' : '#38BDF8'}
              strokeWidth="6"
              strokeDasharray={broken ? '6 6' : 'none'}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export interface MG06Props {
  showBadge?: boolean;
}

/**
 * MG06: 代码雨电弧开场 + 全链路电力流程图（含故障切红无缝切备用电源，源自视频6《小Lin说》）
 */
export const MG06TechPowerFlow: React.FC<MG06Props> = ({
  showBadge = false,
}) => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={75}>
        <CodeRainArcIntro />
      </Sequence>
      <Sequence from={75} durationInFrames={165}>
        <PowerArchitectureFlow />
      </Sequence>

      {showBadge && (
        <ShowreelBadge
          index="MG-06"
          title="科技电弧 · 全链路架构图"
          source="参考视频6 · 小Lin说科普"
        />
      )}
    </AbsoluteFill>
  );
};
