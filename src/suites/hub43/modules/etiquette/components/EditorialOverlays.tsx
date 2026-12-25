import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AlertTriangle,
  Building2,
  Check,
  Clock,
  Gift,
  Heart,
  Hotel,
  MessageCircle,
  Sparkles,
  Tv,
  X,
} from 'lucide-react';
import {
  DieCutSticker,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  getBoilTransform,
  HighlighterSpan,
  PALETTE,
  SAFE_ZONE,
  SparkleIcon,
  WashiTape,
} from './shared';

/** Helper for clean fade-out at the end of a beat */
function useExitFade(frame: number, endFrame: number, fadeFrames = 10) {
  return interpolate(frame, [endFrame - fadeFrames, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

/* ============================================================================
 * WARM EDITORIAL SCRAPBOOK BACKGROUND (used during framed talking-head beats)
 * ========================================================================== */
export const EtiquetteScrapbookBg: React.FC<{
  issueText?: string;
  sectionTag?: string;
  watermark?: string;
}> = ({
  issueText = 'ESTHER · 商务礼仪实战',
  sectionTag = 'GIFT ETIQUETTE',
  watermark = 'ETIQUETTE',
}) => {
  const frame = useCurrentFrame();
  const bx1 = 110 + Math.sin(frame / 55) * 24;
  const by1 = 310 + Math.cos(frame / 62) * 18;
  const bx2 = 540 + Math.cos(frame / 48) * 22;
  const by2 = 850 + Math.sin(frame / 58) * 20;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.paper, overflow: 'hidden' }}>
      {/* Warm ivory fine dot-grid + subtle editorial rule grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(rgba(184, 35, 48, 0.14) 1.1px, transparent 1.1px),
            linear-gradient(to right, rgba(201, 149, 62, 0.09) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(201, 149, 62, 0.09) 1px, transparent 1px)
          `,
          backgroundSize: '18px 18px, 54px 54px, 54px 54px',
        }}
      />

      {/* Soft warm floating luxury blobs */}
      <div
        style={{
          position: 'absolute',
          left: bx1 - 150,
          top: by1 - 150,
          width: 300,
          height: 300,
          borderRadius: '50%',
          backgroundColor: 'rgba(201, 149, 62, 0.10)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: bx2 - 170,
          top: by2 - 170,
          width: 340,
          height: 340,
          borderRadius: '50%',
          backgroundColor: 'rgba(184, 35, 48, 0.07)',
        }}
      />

      {/* Giant subtle editorial serif watermark */}
      <div
        style={{
          position: 'absolute',
          left: -24,
          top: 410,
          fontFamily: FONT_SERIF,
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: 136,
          letterSpacing: 8,
          color: PALETTE.gold,
          opacity: 0.095,
          transform: 'rotate(-7deg)',
          whiteSpace: 'nowrap',
        }}
      >
        {watermark}
      </div>

      {/* Left & right vertical editorial binding dashed rules */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top,
          bottom: SAFE_ZONE.bottom - 20,
          left: 24,
          borderLeft: '1.5px dashed rgba(201,149,62,0.34)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top,
          bottom: SAFE_ZONE.bottom - 20,
          right: 24,
          borderRight: '1.5px dashed rgba(201,149,62,0.34)',
        }}
      />

      {/* Top editorial masthead bar inside safe zone */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 2,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 7,
          borderBottom: '1.5px solid rgba(201, 149, 62, 0.42)',
          fontFamily: FONT_MONO,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 1.6,
          color: PALETTE.muted,
        }}
      >
        <span style={{ color: PALETTE.crimson }}>{issueText}</span>
        <span>{sectionTag}</span>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1 (f 0..201): Nameplate + B-Roll Magazine Hook + Decline Sticker
 * ========================================================================== */
