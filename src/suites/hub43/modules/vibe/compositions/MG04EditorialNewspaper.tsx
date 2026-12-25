import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  HighlighterSpan,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const mg04Schema = z.object({
  mastheadCn: z.string(),
  mastheadEn: z.string(),
  year: z.string(),
  headline: z.string(),
  statHighlight: z.string(),
  bottomFeatureTitle: z.string(),
  highlightColor: z.string(),
  soundCardTitle: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG04Props = z.infer<typeof mg04Schema>;

export const mg04DefaultProps: MG04Props = {
  mastheadCn: '影像观察',
  mastheadEn: 'NANO MOTION PICTURES',
  year: '2026',
  headline: '冲击，传到银幕之外',
  statHighlight: '月收入超 10 亿元',
  bottomFeatureTitle: 'Seedance 2.0',
  highlightColor: '#F5DA42',
  soundCardTitle: 'Tokyo · Sora / 2024',
  showSafeZone: false,
};

export const MG04EditorialNewspaper: React.FC<MG04Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const paperScale =
    frame < 30
      ? clampInterp(frame, [0, 30], [0.92, 1.0])
      : frame < 62
        ? clampInterp(frame, [30, 56], [1.0, 1.16])
        : clampInterp(frame, [62, 85], [1.16, 1.02]);

  const paperTx =
    frame < 30
      ? 0
      : frame < 62
        ? clampInterp(frame, [30, 56], [0, -18])
        : clampInterp(frame, [62, 85], [-18, 8]);

  const paperTy =
    frame < 30
      ? 0
      : frame < 62
        ? clampInterp(frame, [30, 56], [0, 22])
        : clampInterp(frame, [62, 85], [22, -55]);

  const hi1 = clampInterp(frame, [26, 48], [0, 1]);
  const hi2 = clampInterp(frame, [42, 62], [0, 1]);
  const hi3 = clampInterp(frame, [64, 82], [0, 1]);

  const soundIn = easeSpring(frame, fps, 92, 15, 120);
  const isMuted = frame >= 118;
  const mutePop = easeSpring(frame, fps, 118, 12, 180);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#69655E', overflow: 'hidden' }}>
        {/* PHASE 1: TAPED BROADSHEET NEWSPAPER (centered strictly within Safe Zone) */}
        {frame < 96 && (
          <AbsoluteFill
            style={{
              background: 'linear-gradient(175deg, #6E6A63 0%, #58544E 55%, #4A4641 100%)',
              opacity: clampInterp(frame, [88, 96], [1, 0]),
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'repeating-linear-gradient(178deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 24px)',
              }}
            />

            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top,
                bottom: SAFE_ZONE.bottom,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 548,
                  height: 770,
                  backgroundColor: '#F3F1EA',
                  boxShadow: '0 32px 72px rgba(0,0,0,0.45)',
                  transform: `translate(${paperTx}px, ${paperTy}px) scale(${paperScale}) rotate(-1.1deg)`,
                  padding: '30px 28px 26px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  color: '#1A1B1D',
                }}
              >
                <div style={{ position: 'absolute', top: -14, left: 26, width: 88, height: 28, backgroundColor: 'rgba(232,222,184,0.78)', transform: 'rotate(-2deg)', boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }} />
                <div style={{ position: 'absolute', top: -14, right: 34, width: 96, height: 28, backgroundColor: 'rgba(232,222,184,0.78)', transform: 'rotate(3deg)', boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }} />
                <div style={{ position: 'absolute', bottom: -14, left: 46, width: 92, height: 26, backgroundColor: 'rgba(232,222,184,0.76)', transform: 'rotate(1deg)' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '3px solid #1A1B1D', paddingBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                    <span style={{ fontFamily: FONT_SERIF, fontSize: 44, fontWeight: 900, letterSpacing: 2 }}>{props.mastheadCn}</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 10.5, color: '#454540', maxWidth: 105, lineHeight: 1.25 }}>{props.mastheadEn}</span>
                  </div>
                  <span style={{ fontFamily: FONT_SERIF, fontSize: 38, fontWeight: 800 }}>{props.year}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 11, color: '#5A5952', padding: '6px 0 12px', borderBottom: '1px solid #1A1B1D' }}>
                  <span>十二月 / 年度回顾</span>
                  <span>人工智能与电影工业</span>
                  <span>YEAR IN REVIEW · 01</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14, marginTop: 14, paddingBottom: 16, borderBottom: '2px solid #1A1B1D' }}>
                  <div>
                    <div
                      style={{
                        height: 175,
                        background: 'linear-gradient(135deg, #1E2023 0%, #52565B 55%, #16181A 100%)',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 62% 24%, rgba(255,255,255,0.62), transparent 58%)' }} />
                      <div style={{ width: 90, height: 90, borderRadius: '50%', backgroundColor: '#121315', position: 'relative', zIndex: 2, transform: 'translate(-22px, 16px)' }} />
                      <div style={{ position: 'absolute', bottom: 8, right: 10, fontFamily: FONT_MONO, fontSize: 10, color: 'rgba(255,255,255,0.75)' }}>AI 生成电影级画面</div>
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 11, color: '#64635C', marginTop: 6 }}>
                      图一：当电影级的影像可以在一张书桌上完成。
                    </div>
                  </div>

                  <div style={{ borderLeft: '1px solid rgba(26,27,29,0.28)', paddingLeft: 12, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontFamily: FONT_SERIF, fontSize: 21, fontWeight: 800, borderBottom: '1.5px solid #1A1B1D', paddingBottom: 4 }}>数字与争议</div>
                      <div style={{ marginTop: 10, backgroundColor: '#4E5859', color: '#E8ECEC', padding: '9px 9px', fontFamily: FONT_MONO, fontSize: 10, lineHeight: 1.45 }}>
                        “AI video platforms scale past 1B monthly revenue milestone.”
                      </div>
                    </div>
                    <div style={{ marginTop: 10 }}>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 12, color: '#555' }}>行业快讯 · 报道</div>
                      <div style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, marginTop: 4 }}>
                        <HighlighterSpan progress={hi1} color={props.highlightColor}>
                          {props.statHighlight}
                        </HighlighterSpan>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '18px 0 14px', borderBottom: '1.5px solid #1A1B1D' }}>
                  <div style={{ fontFamily: FONT_SERIF, fontSize: 40, fontWeight: 900, letterSpacing: 1 }}>
                    <HighlighterSpan progress={hi2} color={props.highlightColor}>
                      {props.headline}
                    </HighlighterSpan>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 0.9fr', gap: 12, padding: '14px 0', borderBottom: '2px solid #1A1B1D', flex: 1 }}>
                  <div style={{ borderRight: '1px solid rgba(26,27,29,0.2)', paddingRight: 10 }}>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 12, fontWeight: 800 }}>广告 / 行业观察</div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 12, color: '#3E3E3A', marginTop: 6, lineHeight: 1.5 }}>
                      当文字抽卡进化为全模态导演工具，创作壁垒正在以月为单位被重构。
                    </div>
                  </div>
                  <div style={{ borderRight: '1px solid rgba(26,27,29,0.2)', paddingRight: 10 }}>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 12, fontWeight: 800 }}>技术 / 架构迭代</div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 12, color: '#3E3E3A', marginTop: 6, lineHeight: 1.5 }}>
                      从 U-Net 逐帧去噪到 DiT 时空块与原生音画同轨，世界模型已浮出水面。
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: FONT_SERIF, fontSize: 17, fontWeight: 800 }}>这一年</div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: '#454540', marginTop: 6, lineHeight: 1.55 }}>
                      对每个创作者而言，省下来的时间，又能带来什么？
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14 }}>
                  <div>
                    <div style={{ fontFamily: FONT_SERIF, fontSize: 36, fontWeight: 900 }}>
                      <HighlighterSpan progress={hi3} color={props.highlightColor}>
                        {props.bottomFeatureTitle}
                      </HighlighterSpan>
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#555', marginTop: 4 }}>
                      2026 年 2 月正式发布 · 技术报告
                    </div>
                  </div>
                  <div style={{ fontFamily: FONT_SERIF, fontSize: 22, fontWeight: 700, color: '#3A3A36' }}>年初</div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 2: DARK "SOUND ON -> SOUND OFF" KINETIC CARD (within Safe Zone) */}
        {frame >= 92 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 35%, #2C2E34 0%, #141519 100%)',
              opacity: soundIn,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: SAFE_ZONE.top + 16,
                bottom: SAFE_ZONE.bottom + 16,
                left: SAFE_ZONE.left,
                right: SAFE_ZONE.right,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 94, fontWeight: 900, color: '#FFFFFF', lineHeight: 0.94, letterSpacing: -3 }}>
                    Sound
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 94,
                      fontWeight: 900,
                      color: isMuted ? '#F5DA42' : '#FFFFFF',
                      lineHeight: 0.96,
                      letterSpacing: -3,
                      transform: `scale(${isMuted ? 0.92 + mutePop * 0.08 : 1})`,
                      transformOrigin: 'left center',
                    }}
                  >
                    {isMuted ? 'Off' : 'On'}
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontFamily: FONT_SANS, fontSize: 17, color: 'rgba(255,255,255,0.65)', marginTop: 22 }}>
                  <div>街头环境声</div>
                  <div style={{ fontSize: 13.5, marginTop: 4, opacity: 0.7 }}>本片拟音 / 因果缺失</div>
                </div>
              </div>

              <div
                style={{
                  position: 'relative',
                  alignSelf: 'center',
                  width: '100%',
                  height: 310,
                  transform: `rotate(-3deg) translateY(${(1 - soundIn) * 60}px)`,
                  borderRadius: 18,
                  backgroundColor: '#ECEBE6',
                  padding: 15,
                  boxShadow: '0 30px 70px rgba(0,0,0,0.55)',
                  display: 'grid',
                  gridTemplateColumns: '1.45fr 1fr',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    borderRadius: 12,
                    background: 'linear-gradient(140deg, #1E2538, #4D3F64 55%, #C95B82)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 14,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: '#FFF', backgroundColor: 'rgba(0,0,0,0.45)', padding: '5px 10px', borderRadius: 6 }}>
                    {props.soundCardTitle}
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: 12,
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 12,
                    border: '1px solid rgba(0,0,0,0.08)',
                  }}
                >
                  <svg width="88" height="88" viewBox="0 0 96 96">
                    <polygon points="16,36 34,36 54,18 54,78 34,60 16,60" fill="#18191D" />
                    {!isMuted ? (
                      <>
                        <path d="M 64 34 Q 74 48 64 62" fill="none" stroke="#18191D" strokeWidth="6" strokeLinecap="round" />
                        <path d="M 74 24 Q 88 48 74 72" fill="none" stroke="#18191D" strokeWidth="6" strokeLinecap="round" />
                      </>
                    ) : (
                      <>
                        <line x1="63" y1="36" x2="85" y2="58" stroke="#E0433E" strokeWidth="7" strokeLinecap="round" />
                        <line x1="85" y1="36" x2="63" y2="58" stroke="#E0433E" strokeWidth="7" strokeLinecap="round" />
                      </>
                    )}
                  </svg>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: isMuted ? '#E0433E' : '#18191D' }}>
                    {isMuted ? 'AUDIO MUTED' : 'LIVE AUDIO'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 15, color: 'rgba(255,255,255,0.58)' }}>
                <span style={{ color: '#F5DA42', fontWeight: 700 }}>▸ {props.soundCardTitle}</span>
                <span>PIXEL PHYSICS ONLY</span>
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
