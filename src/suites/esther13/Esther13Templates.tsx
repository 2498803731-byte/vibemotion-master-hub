import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const EST_W = 1080;
export const EST_H = 1920;
export const EST_FPS = 30;

export const EST_BRAND = {
  gold: '#D3B464',
  teal: '#367588',
  tealDark: '#234F5D',
  black: '#141618',
  white: '#FFFFFF',
  paper: '#FAF9F6',
  muted: '#5F6B75',
};

const FONT_SERIF = '"Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
const FONT_SANS = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const FONT_MONO = '"Consolas", "SFMono-Regular", monospace';

const SafeStage: React.FC<{ children: React.ReactNode; showSafeZone?: boolean; bg?: string }> = ({
  children,
  showSafeZone = false,
  bg = EST_BRAND.paper,
}) => (
  <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
    <div style={{ width: 720, height: 1280, transform: 'scale(1.5)', transformOrigin: 'top left', position: 'relative' }}>
      {children}
      {showSafeZone && (
        <div
          style={{
            position: 'absolute',
            left: 40,
            top: 152,
            width: 584,
            height: 864,
            border: '2px dashed rgba(0, 240, 255, 0.78)',
            boxSizing: 'border-box',
            pointerEvents: 'none',
            zIndex: 999,
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 6,
              right: 8,
              fontSize: 11,
              fontFamily: FONT_MONO,
              color: '#00F0FF',
              background: 'rgba(0,0,0,0.65)',
              padding: '2px 6px',
              borderRadius: 4,
            }}
          >
            DOUYIN / JIANYING SAFE ZONE
          </span>
        </div>
      )}
    </div>
  </AbsoluteFill>
);

const Stepper: React.FC<{ step: 1 | 2 | 3 | 4; brandLabel?: string; light?: boolean }> = ({
  step,
  brandLabel = 'ESTHER',
  light = true,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 156,
      left: 40,
      width: 584,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 8,
      borderBottom: light ? '1px solid rgba(20,22,24,0.12)' : '1px solid rgba(255,255,255,0.18)',
      zIndex: 40,
    }}
  >
    <div style={{ display: 'flex', gap: 9 }}>
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          style={{
            width: n === step ? 32 : 22,
            height: 22,
            borderRadius: 99,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 800,
            backgroundColor: n === step ? EST_BRAND.teal : n < step ? EST_BRAND.gold : 'rgba(20,22,24,0.08)',
            color: n === step ? '#FFF' : n < step ? '#141618' : '#6A727B',
          }}
        >
          0{n}
        </div>
      ))}
    </div>
    <span style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, letterSpacing: 1.8, color: light ? EST_BRAND.teal : EST_BRAND.gold }}>
      {brandLabel}
    </span>
  </div>
);

/** Reusable editorial portrait frame placeholder for standalone template preview */
const PortraitPlaceholder: React.FC<{ left: number; top: number; width: number; height: number; rotate?: number }> = ({
  left,
  top,
  width,
  height,
  rotate = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width,
      height,
      padding: 8,
      boxSizing: 'border-box',
      borderRadius: 12,
      backgroundColor: '#FFF',
      border: '1.5px solid rgba(211,180,100,0.85)',
      boxShadow: '0 16px 36px rgba(14,18,22,0.22)',
      transform: rotate ? `rotate(${rotate}deg)` : 'none',
      zIndex: 35,
    }}
  >
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 8,
        overflow: 'hidden',
        position: 'relative',
        background: 'linear-gradient(155deg, #2D3741 0%, #192028 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <div style={{ width: 64, height: 64, borderRadius: '50%', border: `2px solid ${EST_BRAND.gold}`, background: 'rgba(211,180,100,0.16)' }} />
      <div style={{ width: 112, height: 52, borderRadius: '56px 56px 12px 12px', background: 'rgba(255,255,255,0.12)' }} />
      <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: EST_BRAND.gold, letterSpacing: 1.4, marginTop: 4 }}>
        SPEAKER A-ROLL
      </span>
    </div>
  </div>
);

