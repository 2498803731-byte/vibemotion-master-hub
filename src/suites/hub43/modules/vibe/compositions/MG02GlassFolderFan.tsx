import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  DotPaperBackground,
  CropMarks,
  SAFE_ZONE,
  FONT_SANS,
  FONT_SERIF,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const mg02Schema = z.object({
  folderTitle: z.string(),
  fileMeta: z.string(),
  timecode: z.string(),
  fpsLabel: z.string(),
  frameIndexLabel: z.string(),
  accentColor: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type MG02Props = z.infer<typeof mg02Schema>;

export const mg02DefaultProps: MG02Props = {
  folderTitle: '人像视频',
  fileMeta: 'upload_node_9.MP4',
  timecode: '00:07:11',
  fpsLabel: '24 fps',
  frameIndexLabel: '009',
  accentColor: '#1B1C20',
  showSafeZone: false,
};

const CARD_PALETTES = [
  'linear-gradient(155deg, #2C2735, #7B4C4D, #E2B59A)',
  'linear-gradient(155deg, #1E2C36, #4C6B73, #C9D8D3)',
  'linear-gradient(155deg, #312622, #8E6342, #E6C79C)',
];

export const MG02GlassFolderFan: React.FC<MG02Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const folderExit = clampInterp(frame, [66, 78], [1, 0]);
  const fanEnter = easeSpring(frame, fps, 74, 15, 110);
  const fanSpread = easeSpring(frame, fps, 88, 16, 85);

  const cards = [
    { angle: -15, tx: -112, ty: -42, delay: 6, label: 'CLIP_01' },
    { angle: 2, tx: 0, ty: -102, delay: 14, label: 'CLIP_02' },
    { angle: 16, tx: 112, ty: -38, delay: 22, label: 'CLIP_03' },
  ];

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#ECEBE6', overflow: 'hidden' }}>
        <DotPaperBackground bg="#ECEBE6" dotColor="rgba(40,40,36,0.16)" spacing={22} />
        <CropMarks size={20} />

        {/* Architectural bezier guide lines spanning full 9:16 vertical space */}
        <svg width="720" height="1280" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <path
            d="M -20 260 Q 170 370, 340 310 T 740 340"
            fill="none"
            stroke="rgba(40,40,38,0.28)"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
          <path
            d="M 80 720 C 70 890, 260 980, 560 850"
            fill="none"
            stroke="rgba(40,40,38,0.22)"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
          <text x="64" y="495" fill="rgba(40,40,38,0.45)" fontSize="22" fontFamily={FONT_MONO} textDecoration="underline">
            176
          </text>
          <text x="556" y="525" fill="rgba(40,40,38,0.45)" fontSize="22" fontFamily={FONT_MONO} textDecoration="underline">
            150
          </text>
        </svg>

        {/* PHASE 1: FROSTED GLASS FOLDER (centered cleanly in Safe Zone) */}
        {frame < 80 && (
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
              opacity: folderExit,
              transform: `scale(${0.92 + folderExit * 0.08})`,
            }}
          >
            <div style={{ position: 'relative', width: 440, height: 470 }}>
              <div
                style={{
                  position: 'absolute',
                  bottom: 52,
                  left: 32,
                  width: 376,
                  height: 224,
                  borderRadius: 24,
                  background: 'linear-gradient(180deg, rgba(190,188,182,0.5), rgba(160,158,154,0.35))',
                  border: '1px solid rgba(255,255,255,0.6)',
                }}
              />

              {cards.map((c, idx) => {
                const p = easeSpring(frame, fps, c.delay, 14, 105);
                const dock = clampInterp(frame, [44, 62], [0, 1]);
                const yOffset = (1 - p) * -280 + c.ty + dock * 68;
                const xOffset = c.tx * (1 - dock * 0.25);
                return (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      left: 130,
                      top: 118,
                      width: 178,
                      height: 238,
                      borderRadius: 16,
                      backgroundColor: '#FFFFFF',
                      padding: 7,
                      boxShadow: '0 22px 42px rgba(0,0,0,0.18)',
                      transform: `translate(${xOffset}px, ${yOffset}px) rotate(${c.angle * (1 - dock * 0.35)}deg) scale(${0.85 + p * 0.15})`,
                      opacity: p,
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 11,
                        background: CARD_PALETTES[idx],
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          top: 28,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: 72,
                          height: 72,
                          borderRadius: '50%',
                          background: 'radial-gradient(circle at 40% 35%, #FDE5D2, #C98B72 70%)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 10,
                          left: 10,
                          fontFamily: FONT_MONO,
                          fontSize: 12,
                          color: 'rgba(255,255,255,0.85)',
                          backgroundColor: 'rgba(0,0,0,0.32)',
                          padding: '3px 7px',
                          borderRadius: 5,
                        }}
                      >
                        {c.label}
                      </div>
                    </div>
                  </div>
                );
              })}

              <div
                style={{
                  position: 'absolute',
                  bottom: 42,
                  left: 26,
                  width: 388,
                  height: 208,
                  borderRadius: 24,
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.72) 0%, rgba(232,230,225,0.52) 60%, rgba(255,255,255,0.68) 100%)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1.8px solid rgba(255,255,255,0.85)',
                  boxShadow: '0 24px 48px rgba(0,0,0,0.16), inset 0 2px 12px rgba(255,255,255,0.85)',
                  padding: '26px 24px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  zIndex: 10,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 800, color: '#1C1D20' }}>
                    {props.folderTitle}
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#5E5E58', marginTop: 4 }}>
                    {props.fileMeta}
                  </div>
                </div>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: props.accentColor,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 32,
                    fontWeight: 300,
                    boxShadow: '0 10px 22px rgba(0,0,0,0.28)',
                  }}
                >
                  +
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PHASE 2: 13-CARD RADIAL FRAME FAN SPREAD (inside Safe Zone) */}
        {frame >= 74 && (
          <div
            style={{
              position: 'absolute',
              top: SAFE_ZONE.top,
              bottom: SAFE_ZONE.bottom,
              left: SAFE_ZONE.left,
              right: SAFE_ZONE.right,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: fanEnter,
            }}
          >
            <svg width="580" height="400" style={{ position: 'absolute', top: 110, pointerEvents: 'none' }}>
              {Array.from({ length: 25 }).map((_, i) => {
                const deg = -60 + (i / 24) * 120;
                const rad = ((deg - 90) * Math.PI) / 180;
                const r1 = 210;
                const r2 = i % 3 === 0 ? 228 : 219;
                return (
                  <line
                    key={i}
                    x1={290 + Math.cos(rad) * r1}
                    y1={340 + Math.sin(rad) * r1}
                    x2={290 + Math.cos(rad) * r2}
                    y2={340 + Math.sin(rad) * r2}
                    stroke="rgba(30,30,28,0.32)"
                    strokeWidth={i % 3 === 0 ? 2 : 1}
                    opacity={fanSpread}
                  />
                );
              })}
            </svg>

            <div style={{ position: 'relative', width: 224, height: 300, marginTop: -24 }}>
              {Array.from({ length: 13 }).map((_, i) => {
                const offset = i - 6;
                const abs = Math.abs(offset);
                const rot = offset * 5.8 * fanSpread;
                const tx = offset * 23 * fanSpread;
                const ty = abs * abs * 1.9 * fanSpread;
                const isCenter = offset === 0;
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 16,
                      backgroundColor: '#FFFFFF',
                      padding: 8,
                      boxShadow: isCenter ? '0 24px 48px rgba(0,0,0,0.24)' : '0 10px 22px rgba(0,0,0,0.12)',
                      transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${isCenter ? 1 : 0.94 - abs * 0.015})`,
                      zIndex: 20 - abs,
                      border: '1px solid rgba(0,0,0,0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        borderRadius: 10,
                        background: `linear-gradient(${145 + offset * 6}deg, #252630 0%, #6D4E58 55%, #DFB396 100%)`,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {isCenter && (
                        <>
                          <div
                            style={{
                              position: 'absolute',
                              top: 38,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              width: 88,
                              height: 88,
                              borderRadius: '50%',
                              background: 'radial-gradient(circle at 38% 35%, #FFE7D4, #C88972 70%)',
                            }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              top: 120,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              width: 134,
                              height: 112,
                              borderRadius: '60px 60px 12px 12px',
                              background: 'linear-gradient(180deg, #F4F1EB, #23242B 58%)',
                            }}
                          />
                        </>
                      )}
                    </div>
                    {isCenter && (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '9px 6px 2px',
                          fontFamily: FONT_MONO,
                          fontSize: 12.5,
                          color: '#4E4E4A',
                          fontWeight: 600,
                        }}
                      >
                        <span>{props.timecode}</span>
                        <span>{props.fpsLabel}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 68, textAlign: 'center', opacity: fanSpread }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#6E6D66', letterSpacing: 3 }}>
                [ FRAME SEQUENCE ]
              </div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 28, fontStyle: 'italic', color: '#45443E', marginTop: 8 }}>
                {props.frameIndexLabel}
              </div>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </VerticalStage>
  );
};
