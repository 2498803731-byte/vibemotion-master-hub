import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from 'remotion';
import { z } from 'zod';
import { AlertTriangle, Check, Gift, MessageCircle, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  DieCutSticker,
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  HighlighterSpan,
  PALETTE,
  SAFE_ZONE,
  VerticalStage,
  WashiTape,
} from './components/shared';
import { EtiquetteScrapbookBg } from './components/EditorialOverlays';

export const etiquettePackSchema = z.object({
  issueText: z.string(),
  hookTitle: z.string(),
  mistake1: z.string(),
  mistakeQuote: z.string(),
  scriptLine1: z.string(),
  scriptLine2: z.string(),
  scriptLine3: z.string(),
  ctaTagline: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type EtiquettePackProps = z.infer<typeof etiquettePackSchema>;

export const etiquettePackDefaultProps: EtiquettePackProps = {
  issueText: 'ESTHER · 商务礼仪实战',
  hookTitle: '客户推辞礼物怎么办？',
  mistake1: '第一：强行硬塞给他',
  mistakeQuote: '“我老板一定要送给你！”',
  scriptLine1: '“这是小小心意来的”',
  scriptLine2: '“谢谢你一年来的照顾”',
  scriptLine3: '“不是什么贵重的礼物”',
  ctaTagline: '让对方收得安心，才是最高级的商务礼仪',
  showSafeZone: false,
};

const Scene1MistakeStress: React.FC<EtiquettePackProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const quotePop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 13, stiffness: 170 } });
  const stressPct = interpolate(frame, [26, 62], [18, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <EtiquetteScrapbookBg issueText={props.issueText} sectionTag="GIFT ETIQUETTE" watermark="ETIQUETTE" />
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 48,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            alignItems: 'center',
            gap: 8,
            backgroundColor: PALETTE.crimson,
            color: PALETTE.white,
            padding: '7px 16px',
            borderRadius: 999,
            fontFamily: FONT_SANS,
            fontSize: 16,
            fontWeight: 800,
            boxShadow: '0 6px 16px rgba(184,35,48,0.28)',
          }}
        >
          <AlertTriangle size={16} />
          <span>千万不要做的 2 件事</span>
        </div>

        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 44,
            fontWeight: 900,
            color: PALETTE.ink,
            lineHeight: 1.2,
          }}
        >
          {props.hookTitle}
        </div>

        <div
          style={{
            backgroundColor: PALETTE.ivory,
            borderRadius: 20,
            border: '2px solid rgba(184,35,48,0.38)',
            padding: '22px 22px',
            boxShadow: PALETTE.shadowPaper,
            position: 'relative',
            transform: `translateY(${interpolate(cardPop, [0, 1], [28, 0])}px)`,
            opacity: cardPop,
          }}
        >
          <WashiTape
            width={110}
            height={22}
            rotate={-2}
            delay={4}
            color="rgba(184,35,48,0.68)"
            style={{ position: 'absolute', top: -11, right: 28 }}
          />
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
              }}
            >
              <X size={26} strokeWidth={3} />
            </div>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 700, color: PALETTE.crimson }}>
                MISTAKE 01 · 过度施压
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 900, color: PALETTE.ink }}>
                {props.mistake1}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              backgroundColor: '#FFF5F5',
              border: '1.5px dashed rgba(184,35,48,0.5)',
              borderRadius: 14,
              padding: '11px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              transform: `scale(${quotePop})`,
              opacity: quotePop,
            }}
          >
            <MessageCircle size={20} color={PALETTE.crimson} />
            <span style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 800, color: PALETTE.crimson }}>
              {props.mistakeQuote}
            </span>
          </div>

          <div style={{ marginTop: 18 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 7,
                fontFamily: FONT_SANS,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              <span style={{ color: PALETTE.muted }}>对方心理压力指数</span>
              <span style={{ color: PALETTE.crimson, fontFamily: FONT_MONO }}>
                {Math.round(stressPct)}% · 压力爆表!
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
        </div>

        <DieCutSticker variant="ivory" rotate={-1.5} delay={36} seed={3} withTape padding="14px 18px">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: PALETTE.muted, fontWeight: 700 }}>
                HIGH-EQ TIP · 礼仪边界
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 800, color: PALETTE.ink, marginTop: 2 }}>
                先给台阶，用轻描淡写化解心理负担
              </div>
            </div>
            <Gift size={28} color={PALETTE.crimson} />
          </div>
        </DieCutSticker>
      </div>
    </AbsoluteFill>
  );
};