/* 01: B-Roll Safe-Zone Top-Right Hero Title */
export const EST01BRollTitle: React.FC<{ badge: string; headline: string; accentTeal: string; accentGold: string; showSafeZone?: boolean }> = ({
  badge = '年末送礼',
  headline = '客户推辞礼物怎么办？',
  accentTeal = EST_BRAND.teal,
  accentGold = EST_BRAND.gold,
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const barW = interpolate(frame, [10, 42], [0, 176], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#1B1F24">
      <Img
        src={staticFile('esther-assets/card_push_gift.jpg')}
        style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.68)' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,20,22,0.68) 0%, rgba(16,20,22,0.12) 45%, rgba(16,20,22,0.5) 100%)' }} />
      <div
        style={{
          position: 'absolute',
          top: 86,
          left: 36,
          width: 584,
          textAlign: 'right',
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div style={{ display: 'inline-block', backgroundColor: accentTeal, color: '#FFF', padding: '6px 18px', borderRadius: 8, fontFamily: FONT_SANS, fontSize: 19, fontWeight: 800, letterSpacing: 2 }}>
          {badge}
        </div>
        <div style={{ marginTop: 10, fontFamily: FONT_SERIF, fontSize: 52, fontWeight: 900, color: '#FFF', lineHeight: 1.15, whiteSpace: 'nowrap', textShadow: '0 5px 22px rgba(0,0,0,0.68)' }}>
          {headline}
        </div>
        <div style={{ marginTop: 12, marginLeft: 'auto', width: barW, height: 5, backgroundColor: accentGold, borderRadius: 3 }} />
      </div>
    </SafeStage>
  );
};

/* 02: Elastic Lively Speech Bubble */
export const EST02SpeechBubble: React.FC<{ quoteText: string; accentTeal: string; accentGold: string; showSafeZone?: boolean }> = ({
  quoteText = '“太客气了，不用了”',
  accentTeal = EST_BRAND.teal,
  accentGold = EST_BRAND.gold,
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10.5, stiffness: 185 } });
  const bobY = Math.sin(frame / 6.5) * 4.5;
  const swayRot = -1.6 + Math.sin(frame / 9) * 1.4;
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#1E242B">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, #2F3A44 0%, #161A20 100%)' }} />
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 44,
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [-24, 0]) + bobY}px) rotate(${swayRot}deg) scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: 'rgba(255,255,255,0.96)',
            border: `2px solid ${accentGold}`,
            borderLeftWidth: 7,
            borderLeftColor: accentTeal,
            borderRadius: 16,
            padding: '15px 26px',
            boxShadow: '0 16px 36px rgba(14,18,22,0.32)',
          }}
        >
          <span style={{ fontFamily: FONT_SANS, fontSize: 28, fontWeight: 900, color: EST_BRAND.black, letterSpacing: 1 }}>{quoteText}</span>
        </div>
      </div>
    </SafeStage>
  );
};

