import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  DotPaperBackground,
  CropMarks,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const shot07Schema = z.object({
  ctaMode: z.enum(['comment', 'group']),
  ctaCommentText: z.string(),
  ctaGroupText: z.string(),
  accentCyan: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot07Props = z.infer<typeof shot07Schema>;

export const shot07DefaultProps: Shot07Props = {
  ctaMode: 'comment',
  ctaCommentText: '评论区扣「口播」领取',
  ctaGroupText: '进我粉丝群直接自取',
  accentCyan: '#00D2FF',
  showSafeZone: false,
};

export const Shot07VerticalCTA: React.FC<Shot07Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase2 = frame >= 92;
  const f2 = Math.max(0, frame - 92);

  // Phase 1: 16:9 saturated vs 9:16 rare spotlight
  const horizFade = clampInterp(frame, [26, 46], [1, 0.32]);
  const vertPop = easeSpring(frame, fps, 34, 12, 165);

  // Phase 2: Glass Folder Pack Opens -> 2 Files Fan Out -> CTA Pill + Step 2 Fast Track
  const folderIn = easeSpring(f2, fps, 4, 14, 145);
  const fanOut = easeSpring(f2, fps, 24, 13, 140);
  const ctaPop = easeSpring(f2, fps, 52, 11, 180);
  const fastTrackIn = easeSpring(f2, fps, 76, 14, 150);

  const ctaLabel = props.ctaMode === 'comment' ? props.ctaCommentText : props.ctaGroupText;

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#ECEBE6', overflow: 'hidden' }}>
        {/* PHASE 1 (0-92f): 16:9 Horizontal Saturated vs 9:16 Vertical Scarcity */}
        {!isPhase2 && (
          <AbsoluteFill>
            <DotPaperBackground bg="#EFEEE9" dotColor="rgba(30,32,38,0.14)" spacing={24} />
            <CropMarks color="rgba(30,32,38,0.26)" />

            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 14,
                bottom: SAFE_ZONE.bottom + 14,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              {/* Top Dimmed Stack: 16:9 横版教程多 */}
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: 18,
                  backgroundColor: '#E1E2E6',
                  border: '1.5px dashed rgba(30,32,40,0.28)',
                  opacity: horizFade,
                  transform: `scale(${0.92 + horizFade * 0.08})`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 800, color: '#64748B' }}>
                    16:9 LANDSCAPE · 泛滥
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 700, color: '#64748B' }}>
                    网上讲的很多
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      style={{
                        flex: 1,
                        aspectRatio: '16 / 9',
                        borderRadius: 9,
                        backgroundColor: '#CFD3DC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        color: '#64748B',
                        fontWeight: 700,
                      }}
                    >
                      16:9 #{n}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Hero: 9:16 竖屏口播全自动（稀缺亮点） */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 24,
                  background: 'linear-gradient(155deg, #101626 0%, #192442 60%, #111829 100%)',
                  border: `2.5px solid ${props.accentCyan}`,
                  boxShadow: '0 24px 56px rgba(16,22,38,0.34)',
                  padding: '24px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  opacity: vertPop,
                  transform: `translateY(${(1 - vertPop) * 44}px) scale(${0.9 + vertPop * 0.1})`,
                }}
              >
                {/* Mini 9:16 Phone Silhouette */}
                <div
                  style={{
                    width: 158,
                    height: 280,
                    borderRadius: 22,
                    border: `2.5px solid ${props.accentCyan}`,
                    background: 'linear-gradient(180deg, rgba(0,210,255,0.22), rgba(91,134,255,0.14))',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    flexShrink: 0,
                    boxShadow: `0 0 28px ${props.accentCyan}40`,
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>
                    9:16
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      fontWeight: 800,
                      color: '#0D1422',
                      backgroundColor: '#F5DA42',
                      padding: '3px 8px',
                      borderRadius: 5,
                    }}
                  >
                    1080×1920
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 14, color: '#B5E9FF', fontWeight: 700 }}>
                    剪映安全区适配
                  </span>
                </div>

                {/* Copy */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      fontFamily: FONT_MONO,
                      fontSize: 12.5,
                      fontWeight: 900,
                      color: '#0D1422',
                      backgroundColor: props.accentCyan,
                      padding: '4px 10px',
                      borderRadius: 6,
                    }}
                  >
                    RARE VERTICAL EDITION
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.24 }}>
                    竖屏口播全自动
                    <br />
                    <span style={{ color: '#F5DA42' }}>市面上很少</span>
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 17, color: 'rgba(220,232,255,0.78)', lineHeight: 1.45 }}>
                    完整竖屏 Skill + 本地 H3 工作流，已全部整理打包。
                  </div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2 (92-210f): Frosted Glass Folder Pack (MG02 DNA) + Interactive CTA */}
        {isPhase2 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 30%, #19243C 0%, #0B0E16 74%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 12,
                bottom: SAFE_ZONE.bottom + 12,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {/* Frosted Glass Folder Visual */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 360,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  opacity: folderIn,
                  transform: `scale(${0.9 + folderIn * 0.1})`,
                }}
              >
                {/* Fanning File Card 1: H3 工作流 */}
                <div
                  style={{
                    position: 'absolute',
                    top: 26 - fanOut * 16,
                    left: 34,
                    width: 245,
                    padding: '16px 16px',
                    borderRadius: 16,
                    background: 'linear-gradient(145deg, #1E3254, #142038)',
                    border: `1.5px solid ${props.accentCyan}`,
                    boxShadow: '0 16px 36px rgba(0,0,0,0.45)',
                    transform: `rotate(${-8 * fanOut}deg) translateY(${(1 - fanOut) * 60}px)`,
                    zIndex: 1,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: props.accentCyan, fontWeight: 800 }}>
                    WORKFLOW.JSON
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
                    本地 H3 竖屏工作流
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 13.5, color: '#9CB8E0', marginTop: 6 }}>
                    一步生成 9:16 口播人像
                  </div>
                </div>

                {/* Fanning File Card 2: 口播动画 Skill */}
                <div
                  style={{
                    position: 'absolute',
                    top: 26 - fanOut * 16,
                    right: 34,
                    width: 245,
                    padding: '16px 16px',
                    borderRadius: 16,
                    background: 'linear-gradient(145deg, #3D3316, #1F1B12)',
                    border: '1.5px solid #F5DA42',
                    boxShadow: '0 16px 36px rgba(0,0,0,0.45)',
                    transform: `rotate(${8 * fanOut}deg) translateY(${(1 - fanOut) * 60}px)`,
                    zIndex: 2,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: '#F5DA42', fontWeight: 800 }}>
                    SKILL.MD
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 900, color: '#FFFFFF', marginTop: 4 }}>
                    竖屏口播动画 Skill
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 13.5, color: '#E8DCB0', marginTop: 6 }}>
                    节奏 · 放大 · 音效全定死
                  </div>
                </div>

                {/* Front Frosted Glass Folder Pocket */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 3,
                    width: '92%',
                    height: 175,
                    borderRadius: 24,
                    background: 'linear-gradient(160deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.07) 100%)',
                    border: '1.5px solid rgba(255,255,255,0.34)',
                    backdropFilter: 'blur(18px)',
                    boxShadow: '0 22px 50px rgba(0,0,0,0.5)',
                    padding: '22px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#A5E8FF', fontWeight: 800 }}>
                      BUNDLE PACK · 2 FILES READY
                    </span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: '#39F28E', fontWeight: 900 }}>
                      FREE
                    </span>
                  </div>
                  <div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>
                      竖屏口播全自动资料包
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: 'rgba(255,255,255,0.68)', marginTop: 4 }}>
                      H3 Workflow + Antigravity Skill (9:16)
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary CTA Button */}
              <div
                style={{
                  width: '100%',
                  padding: '22px 24px',
                  borderRadius: 20,
                  background: 'linear-gradient(90deg, #00D2FF 0%, #5B86FF 55%, #8A5BFF 100%)',
                  boxShadow: '0 16px 42px rgba(91,134,255,0.48)',
                  textAlign: 'center',
                  opacity: ctaPop,
                  transform: `scale(${0.86 + ctaPop * 0.14})`,
                }}
              >
                <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: '#FFFFFF', letterSpacing: 1 }}>
                  {ctaLabel}
                </div>
              </div>

              {/* Fast-Track Tip for Users with Existing Footage */}
              <div
                style={{
                  width: '100%',
                  padding: '15px 18px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(57, 242, 142, 0.12)',
                  border: '1.5px solid #39F28E',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: fastTrackIn,
                  transform: `translateY(${(1 - fastTrackIn) * 18}px)`,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: '#E8FFF2' }}>
                  手上有现成口播素材？
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: '#071810',
                    backgroundColor: '#39F28E',
                    padding: '5px 11px',
                    borderRadius: 8,
                  }}
                >
                  直接从 STEP 02 用 ⚡
                </span>
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
