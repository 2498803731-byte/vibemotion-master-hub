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
  SpeakerCutout,
} from '../components/Common';

/** Sub-scene A: 顶部横向进度标签切换（买发电机 → 重启核电站 → 上太空） */
const TopTimelineTabsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIndex = frame < 23 ? 0 : frame < 46 ? 1 : 2;

  const tabs = [
    { cn: '买发电机', en: 'Buy a Generator', bg: '#1E293B', emoji: '⚡', desc: '直接自建燃气轮机发电场' },
    { cn: '重启核电站', en: 'Restart Nuclear Plants', bg: '#172554', emoji: '☢️', desc: '签 20 年长协包揽核电输出' },
    { cn: '上太空', en: 'Go Into Space', bg: '#090D16', emoji: '🛰️', desc: '把算力中心搬上轨道借太阳发电' },
  ];

  const current = tabs[activeIndex];

  return (
    <AbsoluteFill style={{ backgroundColor: '#04070E' }}>
      {/* Top Timeline Tab Bar + Circular Host PiP */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 44,
          right: 44,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          zIndex: 25,
        }}
      >
        <div style={{ flex: 1, display: 'flex', gap: 14 }}>
          {tabs.map((tab, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={tab.cn}
                style={{
                  flex: 1,
                  padding: '20px 12px',
                  borderRadius: 14,
                  background: active ? 'rgba(250, 204, 21, 0.16)' : 'rgba(15, 23, 42, 0.72)',
                  border: active ? '3px solid #FACC15' : '1.5px solid rgba(148,163,184,0.28)',
                  boxShadow: active ? '0 0 28px rgba(250,204,21,0.35)' : 'none',
                  textAlign: 'center',
                  transform: `scale(${active ? 1.05 : 0.94})`,
                  opacity: active ? 1 : 0.52,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 30,
                    fontWeight: 900,
                    color: active ? '#FEF08A' : '#CBD5E1',
                  }}
                >
                  {tab.cn}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    color: active ? '#FDE047' : '#64748B',
                    marginTop: 4,
                  }}
                >
                  {tab.en}
                </div>
              </div>
            );
          })}
        </div>
        <CircularSpeakerPiP size={156} borderColor="#F8FAFC" />
      </div>

      {/* Main Widescreen B-Roll Viewport Card */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          right: 44,
          top: 470,
          height: 900,
          borderRadius: 28,
          background: `radial-gradient(circle at 50% 45%, ${current.bg} 0%, #020617 85%)`,
          border: '2px solid rgba(255,255,255,0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
          boxShadow: '0 28px 70px rgba(0,0,0,0.65)',
        }}
      >
        <div style={{ fontSize: 190 }}>{current.emoji}</div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
          }}
        >
          {current.cn}
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 34,
            color: '#94A3B8',
          }}
        >
          {current.desc}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Sub-scene B: 拟物 ON/OFF 拨动开关 + 动态心电/电压波（切早了 ON ↔ 切晚了 OFF） */
const ToggleSwitchWaveScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isOn = frame >= 34;
  const knobMove = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const knobX = interpolate(knobMove, [0, 1], [0, 152]);

  // Animated voltage heartbeat waveform behind switch
  const wavePts = Array.from({ length: 60 }, (_, i) => {
    const x = 140 + (i / 59) * 800;
    const t = i + frame * 1.2;
    const pulse = Math.sin(t * 0.6) * (isOn ? 16 : 48) + Math.cos(t * 1.9) * (isOn ? 7 : 26);
    return `${x.toFixed(1)},${(1010 + pulse).toFixed(1)}`;
  }).join(' ');

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #1E293B 0%, #0F172A 100%)',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Blurred Speaker Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          filter: 'blur(10px) brightness(0.45)',
        }}
      >
        <SpeakerCutout width={760} height={960} outlineWidth={0} glow={false} label="" />
      </div>

      {/* Central Frosted Glass Overlay Card */}
      <div
        style={{
          width: 820,
          height: 620,
          borderRadius: 36,
          background: 'rgba(15, 23, 42, 0.78)',
          border: `3px solid ${isOn ? '#22C55E' : '#EF4444'}`,
          boxShadow: isOn
            ? '0 24px 70px rgba(34,197,94,0.3)'
            : '0 24px 70px rgba(239,68,68,0.35)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          position: 'relative',
          overflow: 'hidden',
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            color: isOn ? '#86EFAC' : '#FCA5A5',
            letterSpacing: 4,
          }}
        >
          {isOn ? 'TOO EARLY · 误切换' : 'TOO LATE · 掉电宕机'}
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 112,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 12,
          }}
        >
          {isOn ? '切早了' : '切晚了'}
        </div>

        {/* Physical Skeuomorphic Pill Toggle Switch */}
        <div
          style={{
            width: 340,
            height: 156,
            borderRadius: 999,
            background: isOn
              ? 'linear-gradient(90deg, #15803D 0%, #22C55E 100%)'
              : 'linear-gradient(90deg, #DC2626 0%, #B91C1C 100%)',
            border: '6px solid #F8FAFC',
            boxShadow: 'inset 0 8px 18px rgba(0,0,0,0.45), 0 18px 40px rgba(0,0,0,0.45)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: isOn ? 46 : undefined,
              right: isOn ? undefined : 40,
              fontFamily: FONT_MONO,
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
            }}
          >
            {isOn ? 'ON' : 'OFF'}
          </span>
          {/* Sliding 3D Knob */}
          <div
            style={{
              width: 116,
              height: 116,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #CBD5E1 100%)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
              transform: `translateX(${knobX}px)`,
            }}
          />
        </div>
      </div>

      {/* Live Voltage Waveform SVG (placed behind card content) */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 18 }}
      >
        <polyline
          points={wavePts}
          fill="none"
          stroke={isOn ? '#4ADE80' : '#F87171'}
          strokeWidth="5"
          opacity={0.7}
        />
      </svg>
    </AbsoluteFill>
  );
};