/* 03 & 09: Vogue Champagne Luminous Editorial Portrait Mask (EN & CN Striped-to-Solid!) */
export const EST03VoguePortraitMask: React.FC<{
  bigWord: string;
  isChinese: boolean;
  bottomWatermark: string;
  cardLeftImage: string;
  cardLeftLabel: string;
  cardRightImage: string;
  cardRightLabel: string;
  showSafeZone?: boolean;
}> = ({
  bigWord = 'ESTHER',
  isChinese = false,
  bottomWatermark = 'ETIQUETTE',
  cardLeftImage = 'card_push_gift.jpg',
  cardLeftLabel = '忌 · 硬塞',
  cardRightImage = 'card_pull_back.jpg',
  cardRightLabel = '忌 · 秒收',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enterT = Easing.inOut(Easing.cubic)(Math.min(1, frame / 18));
  const c1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14, stiffness: 155 } });
  const c2 = spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 14, stiffness: 155 } });
  const kb = interpolate(frame, [0, 120], [1.0, 1.07], { extrapolateRight: 'clamp' });
  const maskId = `vogue-mask-${isChinese ? 'cn' : 'en'}`;

  return (
    <SafeStage showSafeZone={showSafeZone} bg="#DFCCB6">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 68% 36% at 15% 58%, rgba(255,250,242,0.82) 0%, rgba(255,250,242,0) 68%),
            radial-gradient(ellipse 62% 38% at 86% 48%, rgba(255,247,236,0.75) 0%, rgba(255,247,236,0) 68%),
            linear-gradient(180deg, #9C7D60 0%, #D9C2A8 30%, #F1E3D3 58%, #F8EEE2 78%, #DFC7AE 100%)
          `,
        }}
      />

      {/* Giant Striped-to-Solid Editorial Headline */}
      <div style={{ position: 'absolute', top: 96, left: 0, width: 720, height: 256, opacity: enterT, transform: `translateY(${interpolate(enterT, [0, 1], [-22, 0])}px)` }}>
        <svg width="720" height="256" viewBox="0 0 720 256" style={{ overflow: 'visible' }}>
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width="720" height="256" fill="black" />
              {Array.from({ length: 20 }).map((_, idx) => (
                <rect key={idx} x="0" y={8 + idx * 6.8} width="720" height={2.0 + (idx / 19) * 3.8} fill="white" />
              ))}
              <rect x="0" y="142" width="720" height="120" fill="white" />
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <text
              x="360"
              y={isChinese ? 186 : 196}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={isChinese ? FONT_SANS : '"Impact", "Arial Black", sans-serif'}
              fontWeight="900"
              fontSize={isChinese ? 120 : 174}
              letterSpacing={isChinese ? 3 : 6}
              transform={isChinese ? 'translate(360 128) scale(0.98 1.56) translate(-360 -128)' : 'translate(360 128) scale(1.06 1.48) translate(-360 -128)'}
            >
              {bigWord}
            </text>
          </g>
        </svg>
      </div>

      {/* Pearl-bordered Portrait Box */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 328,
          width: 600,
          height: 308,
          borderRadius: 16,
          border: '1.8px solid rgba(255,255,255,0.82)',
          boxShadow: '0 18px 42px rgba(72,54,38,0.22)',
          background: 'linear-gradient(145deg, #B59F89 0%, #86715E 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255,255,255,0.88)',
          fontFamily: FONT_MONO,
          fontSize: 15,
          letterSpacing: 2,
          transform: `scale(${interpolate(enterT, [0, 1], [1.08, 1])})`,
        }}
      >
        PORTRAIT CUTOUT POP-OUT ZONE (HEAD OVERLAPS TOP TEXT)
      </div>

      {/* Middle Subtitle Breathing Zone Hint */}
      <div style={{ position: 'absolute', top: 672, left: 0, width: 720, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 12, color: 'rgba(84,64,46,0.55)', letterSpacing: 2 }}>
        — SUBTITLE SAFE GAP —
      </div>

      {/* Faint Huge Bottom Watermark */}
      <div style={{ position: 'absolute', top: 938, left: 0, width: 720, textAlign: 'center', opacity: enterT * 0.34 }}>
        <div style={{ fontFamily: isChinese ? FONT_SERIF : '"Impact", "Arial Black", sans-serif', fontSize: isChinese ? 136 : 148, fontWeight: 900, letterSpacing: isChinese ? 12 : 4, lineHeight: 0.95, color: '#FFF', transform: 'scaleY(1.32)' }}>
          {bottomWatermark}
        </div>
      </div>

      {/* Bottom 2 Editorial Photography Cards */}
      <div style={{ position: 'absolute', top: 742, left: 60, width: 600, display: 'flex', justifyContent: 'space-between' }}>
        {[
          { pop: c1, img: cardLeftImage, label: cardLeftLabel },
          { pop: c2, img: cardRightImage, label: cardRightLabel },
        ].map((c, i) => (
          <div key={i} style={{ width: 286, height: 214, position: 'relative', opacity: c.pop, transform: `translateY(${interpolate(c.pop, [0, 1], [36, 0])}px)` }}>
            <div style={{ width: '100%', height: '100%', borderRadius: 14, overflow: 'hidden', border: '1.8px solid rgba(255,255,255,0.88)', boxShadow: '0 14px 32px rgba(68,50,34,0.22)' }}>
              <Img src={staticFile(`esther-assets/${c.img}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${kb})` }} />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 64, background: 'linear-gradient(180deg, rgba(32,24,18,0) 0%, rgba(32,24,18,0.48) 100%)' }} />
            </div>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: -14, textAlign: 'center', fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, letterSpacing: 3, color: '#FFF', transform: 'scaleY(1.18)', textShadow: '0 4px 14px rgba(26,20,14,0.72)' }}>
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </SafeStage>
  );
};

/* 04: Blender 3D Fast Dominoes + Enlarged Dual Layout */
export const EST04Domino3D: React.FC<{ stepTag: string; title: string; quote: string; badge: string; showSafeZone?: boolean }> = ({
  stepTag = '01 / 忌',
  title = '强行硬塞',
  quote = '“我老板一定要送给你”',
  badge = '对方压力很大',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tPop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const qPop = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 14, stiffness: 170 } });
  const bPop = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 13, stiffness: 185 } });
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#ECEBE6">
      <OffthreadVideo src={staticFile('esther-assets/v6_3d_domino_fast.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <Stepper step={1} />
      <div style={{ position: 'absolute', top: 204, left: 40, width: 584, opacity: tPop, transform: `translateY(${interpolate(tPop, [0, 1], [-12, 0])}px)` }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: EST_BRAND.teal, letterSpacing: 2 }}>{stepTag}</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 56, fontWeight: 900, color: EST_BRAND.black, marginTop: 4 }}>{title}</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 684, width: 292, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ borderLeft: `5px solid ${EST_BRAND.gold}`, paddingLeft: 14, opacity: qPop, transform: `translateX(${interpolate(qPop, [0, 1], [-14, 0])}px)` }}>
          <div style={{ fontFamily: FONT_SANS, fontSize: 27, fontWeight: 900, color: EST_BRAND.black, lineHeight: 1.35 }}>{quote}</div>
        </div>
        <div style={{ alignSelf: 'flex-start', backgroundColor: EST_BRAND.teal, color: '#FFF', borderRadius: 10, padding: '10px 18px', fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, opacity: bPop, transform: `scale(${bPop})` }}>
          {badge}
        </div>
      </div>
      <PortraitPlaceholder left={348} top={616} width={268} height={320} />
    </SafeStage>
  );
};

/* 05: P09 Torn-Paper Collage + Smooth Left Portrait Swing */
export const EST05P09TornPaper: React.FC<{ strip1: string; strip2: string; strip3: string; noteText: string; showSafeZone?: boolean }> = ({
  strip1 = '02 / 忌 · 一推就秒收',
  strip2 = '整个场面',
  strip3 = '很尴尬 · 很僵',
  noteText = '一推就缩回 / 气氛瞬间冻住',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wiggle = Math.sin(frame / 9) * 1.35;
  const strips = [
    { text: strip1, bg: EST_BRAND.black, fg: EST_BRAND.gold, start: 4, rot: -2.4, fromX: -380 },
    { text: strip2, bg: EST_BRAND.teal, fg: '#FFF', start: 28, rot: 2.2, fromX: 380 },
    { text: strip3, bg: '#FFF', fg: EST_BRAND.black, start: 46, rot: -1.8, fromX: -380 },
  ];
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#EDE6D8">
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(20,22,24,0.14) 1.5px, transparent 1.5px)', backgroundSize: '15px 15px' }} />
      <Stepper step={1} />
      <div style={{ position: 'absolute', top: 218, left: 52, width: 560, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {strips.map((st, idx) => {
          const p = spring({ frame: Math.max(0, frame - st.start), fps, config: { damping: 11, stiffness: 180 } });
          return (
            <div
              key={idx}
              style={{
                backgroundColor: st.bg,
                color: st.fg,
                padding: '20px 24px',
                border: `4px solid ${EST_BRAND.black}`,
                boxShadow: `9px 9px 0 ${EST_BRAND.black}`,
                clipPath: 'polygon(1% 3%, 99% 0%, 98% 97%, 0% 100%)',
                transform: `translateX(${interpolate(p, [0, 1], [st.fromX, 0])}px) rotate(${st.rot + wiggle * (idx % 2 === 0 ? 1 : -1)}deg)`,
                opacity: frame >= st.start ? Math.min(1, p * 2.2) : 0,
              }}
            >
              <div style={{ fontFamily: FONT_SERIF, fontSize: idx === 0 ? 36 : 44, fontWeight: 900, textAlign: 'center', letterSpacing: 2 }}>{st.text}</div>
            </div>
          );
        })}
      </div>
      <PortraitPlaceholder left={44} top={616} width={268} height={320} rotate={-1.4 + Math.sin(frame / 14) * 0.9} />
      <div style={{ position: 'absolute', left: 344, top: 724, width: 266, backgroundColor: EST_BRAND.gold, color: EST_BRAND.black, border: `3.5px solid ${EST_BRAND.black}`, boxShadow: `7px 7px 0 ${EST_BRAND.black}`, padding: '16px 18px', transform: `rotate(${2.2 + wiggle * 0.4}deg)` }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, letterSpacing: 1.5 }}>COLLAGE NOTE</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 26, fontWeight: 900, marginTop: 6, lineHeight: 1.35 }}>{noteText}</div>
      </div>
    </SafeStage>
  );
};

/* 06: Silky Continuous-Spring Rhythmic 3D Card Deck */
export const EST06CardDeck: React.FC<{ heading: string; card1: string; card2: string; card3: string; showSafeZone?: boolean }> = ({
  heading = '轻盈降压',
  card1 = '小小心意',
  card2 = '谢谢照顾',
  card3 = '并非贵重',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const deck = [
    { num: '01', big: card1, bg: '#FFF', fg: EST_BRAND.black, accent: EST_BRAND.teal },
    { num: '02', big: card2, bg: EST_BRAND.teal, fg: '#FFF', accent: EST_BRAND.gold },
    { num: '03', big: card3, bg: EST_BRAND.black, fg: '#FFF', accent: EST_BRAND.gold },
  ];
  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 120 } });
  const s1 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14, stiffness: 105 } });
  const s2 = spring({ frame: Math.max(0, frame - 86), fps, config: { damping: 14, stiffness: 105 } });
  const deckPos = s1 + s2;
  const activeIdx = deckPos < 0.5 ? 0 : deckPos < 1.5 ? 1 : 2;
  const beatRad = frame * 0.21;

  return (
    <SafeStage showSafeZone={showSafeZone} bg={EST_BRAND.paper}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(54,117,136,0.14) 1.4px, transparent 1.4px)', backgroundSize: '22px 22px' }} />
      <Stepper step={2} />
      <div style={{ position: 'absolute', top: 198, left: 40 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: EST_BRAND.teal, letterSpacing: 2 }}>你可以这样说</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 42, fontWeight: 900, color: EST_BRAND.black }}>{heading}</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 266 + Math.sin(beatRad) * 5.5, width: 584, height: 314, perspective: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: enter }}>
        {deck.map((card, i) => {
          const rel = i - deckPos;
          const outProg = Math.max(0, -rel);
          const backDepth = Math.max(0, rel);
          const dir = i % 2 === 0 ? -1 : 1;
          return (
            <div
              key={card.num}
              style={{
                position: 'absolute',
                width: 454,
                height: 244,
                borderRadius: 20,
                backgroundColor: card.bg,
                border: `2px solid ${EST_BRAND.gold}`,
                boxShadow: '0 22px 46px rgba(20,22,24,0.18)',
                padding: '22px 28px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transform: `translate3d(${dir * Math.pow(outProg, 1.35) * 480 + backDepth * 10}px, ${backDepth * 20 - Math.sin(Math.min(1, outProg) * Math.PI) * 78}px, ${-backDepth * 76}px) rotateZ(${backDepth * 4.2 + dir * outProg * 18 + (Math.abs(rel) < 0.4 ? Math.cos(beatRad * 0.5) * 1.45 : 0)}deg) scale(${Math.max(0.84, 1 - backDepth * 0.065)})`,
                opacity: interpolate(outProg, [0, 0.65, 1], [1, 0.85, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                zIndex: Math.round(30 - backDepth * 10 + outProg * 15),
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: card.accent }}>STEP {card.num}</span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: card.accent, opacity: 0.72 }}>{card.num} / 03</span>
              </div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 58, fontWeight: 900, color: card.fg, letterSpacing: 3 }}>{card.big}</div>
              <div style={{ width: 68, height: 4, borderRadius: 2, backgroundColor: card.accent }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 102, top: 654, width: 226, height: 256, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28 }}>
        {deck.map((c, idx) => (
          <div key={c.num} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: idx <= activeIdx ? 1 : 0.28 }}>
            <span style={{ width: idx === activeIdx ? 16 : 9, height: 9, borderRadius: 99, backgroundColor: idx === activeIdx ? EST_BRAND.teal : EST_BRAND.gold }} />
            <span style={{ fontFamily: FONT_SERIF, fontSize: idx === activeIdx ? 33 : 27, fontWeight: 900, color: idx === activeIdx ? EST_BRAND.teal : EST_BRAND.black, whiteSpace: 'nowrap' }}>{c.big}</span>
          </div>
        ))}
      </div>
      <PortraitPlaceholder left={348} top={616} width={268} height={320} />
    </SafeStage>
  );
};

/* 07: vibe02 Glass Folder + 13-Card Fan WITH Bottom-Right Portrait Frame */
export const EST07Vibe02Folder: React.FC<{ folderTitle: string; centerRule: string; summaryText: string; showSafeZone?: boolean }> = ({
  folderTitle = '香港行业规限',
  centerRule = '不可收高价礼物',
  summaryText = '公营机构 · 酒店 · 传媒均有明文规限',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fanEnter = spring({ frame: Math.max(0, frame - 68), fps, config: { damping: 15, stiffness: 110 } });
  const fanSpread = spring({ frame: Math.max(0, frame - 78), fps, config: { damping: 15, stiffness: 90 } });
  const showFolder = frame < 74;

  return (
    <SafeStage showSafeZone={showSafeZone} bg="#ECEBE6">
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(40,40,36,0.15) 1.2px, transparent 1.2px)', backgroundSize: '22px 22px' }} />
      <Stepper step={3} />
      {showFolder ? (
        <div style={{ position: 'absolute', top: 196, left: 40, width: 584, height: 470, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 420, height: 420 }}>
            {[
              { tx: -108, ty: -32, rot: -14, title: '公营机构', bg: EST_BRAND.teal, delay: 8 },
              { tx: 0, ty: -88, rot: 1, title: '星级酒店', bg: EST_BRAND.black, delay: 24 },
              { tx: 108, ty: -28, rot: 14, title: '传媒机构', bg: EST_BRAND.gold, delay: 40 },
            ].map((c, idx) => {
              const p = spring({ frame: Math.max(0, frame - c.delay), fps, config: { damping: 14, stiffness: 110 } });
              return (
                <div key={idx} style={{ position: 'absolute', left: 122, top: 96, width: 176, height: 220, borderRadius: 16, backgroundColor: '#FFF', padding: 7, boxShadow: '0 20px 38px rgba(0,0,0,0.16)', transform: `translate(${c.tx}px, ${(1 - p) * -220 + c.ty}px) rotate(${c.rot}deg)`, opacity: p }}>
                  <div style={{ width: '100%', height: '100%', borderRadius: 11, backgroundColor: c.bg, padding: 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_SERIF, fontSize: 28, fontWeight: 900, color: '#FFF' }}>
                    {c.title}
                  </div>
                </div>
              );
            })}
            <div style={{ position: 'absolute', bottom: 32, left: 16, width: 388, height: 186, borderRadius: 22, background: 'rgba(255,255,255,0.78)', border: '2px solid #FFF', boxShadow: '0 20px 42px rgba(0,0,0,0.14)', padding: '22px 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', zIndex: 10 }}>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 28, fontWeight: 900, color: EST_BRAND.black }}>{folderTitle}</div>
              <div style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: EST_BRAND.teal, color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>+</div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: 'absolute', top: 196, left: 40, width: 584, height: 470, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fanEnter }}>
          <div style={{ position: 'relative', width: 214, height: 280 }}>
            {Array.from({ length: 13 }).map((_, i) => {
              const off = i - 6;
              const abs = Math.abs(off);
              const isC = off === 0;
              return (
                <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: 16, backgroundColor: '#FFF', padding: 8, boxSizing: 'border-box', border: isC ? `2px solid ${EST_BRAND.gold}` : '1px solid rgba(0,0,0,0.08)', boxShadow: '0 12px 24px rgba(0,0,0,0.14)', transform: `translate(${off * 22 * fanSpread}px, ${abs * abs * 1.8 * fanSpread}px) rotate(${off * 5.6 * fanSpread}deg) scale(${isC ? 1.04 : 0.94 - abs * 0.014})`, zIndex: 20 - abs }}>
                  <div style={{ width: '100%', height: '100%', borderRadius: 10, backgroundColor: isC ? EST_BRAND.teal : abs % 2 === 1 ? EST_BRAND.black : '#D9D5CC', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 14, textAlign: 'center' }}>
                    {isC && <div style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: '#FFF', lineHeight: 1.3 }}>{centerRule}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div style={{ position: 'absolute', left: 48, top: 766, width: 316, borderLeft: `5px solid ${EST_BRAND.teal}`, paddingLeft: 16 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: EST_BRAND.teal, letterSpacing: 2 }}>HK COMPLIANCE</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 28, fontWeight: 900, color: EST_BRAND.black, marginTop: 6, lineHeight: 1.4 }}>{summaryText}</div>
      </div>
      <PortraitPlaceholder left={386} top={728} width={228} height={266} />
    </SafeStage>
  );
};

/* 08: vibe01 3D Spiral Calendar Notebook */
export const EST08Vibe01Notebook: React.FC<{ line1: string; line2: string; check1: string; check2: string; showSafeZone?: boolean }> = ({
  line1 = '他不收礼物',
  line2 = '≠ 不领你的情',
  check1 = '理解对方公司规限',
  check2 = '心意其实已经收到',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nbIn = spring({ frame, fps, config: { damping: 15, stiffness: 120 } });
  const flipP = interpolate(frame, [10, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const waveP = interpolate(frame, [34, 96], [0.1, 0.94], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#EAE8E1">
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(45,44,40,0.14) 1.2px, transparent 1.2px)', backgroundSize: '22px 22px' }} />
      <Stepper step={3} />
      <div style={{ position: 'absolute', top: 200, bottom: 264, left: 40, width: 584, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: 1400 }}>
        <div style={{ width: 544, height: 680, position: 'relative', transform: `translateY(${(1 - nbIn) * 60}px)`, opacity: nbIn }}>
          <div style={{ position: 'absolute', top: -16, left: 34, right: 34, display: 'flex', justifyContent: 'space-between', zIndex: 25 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{ width: 14, height: 36, borderRadius: 99, background: `linear-gradient(90deg, #1E2124, ${EST_BRAND.gold}, #1E2124)` }} />
            ))}
          </div>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 18, backgroundColor: '#F7F6F1', boxShadow: '0 26px 56px rgba(24,24,20,0.20)', padding: '60px 34px 30px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 52, fontWeight: 900, color: EST_BRAND.teal }}>NOTE</div>
            <div style={{ height: 2.5, backgroundColor: EST_BRAND.black, margin: '14px 0 22px' }} />
            <div style={{ fontFamily: FONT_SERIF, fontSize: 42, fontWeight: 900, color: EST_BRAND.black, lineHeight: 1.32 }}>
              {line1}
              <br />
              <span style={{ color: EST_BRAND.teal }}>{line2}</span>
            </div>
            <div style={{ marginTop: 28, padding: '16px 18px', borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.85)', border: '1px solid rgba(28,28,26,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, height: 48 }}>
                {Array.from({ length: 34 }).map((_, bi) => (
                  <div key={bi} style={{ flex: 1, height: 10 + Math.abs(Math.sin(bi * 1.4 + frame * 0.12)) * 32, borderRadius: 3, backgroundColor: bi / 34 <= waveP ? EST_BRAND.teal : 'rgba(20,22,24,0.16)' }} />
                ))}
              </div>
            </div>
            <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[check1, check2].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', border: `2px solid ${EST_BRAND.black}`, backgroundColor: frame > 42 + idx * 14 ? EST_BRAND.gold : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: EST_BRAND.black }}>
                    {frame > 42 + idx * 14 ? '✓' : ''}
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 800, color: EST_BRAND.black }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          {flipP < 0.99 && (
            <div style={{ position: 'absolute', inset: 0, borderRadius: 18, backgroundColor: EST_BRAND.teal, border: `2px solid ${EST_BRAND.gold}`, transformOrigin: 'top center', transform: `rotateX(${flipP * 118}deg)`, opacity: 1 - flipP, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 18 }}>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 44, fontWeight: 900, color: '#FFF' }}>为什么不收？</div>
            </div>
          )}
        </div>
      </div>
    </SafeStage>
  );
};

