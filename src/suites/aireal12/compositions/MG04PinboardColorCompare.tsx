import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  AdaptiveStage,
  AspectMode,
  clampInterp,
  DotPaperBackground,
  easeSpring,
  FONT_MONO,
  FONT_SANS,
  getSafeZone,
} from '../components/shared';

export const mg04Schema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  showSafeZone: z.boolean().default(false),
  boardTitle: z.string().default('COLOR SCIENCE & REALISM'),
  leftModel: z.string().default('HappyWan'),
  leftTag: z.string().default('01 · 自然还原'),
  rightModel: z.string().default('Muse Video 2'),
  rightTag: z.string().default('02 · 影调对比'),
  stickyNote: z.string().default('watch the light!'),
  lensCaption: z.string().default('35 mm 镜头制图 · 告别油腻青橙'),
});

export type MG04Props = z.infer<typeof mg04Schema>;

export const mg04DefaultProps: MG04Props = {
  aspect: '9:16',
  showSafeZone: false,
  boardTitle: 'COLOR SCIENCE & REALISM',
  leftModel: 'HappyWan',
  leftTag: '01 · 自然还原',
  rightModel: 'Muse Video 2',
  rightTag: '02 · 影调对比',
  stickyNote: 'watch the light!',
  lensCaption: '35 mm 镜头制图 · 告别油腻青橙',
};

const LEFT_PALETTE = ['#2A363B', '#546E7A', '#A89F91', '#D8C7B2', '#F0E6D8'];
const RIGHT_PALETTE = ['#0D3B4C', '#1D6B7A', '#C86D3B', '#E59A4B', '#F4D5A6'];