/** Sub-scene C: 英文关键词双气泡拆解（Power → 电/电力 + 驾驭/掌控） */
const WordDeconstructionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wordPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const leftBubble = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 13, stiffness: 150 },
  });
  const rightBubble = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #1E3A5F 0%, #0F172A 100%)',
      }}
    >
      {/* Subtle Background Speaker */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 140,
          transform: 'translateX(-50%)',
          opacity: 0.72,
        }}
      >
        <SpeakerCutout width={760} height={960} outlineWidth={0} glow={false} label="" />
      </div>

      {/* Center Bold English Keyword */}
      <div
        style={{
          position: 'absolute',
          top: 720,
          left: 0,
          right: 0,
          textAlign: 'center',
          transform: `scale(${wordPop})`,
          opacity: wordPop,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 184,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 4,
            textShadow: '0 14px 40px rgba(0,0,0,0.55)',
          }}
        >
          Power
        </div>
      </div>

      {/* Dual Meaning Definition Pills */}
      <div
        style={{
          position: 'absolute',
          top: 980,
          left: 84,
          right: 84,
          display: 'flex',
          justifyContent: 'center',
          gap: 36,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: '26px 46px',
            borderRadius: 22,
            background: '#BAE6FD',
            color: '#0369A1',
            fontFamily: FONT_SANS,
            fontSize: 48,
            fontWeight: 900,
            boxShadow: '0 18px 40px rgba(2,132,199,0.35)',
            transform: `translateY(${interpolate(leftBubble, [0, 1], [60, 0])}px) scale(${leftBubble})`,
            opacity: leftBubble,
          }}
        >
          ⚡ 电 / 电力
        </div>

        <div
          style={{
            padding: '26px 46px',
            borderRadius: 22,
            background: '#FEF08A',
            color: '#A16207',
            fontFamily: FONT_SANS,
            fontSize: 48,
            fontWeight: 900,
            boxShadow: '0 18px 40px rgba(202,138,4,0.35)',
            transform: `translateY(${interpolate(rightBubble, [0, 1], [60, 0])}px) scale(${rightBubble})`,
            opacity: rightBubble,
          }}
        >
          👑 驾驭 / 掌控
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface MG08Props {
  showBadge?: boolean;
}

/**
 * MG08: 节奏冲击卡片组（顶部时间轴 + 拟物拨动开关 + 词义双气泡拆解，源自视频6《小Lin说》）
 */
export const MG08RhythmCards: React.FC<MG08Props> = ({
  showBadge = false,
}) => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={70}>
        <TopTimelineTabsScene />
      </Sequence>
      <Sequence from={70} durationInFrames={70}>
        <ToggleSwitchWaveScene />
      </Sequence>
      <Sequence from={140} durationInFrames={70}>
        <WordDeconstructionScene />
      </Sequence>

      {showBadge && (
        <ShowreelBadge
          index="MG-08"
          title="节奏卡 · 时间轴/开关/词义"
          source="参考视频6 · 中段提神"
        />
      )}
    </AbsoluteFill>
  );
};