/* 10: Executive Two-Step Gold Ribbon */
export const EST10ExecutiveRibbon: React.FC<{ step1: string; step2: string; showSafeZone?: boolean }> = ({
  step1 = '大方先收回',
  step2 = '补上一句',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n1 = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const lineDraw = interpolate(frame, [26, 48], [110, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const n2 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 12, stiffness: 175 } });
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#1B2026">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, #2B333C 0%, #15191E 100%)' }} />
      <div style={{ position: 'absolute', top: 166, left: 40, width: 584, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, backgroundColor: 'rgba(20,22,24,0.9)', border: `1.5px solid ${EST_BRAND.gold}`, borderRadius: 14, padding: '11px 18px', transform: `scale(${n1})`, opacity: n1 }}>
          <span style={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: EST_BRAND.gold, color: EST_BRAND.black, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900 }}>01</span>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 25, fontWeight: 900, color: '#FFF', whiteSpace: 'nowrap' }}>{step1}</span>
        </div>
        <svg width="86" height="24" viewBox="0 0 86 24">
          <line x1="4" y1="12" x2="78" y2="12" stroke={EST_BRAND.gold} strokeWidth="3" strokeLinecap="round" strokeDasharray="110" strokeDashoffset={lineDraw} />
          {frame >= 42 && <polyline points="68,5 78,12 68,19" fill="none" stroke={EST_BRAND.gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, backgroundColor: EST_BRAND.teal, border: `1.5px solid ${EST_BRAND.gold}`, borderRadius: 14, padding: '11px 18px', transform: `scale(${n2})`, opacity: n2 }}>
          <span style={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: '#FFF', color: EST_BRAND.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900 }}>02</span>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 25, fontWeight: 900, color: '#FFF', whiteSpace: 'nowrap' }}>{step2}</span>
        </div>
      </div>
    </SafeStage>
  );
};