const Scene2HighEqScript: React.FC<EtiquettePackProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { at: 6, phrase: props.scriptLine1, note: '降低心理负担' },
    { at: 24, phrase: props.scriptLine2, note: '强化正向关系' },
    { at: 42, phrase: props.scriptLine3, note: '消除合规顾虑' },
  ];

  return (
    <AbsoluteFill>
      <EtiquetteScrapbookBg issueText={props.issueText} sectionTag="3-STEP SCRIPT" watermark="GRACE" />
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 56,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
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
          }}
        >
          <Sparkles size={16} />
          <span>高情商三步化解话术</span>
        </div>

        <div
          style={{
            marginTop: 18,
            backgroundColor: 'rgba(27, 22, 20, 0.90)',
            border: `1.5px solid ${PALETTE.gold}`,
            borderRadius: 22,
            padding: '24px 22px',
            boxShadow: PALETTE.shadowCard,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {items.map((item, idx) => {
            const p = spring({ frame: Math.max(0, frame - item.at), fps, config: { damping: 14, stiffness: 170 } });
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 16px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(201,149,62,0.3)',
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    backgroundColor: PALETTE.gold,
                    color: PALETTE.ink,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_MONO,
                    fontWeight: 900,
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  0{idx + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 800, color: PALETTE.ivory }}>
                    {item.phrase}
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: PALETTE.goldLight, marginTop: 3 }}>
                    <Check size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                    {item.note}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Luxury3DCompliance: React.FC<EtiquettePackProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#120D0B' }}>
      <Video
        src={staticFile('blender/luxury_gift_box_3d.mp4')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(18,13,11,0.78) 0%, rgba(18,13,11,0.12) 38%, rgba(18,13,11,0.15) 68%, rgba(18,13,11,0.88) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top + 16,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(201,149,62,0.2)',
            border: `1.5px solid ${PALETTE.goldLight}`,
            borderRadius: 999,
            padding: '6px 14px',
            color: PALETTE.goldLight,
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          <ShieldCheck size={15} />
          <span>BLENDER 3D · 礼仪与合规边界</span>
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: FONT_SERIF,
            fontSize: 38,
            fontWeight: 900,
            color: PALETTE.ivory,
            lineHeight: 1.25,
            textShadow: '0 4px 16px rgba(0,0,0,0.75)',
          }}
        >
          尊重合规红线
          <br />
          <HighlighterSpan startFrame={16} duration={16} color={PALETTE.gold} textColor={PALETTE.ink}>
            退一步更显专业
          </HighlighterSpan>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: SAFE_ZONE.bottom + 24,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          backgroundColor: 'rgba(27,22,20,0.84)',
          border: `1.5px solid ${PALETTE.gold}`,
          borderRadius: 16,
          padding: '14px 18px',
          textAlign: 'center',
          fontFamily: FONT_SERIF,
          fontSize: 22,
          fontWeight: 700,
          color: PALETTE.ivory,
        }}
      >
        {props.ctaTagline}
      </div>
    </AbsoluteFill>
  );
};

export const EtiquetteLuxuryPack: React.FC<EtiquettePackProps> = (props) => {
  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <Sequence from={0} durationInFrames={80}>
        <Scene1MistakeStress {...props} />
      </Sequence>
      <Sequence from={80} durationInFrames={80}>
        <Scene2HighEqScript {...props} />
      </Sequence>
      <Sequence from={160} durationInFrames={80}>
        <Scene3Luxury3DCompliance {...props} />
      </Sequence>
    </VerticalStage>
  );
};