export const Beat01HookOverlay: React.FC<{
  hookTitle: string;
  mentorName: string;
}> = ({ hookTitle, mentorName }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1A: Intro Nameplate (0..38)
  const nameIn = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  const nameOut = interpolate(frame, [30, 38], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // 1B: B-Roll Magazine Cover Title (36..129)
  const brollLocal = frame - 36;
  const titlePop = spring({ frame: Math.max(0, brollLocal), fps, config: { damping: 13, stiffness: 160 } });
  const brollOut = interpolate(frame, [120, 129], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // 1C: Decline Sticker (130..201)
  const declineOut = useExitFade(frame, 201, 10);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 40 }}>
      {/* 1A: Esther Nameplate Pill in lower-left chest zone (never covers face) */}
      {frame < 40 && (
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left,
            top: 760,
            opacity: nameIn * nameOut,
            transform: `translateX(${interpolate(nameIn, [0, 1], [-40, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backgroundColor: 'rgba(27, 22, 20, 0.80)',
              backdropFilter: 'blur(10px)',
              border: `1.5px solid ${PALETTE.goldLight}`,
              borderRadius: 16,
              padding: '12px 20px',
              boxShadow: PALETTE.shadowCard,
            }}
          >
            <div
              style={{
                width: 6,
                height: 36,
                borderRadius: 3,
                backgroundColor: PALETTE.crimsonBright,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 26,
                  fontWeight: 700,
                  color: PALETTE.ivory,
                  letterSpacing: 1.5,
                  lineHeight: 1.1,
                }}
              >
                {mentorName}
              </div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 14,
                  fontWeight: 600,
                  color: PALETTE.goldLight,
                  letterSpacing: 1.2,
                  marginTop: 3,
                }}
              >
                香港资深商务礼仪导师
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1B: B-Roll Editorial Magazine Cover Header (inspired by 封面2.jpg & MG04) */}
      {frame >= 36 && frame <= 130 && (
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 8,
            left: SAFE_ZONE.left,
            width: SAFE_ZONE.width,
            opacity: titlePop * brollOut,
            transform: `translateY(${interpolate(titlePop, [0, 1], [-28, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              backgroundColor: PALETTE.crimson,
              color: PALETTE.white,
              padding: '5px 14px',
              borderRadius: 999,
              fontFamily: FONT_SANS,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.2,
              boxShadow: '0 6px 18px rgba(184,35,48,0.45)',
            }}
          >
            <Gift size={15} />
            <span>年末送礼实战</span>
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_SERIF,
              fontSize: 48,
              fontWeight: 900,
              color: PALETTE.white,
              lineHeight: 1.18,
              letterSpacing: 2,
              textShadow: '0 5px 18px rgba(0,0,0,0.68), 0 2px 4px rgba(0,0,0,0.8)',
            }}
          >
            {hookTitle}
          </div>

          <div
            style={{
              marginTop: 10,
              display: 'inline-block',
              backgroundColor: 'rgba(250, 245, 238, 0.94)',
              padding: '6px 14px',
              borderRadius: 10,
              boxShadow: PALETTE.shadowCard,
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 800,
              color: PALETTE.ink,
            }}
          >
            给大客户送礼，
            <HighlighterSpan startFrame={56} duration={16} color={PALETTE.goldLight} textColor={PALETTE.crimson}>
              当场被推辞？
            </HighlighterSpan>
          </div>
        </div>
      )}

      {/* 1C: Floating Die-Cut Speech Bubble Sticker (130..201, upper headroom clear of face) */}
      {frame >= 130 && frame <= 201 && (
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 8,
            left: SAFE_ZONE.left + 8,
            opacity: declineOut,
          }}
        >
          <DieCutSticker variant="ivory" rotate={-2.2} delay={130} seed={2} withTape padding="10px 18px">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  backgroundColor: PALETTE.crimson,
                  color: PALETTE.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_SANS,
                  fontWeight: 900,
                  fontSize: 17,
                }}
              >
                !
              </div>
              <div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 12, fontWeight: 700, color: PALETTE.muted }}>
                  客户客气推辞
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, color: PALETTE.ink }}>
                  “太客气了，真的不用…”
                </div>
              </div>
            </div>
          </DieCutSticker>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2A (f 201..273): Kinetic Question Stamp "告别尴尬" (full-screen A-roll)
 * ========================================================================== */