/* 11: White Small-Polka-Dot Serene 3D Prism Stack */
export const EST11PolkaPrismStack: React.FC<{ title: string; bar1: string; bar2: string; bar3: string; sideNote: string; showSafeZone?: boolean }> = ({
  title = '记住补上一句',
  bar1 = '“我也明白的”',
  bar2 = '“给你交份心意”',
  bar3 = '“感谢今年的支持”',
  sideNote = '礼物收回 · 体面留给彼此',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const floatY = Math.sin(frame / 24) * 3.5;
  const bars = [
    { at: 6, pre: '01 · 理解', main: bar1, bg: EST_BRAND.black, fg: EST_BRAND.gold, bd: EST_BRAND.gold },
    { at: 42, pre: '02 · 心意', main: bar2, bg: EST_BRAND.teal, fg: '#FFF', bd: EST_BRAND.gold },
    { at: 78, pre: '03 · 感恩', main: bar3, bg: EST_BRAND.gold, fg: EST_BRAND.black, bd: EST_BRAND.black },
  ];
  return (
    <SafeStage showSafeZone={showSafeZone} bg="#FAF9F6">
      <div style={{ position: 'absolute', inset: -24, backgroundImage: 'radial-gradient(rgba(54,117,136,0.24) 2px, transparent 2px), radial-gradient(rgba(211,180,100,0.28) 1.5px, transparent 1.5px)', backgroundSize: '26px 26px', backgroundPosition: '0 0, 13px 13px', transform: `translateY(${-(frame * 0.18) % 26}px)` }} />
      <Stepper step={4} />
      <div style={{ position: 'absolute', top: 198, left: 40 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: EST_BRAND.teal, letterSpacing: 2 }}>优雅退场</div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 38, fontWeight: 900, color: EST_BRAND.black }}>{title}</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 268 + floatY, width: 584, display: 'flex', flexDirection: 'column', gap: 18, perspective: 1100 }}>
        {bars.map((b, i) => {
          const flip = spring({ frame: Math.max(0, frame - b.at), fps, config: { damping: 16, stiffness: 105 } });
          return (
            <div key={i} style={{ height: 92, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateX(${flip * 90}deg)` }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 14, backgroundColor: '#FFF', border: '1.5px solid rgba(54,117,136,0.24)', display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: EST_BRAND.teal, transform: 'translateZ(46px)', backfaceVisibility: 'hidden' }}>{b.pre}</div>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 14, backgroundColor: b.bg, border: `2px solid ${b.bd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 900, color: b.fg, transform: 'rotateX(-90deg) translateZ(46px)', backfaceVisibility: 'hidden' }}>{b.main}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 106, top: 716 + floatY * 0.6, width: 222, borderLeft: `5px solid ${EST_BRAND.teal}`, paddingLeft: 16, fontFamily: FONT_SERIF, fontSize: 30, fontWeight: 900, color: EST_BRAND.black, lineHeight: 1.45 }}>
        {sideNote}
      </div>
      <PortraitPlaceholder left={348} top={616} width={268} height={320} />
    </SafeStage>
  );
};

/* 12: Warm Teal-Gold P02 Fisheye Focus Quote */
export const EST12P02TealGoldQuote: React.FC<{ line1: string; highlightLine: string; footerText: string; showSafeZone?: boolean }> = ({
  line1 = '记住了，礼仪不是让人拘束的',
  highlightLine = '是应该让大家都感觉到舒服。',
  footerText = '真正的高情商商务礼仪 · 彼此从容体面',
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const anticOut = frame >= 4 && frame < 18 ? -0.08 * Math.sin(((frame - 4) / 14) * Math.PI) : 0;
  const pushSpring = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 13, stiffness: 95 } });
  const hlSweep = spring({ frame: Math.max(0, frame - 48), fps, config: { damping: 14, stiffness: 120 } });
  const scale = interpolate(pushSpring, [0, 1], [1.0, 1.24]) + anticOut;
  const shiftY = interpolate(pushSpring, [0, 1], [12, -32]);
  const rotZ = interpolate(pushSpring, [0, 1], [-3.2, 0.6]) + Math.sin(frame * 0.06) * 0.4;

  return (
    <SafeStage showSafeZone={showSafeZone} bg="#1F4D5C">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 85% 52% at 50% 42%, rgba(211,180,100,0.34) 0%, transparent 68%), linear-gradient(165deg, #2C6476 0%, #1F4D5C 48%, #285666 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,250,240,0.14) 1.3px, transparent 1.3px)', backgroundSize: '24px 24px' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: 760 }}>
        <div style={{ width: 550, padding: '44px 38px', boxSizing: 'border-box', borderRadius: 30, backgroundColor: '#FAF8F3', color: EST_BRAND.black, transform: `scale(${scale}) translateY(${shiftY}px) rotateZ(${rotZ}deg) rotateX(6deg) rotateY(-4deg)`, boxShadow: '0 34px 80px rgba(14,34,42,0.42)', border: `2.5px solid ${EST_BRAND.gold}` }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: EST_BRAND.teal, fontWeight: 800, letterSpacing: 2 }}>ESTHER · ETIQUETTE PHILOSOPHY</div>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 34, fontWeight: 900, lineHeight: 1.35, marginTop: 16 }}>{line1}</div>
          <div style={{ position: 'relative', marginTop: 22, padding: '14px 18px', fontFamily: FONT_SERIF, fontSize: 28, fontWeight: 900, whiteSpace: 'nowrap' }}>
            <div style={{ position: 'absolute', left: 0, top: 6, bottom: 6, width: `${Math.min(102, hlSweep * 100)}%`, backgroundColor: EST_BRAND.gold, borderRadius: 8 }} />
            <span style={{ position: 'relative', zIndex: 1 }}>{highlightLine}</span>
          </div>
          <div style={{ marginTop: 22, height: 2, backgroundColor: 'rgba(20,22,24,0.12)' }} />
          <div style={{ marginTop: 14, fontFamily: FONT_SANS, fontSize: 16, color: EST_BRAND.muted, fontWeight: 600 }}>{footerText}</div>
        </div>
      </div>
    </SafeStage>
  );
};

/* 13: Blender 4.2 3D04 True-Color Esther Metallic Hanging Lanyard ID Badge */
export const EST13Lanyard3D04: React.FC<{ showSafeZone?: boolean }> = ({ showSafeZone = false }) => (
  <SafeStage showSafeZone={showSafeZone} bg="#EAE6DF">
    <OffthreadVideo src={staticFile('esther-assets/v8_3d04_esther_lanyard.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </SafeStage>
);
