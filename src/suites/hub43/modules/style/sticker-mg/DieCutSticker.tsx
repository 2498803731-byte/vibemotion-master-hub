import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getBoilTransform } from './boil';
import { THEME } from './theme';

/**
 * 锯齿边缘和纸胶带（Washi Tape）
 */
export const WashiTape: React.FC<{
  width?: number;
  height?: number;
  rotate?: number;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ width = 180, height = 42, rotate = -2, delay = 12, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const press = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const y = interpolate(press, [0, 1], [-34, 0]);

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: THEME.washi,
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 6px, transparent 6px, transparent 14px)',
        clipPath:
          'polygon(2% 0%, 98% 0%, 100% 14%, 97% 28%, 100% 44%, 97% 60%, 100% 76%, 98% 100%, 2% 100%, 0% 82%, 3% 66%, 0% 50%, 3% 34%, 0% 18%)',
        transform: `translateY(${y}px) rotate(${rotate}deg) scale(${interpolate(press, [0, 1], [1.08, 1])})`,
        opacity: press,
        boxShadow: '0 4px 10px rgba(28,32,36,0.12)',
        ...style,
      }}
    />
  );
};

export type StickerVariant = 'standard' | 'highlight' | 'stamp';

/**
 * 模切白边贴纸（DieCutSticker）
 * - 12px solid #FFFFFF 模切白边 + 柔和多层纸面阴影（零霓虹）
 * - 弹性入场 spring({ damping: 11, stiffness: 170 }) 模拟“啪”贴上画面的手感
 * - 6fps 定格微抖动
 */
export const DieCutSticker: React.FC<{
  children: React.ReactNode;
  variant?: StickerVariant;
  rotate?: number;
  delay?: number;
  seed?: number;
  withTape?: boolean;
  tapeRotate?: number;
  padding?: string;
  radius?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  variant = 'standard',
  rotate = -1.6,
  delay = 0,
  seed = 1,
  withTape = false,
  tapeRotate = 2,
  padding = '20px 30px',
  radius = 22,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 11, stiffness: 170 },
  });
  const boil = getBoilTransform(frame, seed);

  const bg = variant === 'highlight' ? THEME.primary : THEME.paper;
  const textColor = variant === 'highlight' ? THEME.white : THEME.textMain;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        transform: `translate(${boil.dx}px, ${boil.dy}px) rotate(${rotate + boil.dr}deg) scale(${pop})`,
        opacity: interpolate(pop, [0, 0.25], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        ...style,
      }}
    >
      {/* White die-cut outer shell (12px solid #FFFFFF) */}
      <div
        style={{
          backgroundColor: THEME.white,
          padding: 12,
          borderRadius: variant === 'stamp' ? 14 : radius + 8,
          boxShadow: THEME.shadowPaper,
        }}
      >
        <div
          style={{
            backgroundColor: bg,
            color: textColor,
            padding,
            borderRadius: variant === 'stamp' ? 8 : radius,
            border:
              variant === 'stamp'
                ? `2.5px dashed ${THEME.primary}`
                : variant === 'standard'
                  ? '1.5px solid rgba(54, 117, 136, 0.22)'
                  : 'none',
          }}
        >
          {children}
        </div>
      </div>

      {withTape && (
        <WashiTape
          width={142}
          height={34}
          rotate={tapeRotate}
          delay={delay + 8}
          style={{
            position: 'absolute',
            top: -16,
            left: '50%',
            marginLeft: -71,
          }}
        />
      )}
    </div>
  );
};