export const Beat02QuestionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 201 || frame > 273) return null;

  const local = frame - 201;
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 170 } });
  const stampPop = spring({ frame: Math.max(0, local - 34), fps, config: { damping: 10, stiffness: 200 } });
  const out = useExitFade(frame, 273, 8);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 40, opacity: out }}>
      {/* Upper headroom band (y=158..250, strictly above Esther's head) */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 6,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px)`,
          opacity: pop,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(27,22,20,0.82)',
            border: `1.5px solid ${PALETTE.gold}`,
            borderRadius: 12,
            padding: '8px 16px',
            boxShadow: PALETTE.shadowCard,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: PALETTE.goldLight, fontWeight: 700 }}>
            HOW TO HANDLE
          </span>
          <span style={{ color: 'rgba(255,255,255,0.35)' }}>|</span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: PALETTE.ivory }}>
            怎么处理才不尴尬？
          </span>
        </div>
      </div>

      {/* Lower-chest impact stamp right when she says "才没那么尴尬呢" */}
      {local >= 34 && (
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left + 12,
            top: 750,
            transform: `scale(${interpolate(stampPop, [0, 1], [1.38, 1])}) rotate(-2.5deg)`,
            opacity: stampPop,
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.ivory,
              border: `3px solid ${PALETTE.crimson}`,
              borderRadius: 16,
              padding: '10px 22px',
              boxShadow: PALETTE.shadowCard,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Sparkles size={22} color={PALETTE.crimson} />
            <span style={{ fontFamily: FONT_SERIF, fontSize: 30, fontWeight: 900, color: PALETTE.ink }}>
              高情商
              <HighlighterSpan startFrame={240} duration={14} color={PALETTE.goldLight} textColor={PALETTE.crimson}>
                破局指南
              </HighlighterSpan>
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2B + BEAT 3 (f 273..675): Scrapbook Editorial Top Canvas — "2大雷区"
 * (Esther is framed cleanly below at y=538..942 in Polaroid/Viewfinder!)
 * ========================================================================== */
export const Beat03MistakesCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 273 || frame > 675) return null;

  const enter = spring({ frame: frame - 273, fps, config: { damping: 14, stiffness: 165 } });
  const exit = useExitFade(frame, 675, 10);

  // Stage A: Intro Warning Banner (273..353)
  // Stage B: Mistake 01 — 硬塞给对方 + 压力值飙红 (354..542)
  // Stage C: Mistake 02 — 一推就秒收 + 气氛僵住 (543..675)
  const isIntro = frame < 354;
  const isM1 = frame >= 354 && frame < 543;
  const isM2 = frame >= 543;

  const m1Pop = spring({ frame: Math.max(0, frame - 354), fps, config: { damping: 13, stiffness: 170 } });
  const quote1Pop = spring({ frame: Math.max(0, frame - 408), fps, config: { damping: 12, stiffness: 175 } });
  const stressPct = interpolate(frame, [475, 512], [18, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const m2Pop = spring({ frame: Math.max(0, frame - 543), fps, config: { damping: 13, stiffness: 170 } });
  const freezePop = spring({ frame: Math.max(0, frame - 612), fps, config: { damping: 11, stiffness: 190 } });
  const boil = getBoilTransform(frame, 7);

  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE_ZONE.top + 38,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.width,
        zIndex: 35,
        opacity: enter * exit,
      }}
    >
      {/* Persistent Top Chapter Strip */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: PALETTE.crimson,
            color: PALETTE.white,
            padding: '6px 14px',
            borderRadius: 10,
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1,
            boxShadow: '0 6px 16px rgba(184,35,48,0.28)',
          }}
        >
          <AlertTriangle size={16} />
          <span>千万不要做的 2 件事</span>
        </div>

        {/* Step dots 01 / 02 */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[1, 2].map((n) => {
            const active = (n === 1 && isM1) || (n === 2 && isM2);
            const done = n === 1 && isM2;
            return (
              <div
                key={n}
                style={{
                  padding: '4px 11px',
                  borderRadius: 8,
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 800,
                  backgroundColor: active ? PALETTE.ink : done ? 'rgba(184,35,48,0.16)' : 'rgba(36,29,26,0.08)',
                  color: active ? PALETTE.goldLight : done ? PALETTE.crimson : PALETTE.muted,
                  border: active ? `1.5px solid ${PALETTE.gold}` : '1.5px solid transparent',
                }}
              >
                ✕ 0{n}
              </div>
            );
          })}
        </div>
      </div>

      {/* STAGE A: Big Warning Title Card (273..353) */}
      {isIntro && (
        <div
          style={{
            backgroundColor: PALETTE.ivory,
            borderRadius: 20,
            border: `2px solid ${PALETTE.crimson}`,
            padding: '26px 24px',
            boxShadow: PALETTE.shadowPaper,
            position: 'relative',
            transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
          }}
        >
          <WashiTape width={116} height={24} rotate={-1.8} delay={282} color="rgba(184,35,48,0.68)" style={{ position: 'absolute', top: -12, right: 32 }} />
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: PALETTE.crimson, letterSpacing: 2 }}>
            AVOID THESE 2 MISTAKES
          </div>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 40, fontWeight: 900, color: PALETTE.ink, marginTop: 8, lineHeight: 1.25 }}>
            送礼被拒，这{' '}
            <span style={{ color: PALETTE.crimson, fontSize: 48 }}>2</span> 件事
            <br />
            <HighlighterSpan startFrame={315} duration={16} color="rgba(184,35,48,0.22)" textColor={PALETTE.crimson}>
              千万不要做！
            </HighlighterSpan>
          </div>
        </div>
      )}

      {/* STAGE B: Mistake 01 — 硬塞给他 + Pressure Meter (354..542) */}
      {isM1 && (
        <div
          style={{
            backgroundColor: PALETTE.ivory,
            borderRadius: 20,
            border: '2px solid rgba(184,35,48,0.35)',
            padding: '20px 22px',
            boxShadow: PALETTE.shadowPaper,
            position: 'relative',
            transform: `translateY(${interpolate(m1Pop, [0, 1], [28, 0])}px) scale(${interpolate(m1Pop, [0, 1], [0.94, 1])})`,
            opacity: m1Pop,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: PALETTE.crimson,
                color: PALETTE.white,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <X size={26} strokeWidth={3} />
            </div>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: PALETTE.crimson }}>
                MISTAKE 01 · 过度施压
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: PALETTE.ink }}>
                第一：强行硬塞给他
              </div>
            </div>
          </div>

          {/* Example Quote Bubble (appears at f 408) */}
          {frame >= 408 && (
            <div
              style={{
                marginTop: 14,
                backgroundColor: '#FFF5F5',
                border: '1.5px dashed rgba(184,35,48,0.5)',
                borderRadius: 14,
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transform: `scale(${quote1Pop})`,
                opacity: quote1Pop,
              }}
            >
              <MessageCircle size={20} color={PALETTE.crimson} />
              <span style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 800, color: PALETTE.crimson }}>
                “我老板一定要送给你！”
              </span>
            </div>
          )}

          {/* Animated Client Stress Meter (appears at f 474) */}
          {frame >= 474 && (
            <div style={{ marginTop: 14 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 6,
                  fontFamily: FONT_SANS,
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                <span style={{ color: PALETTE.muted }}>对方心理压力指数</span>
                <span style={{ color: PALETTE.crimson, fontFamily: FONT_MONO }}>
                  {Math.round(stressPct)}% · 压力极大!
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: 16,
                  borderRadius: 999,
                  backgroundColor: 'rgba(36,29,26,0.1)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${stressPct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${PALETTE.gold}, ${PALETTE.crimsonBright})`,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* STAGE C: Mistake 02 — 一推就马上收回 + 气氛僵住 (543..675) */}
      {isM2 && (
        <div
          style={{
            backgroundColor: PALETTE.ivory,
            borderRadius: 20,
            border: '2px solid rgba(184,35,48,0.35)',
            padding: '20px 22px',
            boxShadow: PALETTE.shadowPaper,
            transform: `translate(${boil.dx * 0.5}px, ${interpolate(m2Pop, [0, 1], [28, 0])}px)`,
            opacity: m2Pop,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: PALETTE.crimson,
                color: PALETTE.white,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <X size={26} strokeWidth={3} />
            </div>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: PALETTE.crimson }}>
                MISTAKE 02 · 反应过急
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 31, fontWeight: 900, color: PALETTE.ink }}>
                第二：一推就马上收回
              </div>
            </div>
          </div>

          {/* Freeze / Awkwardness Visual Badge (f 612+) */}
          {frame >= 606 && (
            <div
              style={{
                marginTop: 16,
                backgroundColor: PALETTE.espresso,
                borderRadius: 14,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transform: `scale(${freezePop})`,
                opacity: freezePop,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: PALETTE.goldLight, letterSpacing: 1.5 }}>
                  RESULT · 现场气氛
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: PALETTE.white, marginTop: 2 }}>
                  瞬间冷场 · <span style={{ color: '#FF7B85' }}>尴尬又僵硬</span>
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#9AD0DF',
                  border: '1.5px solid #9AD0DF',
                  borderRadius: 10,
                  padding: '6px 12px',
                }}
              >
                -10℃ 僵
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * BEAT 4 (f 675..849): Frosted-Glass High-EQ 3-Step Script Card (Full-Screen A-Roll)
 * Positioned in lower-chest zone (y=650..925) so Esther's face stays 100% clear!
 * ========================================================================== */
