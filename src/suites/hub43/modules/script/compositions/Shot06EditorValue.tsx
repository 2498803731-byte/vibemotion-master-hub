import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  HighlighterSpan,
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const shot06Schema = z.object({
  aiReplaces: z.string(),
  humanKeeps: z.string(),
  accentGold: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot06Props = z.infer<typeof shot06Schema>;

export const shot06DefaultProps: Shot06Props = {
  aiReplaces: '手速',
  humanKeeps: '节奏感 & 审美',
  accentGold: '#F4CE47',
  showSafeZone: false,
};

export const Shot06EditorValue: React.FC<Shot06Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase2 = frame >= 92;
  const f2 = Math.max(0, frame - 92);

  const line1 = easeSpring(f2, fps, 6, 15, 130);
  const line2 = easeSpring(f2, fps, 24, 15, 130);
  const line3 = easeSpring(f2, fps, 44, 14, 135);
  const cardAi = easeSpring(f2, fps, 70, 14, 145);
  const cardHuman = easeSpring(f2, fps, 92, 12, 165);
  const goldSweep = clampInterp(f2, [94, 114], [0, 1]);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#0E0F13', overflow: 'hidden' }}>
        {/* PHASE 1 (0-92f): Custom Blender 3D-04 Metal Lanyard ID Badge (剪辑师 · 不可替 · 节奏感/审美) */}
        {!isPhase2 && (
          <AbsoluteFill>
            <Video
              src={staticFile('blender-autoedit/04_lanyard_id_badge.mp4')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              muted
            />
            <AbsoluteFill
              style={{
                backgroundColor: '#0E0F13',
                opacity: clampInterp(frame, [82, 92], [0, 1]),
              }}
            />
          </AbsoluteFill>
        )}

        {/* PHASE 2 (92-240f): MG06 Editorial Cinema Climax & Gold Sweep */}
        {isPhase2 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 38%, #211F1B 0%, #0D0E12 72%)',
              overflow: 'hidden',
            }}
          >
            {/* Giant subtle background editorial typography (MG06 DNA) */}
            <div
              style={{
                position: 'absolute',
                top: 230,
                left: -24,
                fontFamily: FONT_SERIF,
                fontSize: 158,
                fontWeight: 900,
                color: 'rgba(244, 206, 71, 0.055)',
                lineHeight: 0.94,
                letterSpacing: -4,
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}
            >
              RHYTHM
              <br />
              &amp; TASTE
            </div>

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
              {/* Top Sequential Editorial Quotes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13.5,
                    color: props.accentGold,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    opacity: line1,
                  }}
                >
                  THE HUMAN DIRECTOR · 人的设计
                </div>

                {[
                  { text: '你看到的是 AI 在剪', sp: line1, color: 'rgba(255,255,255,0.68)', size: 28 },
                  { text: '但你被哪句话抓住、在哪一秒停顿', sp: line2, color: '#FFFFFF', size: 32 },
                  { text: '全都是人提前设计好的。', sp: line3, color: props.accentGold, size: 35 },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: item.size,
                      fontWeight: 900,
                      color: item.color,
                      lineHeight: 1.32,
                      opacity: item.sp,
                      transform: `translateY(${(1 - item.sp) * 22}px)`,
                    }}
                  >
                    {item.text}
                  </div>
                ))}
              </div>

              {/* Bottom High-Contrast Finale Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Dimmed Card: AI 替的是手速 */}
                <div
                  style={{
                    padding: '18px 22px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    opacity: cardAi,
                    transform: `translateX(${(1 - cardAi) * -28}px)`,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: '#94A3B8', fontWeight: 700 }}>
                      AI REPLACES
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700, color: 'rgba(255,255,255,0.72)', marginTop: 3 }}>
                      AI 替掉的是
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 42,
                      fontWeight: 900,
                      color: 'rgba(255,255,255,0.45)',
                      textDecoration: 'line-through',
                    }}
                  >
                    {props.aiReplaces}
                  </div>
                </div>

                {/* Golden Hero Card: 替不了节奏感和审美 */}
                <div
                  style={{
                    padding: '24px 22px',
                    borderRadius: 20,
                    background: 'linear-gradient(135deg, rgba(244,206,71,0.18) 0%, rgba(28,24,16,0.92) 100%)',
                    border: `2px solid ${props.accentGold}`,
                    boxShadow: '0 18px 46px rgba(244,206,71,0.22)',
                    opacity: cardHuman,
                    transform: `scale(${0.9 + cardHuman * 0.1})`,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: props.accentGold, fontWeight: 900, letterSpacing: 1.5, marginBottom: 8 }}>
                    IRREPLACEABLE · 永远替不了
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 44, fontWeight: 900, color: goldSweep > 0.85 ? '#141518' : '#FFF7D1', lineHeight: 1.25 }}>
                    <HighlighterSpan progress={goldSweep} color={props.accentGold}>
                      {props.humanKeeps}
                    </HighlighterSpan>
                  </div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
