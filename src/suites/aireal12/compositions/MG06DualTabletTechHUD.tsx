import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  AdaptiveStage,
  AspectMode,
  clampInterp,
  easeSpring,
  FONT_MONO,
  FONT_SANS,
  getSafeZone,
} from '../components/shared';

export const mg06Schema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  showSafeZone: z.boolean().default(false),
  tablet1Code: z.string().default('01 / 锁定'),
  tablet1Title: z.string().default('角色稳定性'),
  tablet1Metric: z.string().default('IDENTITY LOCK 99.1%'),
  tablet2Code: z.string().default('02 / 调节'),
  tablet2Title: z.string().default('微表情可控性'),
  tablet2Metric: z.string().default('EXPRESSION CTRL: 喜悦 ↔ 惊讶'),
  calendarMonth: z.string().default('12月 · 2026'),
  calendarTape: z.string().default('模型混战？'),
  accentCyan: z.string().default('#39D5FF'),
});

export type MG06Props = z.infer<typeof mg06Schema>;

export const mg06DefaultProps: MG06Props = {
  aspect: '9:16',
  showSafeZone: false,
  tablet1Code: '01 / 锁定',
  tablet1Title: '角色稳定性',
  tablet1Metric: 'IDENTITY LOCK 99.1%',
  tablet2Code: '02 / 调节',
  tablet2Title: '微表情可控性',
  tablet2Metric: 'EXPRESSION CTRL: 喜悦 ↔ 惊讶',
  calendarMonth: '12月 · 2026',
  calendarTape: '模型混战？',
  accentCyan: '#39D5FF',
};