export const MG04PinboardColorCompare: React.FC<MG04Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = props.aspect === '9:16';
  const sz = getSafeZone(props.aspect);

  const card1 = easeSpring(frame, fps, 5, 15, 130);
  const card2 = easeSpring(frame, fps, 16, 15, 130);
  const notePop = easeSpring(frame, fps, 36, 12, 165);
  const pickerT = clampInterp(frame, [28, 120], [0, 1]);

  // Animated eyedropper coordinates scanning across swatches
  const probeAngle = pickerT * Math.PI * 2;
  const probe1X = 50 + Math.cos(probeAngle) * 26;
  const probe1Y = 48 + Math.sin(probeAngle) * 22;

  const renderModelCard = (
    title: string,
    tag: string,
    palette: string[],
    grad: string,
    progress: number,
    rotDeg: number,
    activeProbe: boolean
  ) => (
    <div
      style={{
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: isV ? 14 : 18,
        border: '1.5px solid rgba(24,28,38,0.14)',
        boxShadow: '0 18px 40px rgba(18, 22, 34, 0.11)',
        transform: `translateY(${(1 - progress) * 32}px) rotate(${rotDeg}deg)`,
        opacity: progress,
        position: 'relative',
      }}
    >
      {/* Translucent Washi Tape Strip at Top */}
      <div
        style={{
          position: 'absolute',
          top: -11,
          left: '50%',
          width: 82,
          height: 22,
          transform: 'translateX(-50%) rotate(-2deg)',
          backgroundColor: 'rgba(225, 220, 200, 0.78)',
          border: '1px solid rgba(160,150,125,0.35)',
        }}
      />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: isV ? 18 : 20, fontWeight: 900, color: '#141720' }}>{title}</span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11.5,
            fontWeight: 700,
            color: '#4B5568',
            backgroundColor: '#EFF1F5',
            padding: '3px 9px',
            borderRadius: 6,
          }}
        >
          {tag}
        </span>
      </div>

      {/* Simulated Film Frame Viewport */}
      <div
        style={{
          height: isV ? 155 : 225,
          borderRadius: 10,
          background: grad,
          position: 'relative',
          overflow: 'hidden',
          marginBottom: 12,
        }}
      >
        {/* Eyedropper Ring Scanning Color */}
        <div
          style={{
            position: 'absolute',
            left: `${activeProbe ? probe1X : 100 - probe1X}%`,
            top: `${probe1Y}%`,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '3px solid #FFFFFF',
            boxShadow: '0 0 0 2px #141720, 0 8px 18px rgba(0,0,0,0.35)',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 5,
              height: 5,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: 10,
            fontFamily: FONT_MONO,
            fontSize: 10.5,
            color: '#FFF',
            backgroundColor: 'rgba(0,0,0,0.52)',
            padding: '2px 7px',
            borderRadius: 4,
          }}
        >
          SKIN TONE · DELTA-E {activeProbe ? '1.1' : '4.8'}
        </div>
      </div>

      {/* Extracted 5-Swatch Color Palette Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
        {palette.map((hex, i) => {
          const sw = easeSpring(frame, fps, 22 + i * 5, 14, 150);
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4, transform: `scaleY(${sw})`, transformOrigin: 'bottom' }}>
              <div
                style={{
                  height: isV ? 26 : 32,
                  borderRadius: 6,
                  backgroundColor: hex,
                  border: '1px solid rgba(0,0,0,0.1)',
                }}
              />
              <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: '#646E82', textAlign: 'center' }}>
                {hex}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <AdaptiveStage aspect={props.aspect as AspectMode} showSafeZone={props.showSafeZone}>
      <DotPaperBackground bg="#F2F1EC" dotColor="rgba(30, 34, 46, 0.14)" spacing={20} />

      <div
        style={{
          position: 'absolute',
          top: sz.top + 8,
          left: sz.left + 8,
          right: sz.right + 8,
          bottom: sz.bottom + 8,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 14,
          fontFamily: FONT_SANS,
        }}
      >
        {/* Top Editorial Header + Sticky Note */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: '#6E778B', letterSpacing: 2 }}>
              MOODBOARD · COMPARISON
            </div>
            <div style={{ fontSize: isV ? 24 : 28, fontWeight: 900, color: '#141720', marginTop: 2 }}>
              {props.boardTitle}
            </div>
          </div>

          {/* Signature Yellow Sticky Note */}
          <div
            style={{
              backgroundColor: '#FDE767',
              color: '#22242A',
              padding: '10px 16px',
              borderRadius: 4,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 800,
              boxShadow: '4px 6px 14px rgba(0,0,0,0.12)',
              transform: `rotate(3.5deg) scale(${0.75 + 0.25 * notePop})`,
              opacity: notePop,
            }}
          >
            ✎ {props.stickyNote}
          </div>
        </div>

        {/* Side-by-Side (16:9) or Stacked (9:16) Model Moodboard Cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: isV ? 'column' : 'row',
            gap: isV ? 16 : 24,
            flex: 1,
            alignItems: isV ? 'stretch' : 'center',
          }}
        >
          {renderModelCard(
            props.leftModel,
            props.leftTag,
            LEFT_PALETTE,
            'linear-gradient(135deg, #2A363B 0%, #647D87 48%, #DFCEBA 100%)',
            card1,
            isV ? -0.8 : -1.2,
            true
          )}
          {renderModelCard(
            props.rightModel,
            props.rightTag,
            RIGHT_PALETTE,
            'linear-gradient(135deg, #0D3B4C 0%, #1F7284 48%, #E59142 100%)',
            card2,
            isV ? 0.8 : 1.2,
            false
          )}
        </div>

        {/* Bottom 35mm Optical Blueprint Strip */}
        <div
          style={{
            backgroundColor: '#151822',
            color: '#F2F4F8',
            borderRadius: 12,
            padding: '10px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: FONT_MONO,
            fontSize: isV ? 12 : 13.5,
          }}
        >
          <span>◎ {props.lensCaption}</span>
          <span style={{ color: '#B8E858', fontWeight: 800 }}>NATURAL FILM LUT ✓</span>
        </div>
      </div>
    </AdaptiveStage>
  );
};