export const Beat04ScriptCardOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 675 || frame > 849) return null;

  const enter = spring({ frame: frame - 675, fps, config: { damping: 14, stiffness: 160 } });
  const exit = useExitFade(frame, 849, 10);

  const items = [
    { at: 696, phrase: '“这是小小心意来的”', note: '降低心理负担' },
    { at: 744, phrase: '“谢谢你一年来的照顾”', note: '强化正向关系' },
    { at: 792, phrase: '“不是什么贵重的礼物”', note: '消除合规顾虑' },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 40, opacity: enter * exit }}>
      {/* Sleek top headroom pill */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 8,
          left: SAFE_ZONE.left,
          transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: PALETTE.emerald,
            color: PALETTE.white,
            padding: '7px 16px',
            borderRadius: 999,
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 800,
            boxShadow: '0 6px 18px rgba(37,105,88,0.42)',
          }}
        >
          <Check size={17} strokeWidth={3} />
          <span>正确示范 · 3步降压话术</span>
        </div>
      </div>

      {/* Lower-chest frosted glass card (y=655..925, completely below Esther's chin & above subtitles) */}
      <div
        style={{
          position: 'absolute',
          left: SAFE_ZONE.left,
          top: 660,
          width: SAFE_ZONE.width,
          backgroundColor: 'rgba(250, 245, 238, 0.92)',
          backdropFilter: 'blur(12px)',
          borderRadius: 20,
          border: `2px solid ${PALETTE.gold}`,
          padding: '16px 18px',
          boxShadow: PALETTE.shadowCard,
          transform: `translateY(${interpolate(enter, [0, 1], [32, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((item, idx) => {
            const active = frame >= item.at;
            const current =
              frame >= item.at && (idx === items.length - 1 || frame < items[idx + 1].at);
            const itemSpring = spring({
              frame: Math.max(0, frame - item.at),
              fps,
              config: { damping: 13, stiffness: 185 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 12,
                  backgroundColor: current
                    ? PALETTE.espresso
                    : active
                      ? 'rgba(37, 105, 88, 0.11)'
                      : 'rgba(36, 29, 26, 0.04)',
                  border: current
                    ? `1.5px solid ${PALETTE.goldLight}`
                    : '1.5px solid transparent',
                  opacity: active ? 1 : 0.36,
                  transform: active ? `scale(${interpolate(itemSpring, [0, 1], [0.94, 1])})` : 'scale(0.98)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: current ? PALETTE.goldLight : active ? PALETTE.emerald : '#C7BEB5',
                      color: current ? PALETTE.espresso : PALETTE.white,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 21,
                      fontWeight: 800,
                      color: current ? PALETTE.ivory : PALETTE.ink,
                    }}
                  >
                    {item.phrase}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 13,
                    fontWeight: 700,
                    color: current ? PALETTE.goldLight : PALETTE.emerald,
                    flexShrink: 0,
                  }}
                >
                  {item.note}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5 (f 849..1158):
 *   5A (849..1062): Blender 4.2 3D Luxury Gift Box + 3 HK Compliance Badges
 *   5B (1062..1158): Back to A-Roll close-up + "不收礼物 ≠ 不领情" Insight Banner
 * ========================================================================== */
export const Beat05Compliance3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 849 || frame > 1158) return null;

  const is3D = frame < 1062;
  const local3D = frame - 849;
  const fadeIn3D = interpolate(local3D, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut3D = interpolate(frame, [1052, 1062], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const badges = [
    { at: 880, label: '香港公营机构', sub: 'PUBLIC SECTOR', Icon: Building2 },
    { at: 915, label: '星级酒店集团', sub: 'HOSPITALITY', Icon: Hotel },
    { at: 943, label: '传媒与上市公司', sub: 'MEDIA & CORP', Icon: Tv },
  ];

  const rulePop = spring({ frame: Math.max(0, frame - 980), fps, config: { damping: 12, stiffness: 180 } });

  // 5B Insight Banner (1062..1158)
  const insightPop = spring({ frame: Math.max(0, frame - 1064), fps, config: { damping: 12, stiffness: 175 } });
  const insightOut = useExitFade(frame, 1158, 8);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 42 }}>
      {is3D && (
        <AbsoluteFill style={{ opacity: fadeIn3D * fadeOut3D, backgroundColor: PALETTE.espressoDeep }}>
          {/* Custom Blender 4.2 EEVEE Next 3D Luxury Gift Box Clip (smooth 0.56x cinematic motion across 213f) */}
          <Sequence from={849} durationInFrames={215} layout="none">
            <OffthreadVideo
              src={staticFile('blender/luxury_gift_box_3d.mp4')}
              muted
              playbackRate={0.56}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(local3D, [0, 213], [1.02, 1.07])})`,
              }}
            />
          </Sequence>

          {/* Subtle dark editorial vignette for crisp legibility */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(18,14,13,0.72) 0%, rgba(18,14,13,0.12) 32%, rgba(18,14,13,0.18) 62%, rgba(18,14,13,0.88) 100%)',
            }}
          />

          {/* Top Safe-Zone Title */}
          <div style={{ position: 'absolute', top: SAFE_ZONE.top + 10, left: SAFE_ZONE.left, width: SAFE_ZONE.width }}>
            <div
              style={{
                display: 'inline-block',
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: PALETTE.goldLight,
                letterSpacing: 2,
                borderBottom: `1.5px solid ${PALETTE.gold}`,
                paddingBottom: 4,
              }}
            >
              COMPLIANCE INSIGHT · 行业规限
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_SERIF,
                fontSize: 36,
                fontWeight: 900,
                color: PALETTE.ivory,
                textShadow: '0 4px 16px rgba(0,0,0,0.65)',
              }}
            >
              为什么客户会当场婉拒？
            </div>
          </div>

          {/* 3 Staggered Frosted Industry Badges (positioned cleanly below the 3D gift box, y=675..845) */}
          <div
            style={{
              position: 'absolute',
              top: 685,
              left: SAFE_ZONE.left,
              width: SAFE_ZONE.width,
              display: 'flex',
              gap: 10,
            }}
          >
            {badges.map(({ at, label, sub, Icon }, idx) => {
              const p = spring({ frame: Math.max(0, frame - at), fps, config: { damping: 12, stiffness: 180 } });
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    backgroundColor: 'rgba(27, 22, 20, 0.84)',
                    backdropFilter: 'blur(10px)',
                    border: `1.5px solid ${PALETTE.gold}`,
                    borderRadius: 14,
                    padding: '12px 10px',
                    textAlign: 'center',
                    transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px) scale(${p})`,
                    opacity: p,
                    boxShadow: PALETTE.shadowCard,
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      margin: '0 auto 6px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(236, 200, 125, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} color={PALETTE.goldLight} />
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: PALETTE.ivory }}>
                    {label}
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: PALETTE.goldLight, marginTop: 2 }}>
                    {sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Red Compliance Rule Stamp Bar (f 980+) */}
          {frame >= 980 && (
            <div
              style={{
                position: 'absolute',
                top: 822,
                left: SAFE_ZONE.left,
                width: SAFE_ZONE.width,
                transform: `scale(${rulePop})`,
                opacity: rulePop,
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(184, 35, 48, 0.92)',
                  border: `1.5px solid ${PALETTE.goldLight}`,
                  borderRadius: 14,
                  padding: '12px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  boxShadow: '0 10px 26px rgba(184,35,48,0.45)',
                }}
              >
                <AlertTriangle size={20} color={PALETTE.goldLight} />
                <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 900, color: PALETTE.white }}>
                  明文规限：不可收取高价礼品
                </span>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* 5B: Back to A-Roll close-up + Crisp Core Insight Banner (1062..1158, lower-chest zone) */}
      {!is3D && (
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left,
            top: 740,
            width: SAFE_ZONE.width,
            opacity: insightPop * insightOut,
            transform: `translateY(${interpolate(insightPop, [0, 1], [24, 0])}px) scale(${interpolate(insightPop, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(27, 22, 20, 0.88)',
              border: `2px solid ${PALETTE.goldLight}`,
              borderRadius: 18,
              padding: '16px 22px',
              boxShadow: PALETTE.shadowCard,
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: PALETTE.goldLight, letterSpacing: 2 }}>
              KEY MINDSET · 职场读心
            </div>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: PALETTE.ivory, marginTop: 6 }}>
              他不收礼物{' '}
              <span style={{ color: PALETTE.crimsonBright, fontFamily: FONT_SANS, padding: '0 4px' }}>≠</span>{' '}
              <HighlighterSpan startFrame={1108} duration={16} color={PALETTE.gold} textColor={PALETTE.white}>
                不领你的情
              </HighlighterSpan>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 6 (f 1158..1506):
 *   6A (1158..1245): Question Sticker (Full-screen A-roll)
 *   6B (1245..1350): Emerald Action Step Card (Full-screen A-roll)
 *   6C (1350..1506): Editorial Framed Serif Quotation Card (Scrapbook mode!)
 * ========================================================================== */
export const Beat06GracefulExitOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1158 || frame > 1506) return null;

  const isQ = frame < 1245;
  const isAction = frame >= 1245 && frame < 1350;
  const isQuote = frame >= 1350;

  const actPop = spring({ frame: Math.max(0, frame - 1245), fps, config: { damping: 13, stiffness: 170 } });
  const plusPop = spring({ frame: Math.max(0, frame - 1305), fps, config: { damping: 12, stiffness: 185 } });
  const quoteEnter = spring({ frame: Math.max(0, frame - 1350), fps, config: { damping: 14, stiffness: 160 } });
  const quoteExit = useExitFade(frame, 1506, 10);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 40 }}>
      {/* 6A: Question Die-Cut Sticker (upper headroom, clear of face) */}
      {isQ && (
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 8,
            left: SAFE_ZONE.left,
            opacity: useExitFade(frame, 1245, 8),
          }}
        >
          <DieCutSticker variant="dark" rotate={-1.4} delay={1158} seed={4} padding="10px 18px">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  backgroundColor: PALETTE.goldLight,
                  color: PALETTE.espresso,
                  fontFamily: FONT_MONO,
                  fontWeight: 900,
                  fontSize: 16,
                  padding: '2px 8px',
                  borderRadius: 6,
                }}
              >
                Q
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 800, color: PALETTE.ivory }}>
                对方仍然坚持拒收怎么办？
              </span>
            </div>
          </DieCutSticker>
        </div>
      )}

      {/* 6B: Action Step Card (lower-chest zone y=715..880) */}
      {isAction && (
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left,
            top: 720,
            width: SAFE_ZONE.width,
            opacity: actPop * useExitFade(frame, 1350, 8),
            transform: `translateY(${interpolate(actPop, [0, 1], [26, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(250, 245, 238, 0.94)',
              borderRadius: 18,
              border: `2px solid ${PALETTE.emerald}`,
              padding: '16px 20px',
              boxShadow: PALETTE.shadowCard,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: PALETTE.emerald,
                  color: PALETTE.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={22} strokeWidth={3} />
              </div>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: PALETTE.emerald, fontWeight: 700 }}>
                  STEP 01
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: PALETTE.ink }}>
                  大方先收回
                </div>
              </div>
            </div>

            {frame >= 1305 && (
              <div
                style={{
                  backgroundColor: PALETTE.crimson,
                  color: PALETTE.white,
                  borderRadius: 12,
                  padding: '8px 14px',
                  fontFamily: FONT_SANS,
                  fontSize: 19,
                  fontWeight: 800,
                  transform: `scale(${plusPop})`,
                  opacity: plusPop,
                }}
              >
                + 记住补一句!
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6C: Editorial Framed Serif Quotation Card (Scrapbook top canvas, y=190..515) */}
      {isQuote && (
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 38,
            left: SAFE_ZONE.left,
            width: SAFE_ZONE.width,
            opacity: quoteEnter * quoteExit,
            transform: `translateY(${interpolate(quoteEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.ivory,
              borderRadius: 22,
              border: `2px solid ${PALETTE.gold}`,
              padding: '22px 24px',
              boxShadow: PALETTE.shadowPaper,
              position: 'relative',
            }}
          >
            <WashiTape width={118} height={24} rotate={1.8} delay={1358} style={{ position: 'absolute', top: -12, left: 32 }} />
            <div
              style={{
                position: 'absolute',
                right: 18,
                top: 4,
                fontFamily: FONT_SERIF,
                fontSize: 96,
                lineHeight: 1,
                color: PALETTE.gold,
                opacity: 0.22,
              }}
            >
              ”
            </div>

            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: PALETTE.emerald, letterSpacing: 1.8 }}>
              ✓ 优雅退场万能话术 · 直接抄作业
            </div>

            <div
              style={{
                marginTop: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                fontFamily: FONT_SERIF,
                fontSize: 27,
                fontWeight: 900,
                color: PALETTE.ink,
                lineHeight: 1.35,
              }}
            >
              <div style={{ opacity: frame >= 1356 ? 1 : 0.28 }}>
                “<HighlighterSpan startFrame={1358} duration={14} color={PALETTE.goldLight}>我也明白的</HighlighterSpan>，”
              </div>
              <div style={{ opacity: frame >= 1398 ? 1 : 0.28 }}>
                “希望给你<HighlighterSpan startFrame={1404} duration={16} color={PALETTE.goldLight}>交份心意</HighlighterSpan>，”
              </div>
              <div style={{ opacity: frame >= 1448 ? 1 : 0.28 }}>
                “无论如何，都很感谢你<HighlighterSpan startFrame={1460} duration={18} color="rgba(184,35,48,0.22)" textColor={PALETTE.crimson}>今年的支持</HighlighterSpan>。”
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 7 (f 1506..1662): MG03 Timeline Scrubber + B-Roll Polaroid Callback
 * ========================================================================== */
export const Beat07TimingOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1506 || frame > 1662) return null;

  const enter = spring({ frame: frame - 1506, fps, config: { damping: 14, stiffness: 165 } });
  const exit = useExitFade(frame, 1662, 10);

  // Playhead scrubs smoothly from "会谈进行中" to "会谈完结后 · 人少时" right on cue
  const progress = interpolate(frame, [1520, 1595], [14, 84], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const arrived = frame >= 1590;

  // Small B-Roll Polaroid callback in lower-left chest zone (1576..1662)
  const polaroidPop = spring({ frame: Math.max(0, frame - 1576), fps, config: { damping: 12, stiffness: 165 } });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 40, opacity: enter * exit }}>
      {/* Upper Headroom Timeline Bar (y=154..250, strictly above Esther's head) */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 4,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          backgroundColor: 'rgba(250, 245, 238, 0.94)',
          borderRadius: 16,
          border: `1.5px solid ${PALETTE.gold}`,
          padding: '12px 18px',
          boxShadow: PALETTE.shadowCard,
          transform: `translateY(${interpolate(enter, [0, 1], [-22, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: FONT_SANS, fontSize: 15, fontWeight: 900, color: PALETTE.ink }}>
            <Clock size={16} color={PALETTE.crimson} />
            <span>送礼黄金时机</span>
          </div>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 13,
              fontWeight: 800,
              color: arrived ? PALETTE.emerald : PALETTE.muted,
            }}
          >
            {arrived ? '✓ 会谈完结后 · 人少私密' : '选择最佳节点…'}
          </span>
        </div>

        {/* Track */}
        <div style={{ position: 'relative', height: 22, display: 'flex', alignItems: 'center' }}>
          <div style={{ width: '100%', height: 6, borderRadius: 3, backgroundColor: 'rgba(36,29,26,0.14)' }}>
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                borderRadius: 3,
                background: `linear-gradient(90deg, ${PALETTE.gold}, ${PALETTE.emerald})`,
              }}
            />
          </div>
          {/* Playhead thumb */}
          <div
            style={{
              position: 'absolute',
              left: `${progress}%`,
              marginLeft: -10,
              width: 20,
              height: 20,
              borderRadius: '50%',
              backgroundColor: arrived ? PALETTE.emerald : PALETTE.gold,
              border: '3px solid #FFFFFF',
              boxShadow: '0 3px 10px rgba(0,0,0,0.28)',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 4,
            fontFamily: FONT_SANS,
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          <span style={{ color: PALETTE.muted }}>✕ 当众 / 会谈中</span>
          <span style={{ color: arrived ? PALETTE.emerald : PALETTE.ink, fontWeight: 900 }}>
            ✓ 会谈后 · 人少时再送
          </span>
        </div>
      </div>

      {/* Tactile B-Roll Polaroid Callback Sticker in lower-left (f 1576..1662, never covers face) */}
      {frame >= 1576 && (
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left + 4,
            top: 675,
            width: 196,
            backgroundColor: PALETTE.ivory,
            padding: '10px 10px 30px',
            borderRadius: 10,
            boxShadow: PALETTE.shadowCard,
            transform: `rotate(-4deg) scale(${polaroidPop})`,
            opacity: polaroidPop,
          }}
        >
          <WashiTape width={78} height={18} rotate={4} delay={1582} style={{ position: 'absolute', top: -9, left: 58 }} />
          <div style={{ width: '100%', height: 192, borderRadius: 4, overflow: 'hidden', backgroundColor: '#111', position: 'relative' }}>
            <Sequence from={1576} durationInFrames={90} layout="none">
              <OffthreadVideo
                src={staticFile('media/broll.mp4')}
                muted
                startFrom={12}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%' }}
              />
            </Sequence>
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 7,
              left: 12,
              right: 12,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONT_SANS,
              fontSize: 12,
              fontWeight: 800,
              color: PALETTE.ink,
            }}
          >
            <span>私下递交更体面</span>
            <span style={{ color: PALETTE.crimson }}>♥</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 8 (f 1662..1857): MG06 Luxury Golden Climax Quote + Follow CTA Pill
 * ========================================================================== */
export const Beat08ClimaxAndCTA: React.FC<{
  mentorName: string;
  ctaText: string;
}> = ({ mentorName, ctaText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 1662) return null;

  const quoteIn = spring({ frame: frame - 1662, fps, config: { damping: 14, stiffness: 155 } });
  const strikeWidth = interpolate(frame, [1695, 1715], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const comfortPop = spring({ frame: Math.max(0, frame - 1726), fps, config: { damping: 11, stiffness: 185 } });
  const quoteOut = interpolate(frame, [1772, 1784], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const ctaPop = spring({ frame: Math.max(0, frame - 1776), fps, config: { damping: 12, stiffness: 170 } });
  const btnPulse = 1 + Math.sin(Math.max(0, frame - 1790) / 5) * 0.045;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 42 }}>
      {/* Soft top luxury vignette during climax */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 360,
          background: 'linear-gradient(180deg, rgba(18,14,13,0.68) 0%, rgba(18,14,13,0) 100%)',
          opacity: quoteIn,
        }}
      />

      {/* 8A: Golden Climax Quote Card (1662..1784, lower-chest zone y=690..910 + top watermark) */}
      {frame <= 1786 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: SAFE_ZONE.top + 8,
              left: SAFE_ZONE.left,
              width: SAFE_ZONE.width,
              textAlign: 'center',
              opacity: quoteIn * quoteOut,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SERIF,
                fontStyle: 'italic',
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: 6,
                color: PALETTE.goldLight,
                opacity: 0.38,
              }}
            >
              ETIQUETTE
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: SAFE_ZONE.left,
              top: 695,
              width: SAFE_ZONE.width,
              opacity: quoteIn * quoteOut,
              transform: `translateY(${interpolate(quoteIn, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(24, 19, 17, 0.88)',
                backdropFilter: 'blur(12px)',
                borderRadius: 20,
                border: `1.5px solid ${PALETTE.gold}`,
                padding: '20px 24px',
                boxShadow: PALETTE.shadowCard,
                textAlign: 'center',
                position: 'relative',
              }}
            >
              <SparkleIcon size={30} color={PALETTE.goldLight} delay={1726} style={{ position: 'absolute', right: -12, top: -12 }} />
              <div style={{ fontFamily: FONT_SERIF, fontSize: 27, fontWeight: 700, color: 'rgba(250,245,238,0.82)' }}>
                礼仪不是让人{' '}
                <span style={{ position: 'relative', display: 'inline-block', color: 'rgba(255,255,255,0.52)' }}>
                  拘束
                  <span
                    style={{
                      position: 'absolute',
                      left: -3,
                      top: '52%',
                      height: 3.5,
                      width: `${strikeWidth}%`,
                      backgroundColor: PALETTE.crimsonBright,
                      borderRadius: 2,
                    }}
                  />
                </span>
              </div>

              {frame >= 1724 && (
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: FONT_SERIF,
                    fontSize: 34,
                    fontWeight: 900,
                    color: PALETTE.ivory,
                    transform: `scale(${interpolate(comfortPop, [0, 1], [0.85, 1])})`,
                    opacity: comfortPop,
                  }}
                >
                  而是让彼此都感到{' '}
                  <span
                    style={{
                      display: 'inline-block',
                      color: PALETTE.goldLight,
                      fontSize: 40,
                      textShadow: '0 0 22px rgba(236,200,125,0.55)',
                    }}
                  >
                    舒服
                  </span>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* 8B: Elegant Follow CTA Card (1776..1857, lower-chest zone y=745..880) */}
      {frame >= 1776 && (
        <div
          style={{
            position: 'absolute',
            left: SAFE_ZONE.left,
            top: 745,
            width: SAFE_ZONE.width,
            opacity: ctaPop,
            transform: `translateY(${interpolate(ctaPop, [0, 1], [34, 0])}px) scale(${interpolate(ctaPop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(250, 245, 238, 0.96)',
              borderRadius: 20,
              border: `2px solid ${PALETTE.gold}`,
              padding: '16px 20px',
              boxShadow: PALETTE.shadowCard,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 25, fontWeight: 900, color: PALETTE.ink }}>
                {mentorName} · 商务礼仪
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 15, fontWeight: 700, color: PALETTE.muted, marginTop: 3 }}>
                {ctaText}
              </div>
            </div>
            <div
              style={{
                backgroundColor: PALETTE.crimson,
                color: PALETTE.white,
                borderRadius: 999,
                padding: '10px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: FONT_SANS,
                fontSize: 18,
                fontWeight: 900,
                boxShadow: '0 6px 18px rgba(184,35,48,0.45)',
                transform: `scale(${btnPulse})`,
              }}
            >
              <Heart size={16} fill="#FFFFFF" />
              <span>+ 关注</span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
