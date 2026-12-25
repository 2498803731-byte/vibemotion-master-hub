import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const shot05Schema = z.object({
  rule1PauseSec: z.string(),
  rule2ScaleRatio: z.string(),
  accentGold: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot05Props = z.infer<typeof shot05Schema>;

export const shot05DefaultProps: Shot05Props = {
  rule1PauseSec: '0.3s 呼吸停顿',
  rule2ScaleRatio: '1.35× 放大 + 音效',
  accentGold: '#F5DA42',
  showSafeZone: false,
};

export const Shot05SkillAnatomy: React.FC<Shot05Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 84 ? 1 : frame < 210 ? 2 : 3;
  const f2 = Math.max(0, frame - 84);
  const f3 = Math.max(0, frame - 210);

  const qIn = easeSpring(frame, fps, 8, 14, 145);
  const cardIn = easeSpring(f2, fps, 4, 15, 140);
  const r1In = easeSpring(f2, fps, 26, 13, 155);
  const r2In = easeSpring(f2, fps, 64, 13, 155);
  const lockStamp = easeSpring(f2, fps, 98, 10, 200);

  const beltProgress = clampInterp(f3, [8, 82], [0, 1]);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#0B0D14', overflow: 'hidden' }}>
        {/* PHASE 1 (0-84f): Blender 3D-02 DiT Spatiotemporal Cubes (Semantic Locking Metaphor) */}
        {phase === 1 && (
          <AbsoluteFill>
            <Video
              src={staticFile('blender-autoedit/02_dit_spatiotemporal_cubes.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 12,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                opacity: qIn,
                transform: `translateY(${(1 - qIn) * -20}px)`,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '5px 12px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(245,218,66,0.2)',
                  border: `1px solid ${props.accentGold}`,
                  color: props.accentGold,
                  fontFamily: FONT_MONO,
                  fontSize: 13.5,
                  fontWeight: 800,
                  marginBottom: 10,
                }}
              >
                KEY INSIGHT · 关键来了
              </div>
              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: 16,
                  backgroundColor: 'rgba(11, 13, 20, 0.82)',
                  border: '1.5px solid rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div style={{ fontFamily: FONT_SANS, fontSize: 33, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.32 }}>
                  一句话这么多字，
                  <br />
                  AI 凭什么知道<span style={{ color: props.accentGold }}>放大哪个词</span>？
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2 (84-210f): SKILL.md Standard Ruleset Anatomy */}
        {phase === 2 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 25%, #1A2234 0%, #0C0F16 75%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 10,
                bottom: SAFE_ZONE.bottom + 10,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: cardIn,
              }}
            >
              {/* Top Editor Window Header */}
              <div
                style={{
                  borderRadius: 18,
                  backgroundColor: 'rgba(18, 23, 35, 0.96)',
                  border: '1.5px solid rgba(255,255,255,0.15)',
                  overflow: 'hidden',
                  boxShadow: '0 22px 50px rgba(0,0,0,0.45)',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    padding: '13px 18px',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
                    <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
                    <span style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27C93F' }} />
                    <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: '#D6E0F5', marginLeft: 8 }}>
                      口播动画_SKILL.md
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      fontWeight: 900,
                      color: '#0A1A10',
                      backgroundColor: '#39F28E',
                      padding: '4px 10px',
                      borderRadius: 6,
                      opacity: lockStamp,
                      transform: `scale(${0.7 + lockStamp * 0.3})`,
                    }}
                  >
                    🔒 标准全定死
                  </span>
                </div>

                {/* Inner Rules Content */}
                <div style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 20, flex: 1, justifyContent: 'space-around' }}>
                  <div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: '#FF7B85', fontWeight: 800 }}>
                      ✕ 不是 AI 瞎猜
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
                      把剪辑标准提前写进 Skill
                    </div>
                  </div>

                  {/* Rule 01: 转折词控节奏 */}
                  <div
                    style={{
                      padding: '18px 18px',
                      borderRadius: 15,
                      backgroundColor: 'rgba(0, 240, 255, 0.08)',
                      border: '1.5px solid #00F0FF',
                      opacity: r1In,
                      transform: `translateX(${(1 - r1In) * -28}px)`,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#00F0FF', fontWeight: 900 }}>
                        RULE 01 · 转折词控节奏
                      </span>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#0A121C', backgroundColor: '#00F0FF', padding: '3px 9px', borderRadius: 6, fontWeight: 900 }}>
                        ⏸ {props.rule1PauseSec}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                      {['其实', '但是', '关键来了', '所以'].map((w) => (
                        <span
                          key={w}
                          style={{
                            padding: '5px 12px',
                            borderRadius: 8,
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            color: '#FFFFFF',
                            fontFamily: FONT_SANS,
                            fontSize: 19,
                            fontWeight: 800,
                          }}
                        >
                          「{w}」
                        </span>
                      ))}
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: '#B4D6E8' }}>
                      触发动作：切气口留白 + 画面微推 1.08× 制造期待感
                    </div>
                  </div>

                  {/* Rule 02: 核心词放大加音效 */}
                  <div
                    style={{
                      padding: '18px 18px',
                      borderRadius: 15,
                      backgroundColor: 'rgba(245, 218, 66, 0.09)',
                      border: `1.5px solid ${props.accentGold}`,
                      opacity: r2In,
                      transform: `translateX(${(1 - r2In) * 28}px)`,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: props.accentGold, fontWeight: 900 }}>
                        RULE 02 · 核心词放大加音效
                      </span>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#141518', backgroundColor: props.accentGold, padding: '3px 9px', borderRadius: 6, fontWeight: 900 }}>
                        ⚡ {props.rule2ScaleRatio}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                      {['全自动', '只做两步', '节奏感', '审美'].map((w) => (
                        <span
                          key={w}
                          style={{
                            padding: '5px 12px',
                            borderRadius: 8,
                            backgroundColor: 'rgba(245,218,66,0.2)',
                            border: `1px solid ${props.accentGold}`,
                            color: props.accentGold,
                            fontFamily: FONT_SANS,
                            fontSize: 19,
                            fontWeight: 900,
                          }}
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 16, color: '#EAE1B5' }}>
                      触发动作：Spring 弹性放大 + 荧光高亮 + Pop/Ding 精准落点
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 3 (210-300f): Reusable Conveyor Pipeline (换新口播直接丢进去，不用重复教) */}
        {phase === 3 && (
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, #0D1520 0%, #121B2E 50%, #0A0E16 100%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 14,
                bottom: SAFE_ZONE.bottom + 14,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 24,
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#39F28E', fontWeight: 800, letterSpacing: 1.5 }}>
                  WRITE ONCE · REUSE FOREVER
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, color: '#FFFFFF', marginTop: 8 }}>
                  下次换条新口播直接丢进去
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 700, color: props.accentGold, marginTop: 6 }}>
                  根本不用重复教 · 0 提示词返工
                </div>
              </div>

              {/* Conveyor Pipeline Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { id: '新口播 #02', topic: 'AI 工具测评口播', doneAt: 0.22 },
                  { id: '新口播 #03', topic: '行业趋势深度干货', doneAt: 0.52 },
                  { id: '新口播 #04', topic: '爆款产品种草实测', doneAt: 0.80 },
                ].map((item, idx) => {
                  const sp = easeSpring(f3, fps, 10 + idx * 14, 14, 150);
                  const isDone = beltProgress >= item.doneAt;
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px 18px',
                        borderRadius: 15,
                        backgroundColor: isDone ? 'rgba(57, 242, 142, 0.12)' : 'rgba(255,255,255,0.05)',
                        border: `1.5px solid ${isDone ? '#39F28E' : 'rgba(255,255,255,0.16)'}`,
                        opacity: sp,
                        transform: `translateX(${(1 - sp) * -32}px)`,
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: isDone ? '#39F28E' : '#94A3B8', fontWeight: 800 }}>
                          {item.id} → SKILL AUTO-RUN
                        </div>
                        <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: '#FFFFFF', marginTop: 3 }}>
                          {item.topic}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: '6px 13px',
                          borderRadius: 9,
                          backgroundColor: isDone ? '#39F28E' : 'rgba(255,255,255,0.1)',
                          color: isDone ? '#081710' : '#CBD5E1',
                          fontFamily: FONT_MONO,
                          fontSize: 14,
                          fontWeight: 900,
                        }}
                      >
                        {isDone ? '✓ 一键出片' : '排队中...'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