export const MG06DualTabletTechHUD: React.FC<MG06Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isV = props.aspect === '9:16';
  const sz = getSafeZone(props.aspect);

  const t1In = easeSpring(frame, fps, 6, 15, 130);
  const t2In = easeSpring(frame, fps, 18, 15, 130);
  const scanY = (frame * 3.2) % 100;
  const calIn = easeSpring(frame, fps, 40, 14, 140);
  const expressionWave = Math.sin(frame * 0.14);

  const renderTablet = (
    code: string,
    title: string,
    metric: string,
    progress: number,
    mode: 'lock' | 'expr'
  ) => (
    <div
      style={{
        flex: 1,
        backgroundColor: '#121723',
        borderRadius: 22,
        padding: 12,
        border: '2px solid #2A354D',
        boxShadow: '0 24px 54px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.14)',
        transform: `translateY(${(1 - progress) * 34}px)`,
        opacity: progress,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Inner Blueprint Screen */}
      <div
        style={{
          flex: 1,
          borderRadius: 14,
          background: 'radial-gradient(circle at 50% 45%, #1A2742 0%, #0B101B 100%)',
          border: `1px solid ${props.accentCyan}44`,
          padding: isV ? 14 : 18,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Subtle blueprint grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(57,213,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(57,213,255,0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Animated laser scan line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${scanY}%`,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${props.accentCyan}, transparent)`,
            opacity: 0.75,
          }}
        />

        {/* Top HUD tag */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              fontWeight: 800,
              color: props.accentCyan,
              backgroundColor: 'rgba(57, 213, 255, 0.14)',
              border: `1px solid ${props.accentCyan}66`,
              padding: '3px 9px',
              borderRadius: 6,
            }}
          >
            {code}
          </span>
          <span style={{ fontSize: isV ? 18 : 21, fontWeight: 900, color: '#FFFFFF' }}>{title}</span>
        </div>

        {/* Center 3D Face Landmark Wireframe Mesh SVG */}
        <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width={isV ? 165 : 210} height={isV ? 155 : 210} viewBox="0 0 200 200">
            {/* Outer targeting ring */}
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="none"
              stroke={props.accentCyan}
              strokeWidth="1.2"
              strokeDasharray="6 6"
              opacity="0.55"
            />
            {/* Stylized face contour wireframe */}
            <polygon
              points="100,28 144,54 152,110 132,158 100,174 68,158 48,110 56,54"
              fill="rgba(57, 213, 255, 0.08)"
              stroke={props.accentCyan}
              strokeWidth="1.8"
            />
            {/* Facial mesh triangulation */}
            <polyline points="56,54 100,72 144,54" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <polyline points="48,110 100,104 152,110" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <line x1="100" y1="28" x2="100" y2="174" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            {/* Eyes / eyebrow vectors (animated in 'expr' mode) */}
            <ellipse
              cx="78"
              cy={88 - (mode === 'expr' ? expressionWave * 3 : 0)}
              rx="11"
              ry={mode === 'expr' ? 6 + Math.abs(expressionWave) * 3 : 6}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <ellipse
              cx="122"
              cy={88 - (mode === 'expr' ? expressionWave * 3 : 0)}
              rx="11"
              ry={mode === 'expr' ? 6 + Math.abs(expressionWave) * 3 : 6}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />

            {/* Mouth vector morphing between smile and surprise */}
            <path
              d={
                mode === 'expr'
                  ? `M 82 134 Q 100 ${146 + expressionWave * 10} 118 134`
                  : 'M 84 136 Q 100 142 116 136'
              }
              fill="none"
              stroke={mode === 'expr' ? '#B8E858' : '#FFFFFF'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Landmark node dots */}
            {[
              [100, 28],
              [78, 88],
              [122, 88],
              [100, 112],
              [82, 134],
              [118, 134],
              [100, 174],
            ].map(([nx, ny], idx) => (
              <circle key={idx} cx={nx} cy={ny} r="3.2" fill="#B8E858" />
            ))}
          </svg>
        </div>

        {/* Bottom Telemetry Readout */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: FONT_MONO,
            fontSize: 11.5,
            color: '#A9B6D3',
            borderTop: '1px solid rgba(57,213,255,0.2)',
            paddingTop: 8,
          }}
        >
          <span>{metric}</span>
          <span style={{ color: '#B8E858', fontWeight: 800 }}>ACTIVE ●</span>
        </div>
      </div>
    </div>
  );

  return (
    <AdaptiveStage aspect={props.aspect as AspectMode} showSafeZone={props.showSafeZone}>
      {/* Deep Midnight Tech Studio Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 35%, #162038 0%, #090C14 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: sz.top + 8,
          left: sz.left + 6,
          right: sz.right + 6,
          bottom: sz.bottom + 8,
          display: 'flex',
          flexDirection: 'column',
          gap: isV ? 14 : 18,
          fontFamily: FONT_SANS,
        }}
      >
        {/* Dual Tablets Container */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: isV ? 'column' : 'row',
            gap: isV ? 14 : 22,
          }}
        >
          {renderTablet(props.tablet1Code, props.tablet1Title, props.tablet1Metric, t1In, 'lock')}
          {renderTablet(props.tablet2Code, props.tablet2Title, props.tablet2Metric, t2In, 'expr')}
        </div>

        {/* Bottom Desk Calendar Pill ("12月 模型混战？") */}
        <div
          style={{
            backgroundColor: '#F5F6FA',
            borderRadius: 14,
            padding: isV ? '12px 16px' : '12px 22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transform: `translateY(${(1 - calIn) * 24}px)`,
            opacity: calIn,
            boxShadow: '0 14px 32px rgba(0,0,0,0.35)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                backgroundColor: '#121723',
                color: '#FFFFFF',
                fontFamily: FONT_MONO,
                fontSize: 13.5,
                fontWeight: 800,
                padding: '5px 11px',
                borderRadius: 7,
              }}
            >
              {props.calendarMonth}
            </span>
            <span
              style={{
                backgroundColor: '#CDE8FF',
                color: '#114A8B',
                padding: '4px 12px',
                borderRadius: 6,
                fontSize: 15,
                fontWeight: 900,
                transform: 'rotate(-1.5deg)',
              }}
            >
              {props.calendarTape}
            </span>
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: '#2E6BFF' }}>
            DEC 25 · BENCHMARK READY
          </div>
        </div>
      </div>
    </AdaptiveStage>
  );
};
