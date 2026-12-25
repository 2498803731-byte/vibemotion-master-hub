import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { DieCutSticker } from '../sticker-mg/DieCutSticker';
import { HandDrawnUnderline } from '../sticker-mg/HandDrawnSvg';
import { FONT_MONO, FONT_SANS, THEME } from '../sticker-mg/theme';

/** Smooth exit fade over last 10 frames so clips end cleanly in Jianying */
const useExitFade = (durationInFrames: number) => {
  const frame = useCurrentFrame();
  return interpolate(
    frame,
    [durationInFrames - 10, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
};

/* ============================================================================
 * 1. 章节邮票贴纸（通用可传 props，用于批量渲染 01~09 章节贴纸）
 *    Canvas: 680 x 280, 30fps, 120 frames (4s)
 * ============================================================================ */
export interface ChapterCardProps {
  num?: string;
  title?: string;
  tag?: string;
}

export const StandaloneChapterSticker: React.FC<ChapterCardProps> = ({
  num = '01',
  title = '支付宝碰一碰',
  tag = 'NFC TAP TO PAY',
}) => {
  const { durationInFrames } = useVideoConfig();
  const exit = useExitFade(durationInFrames);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: exit,
      }}
    >
      <DieCutSticker
        variant="stamp"
        rotate={-1.4}
        delay={0}
        seed={Number(num) * 7 + 3}
        withTape
        tapeRotate={2.5}
        padding="14px 26px"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              backgroundColor: THEME.primary,
              color: THEME.white,
              fontFamily: FONT_MONO,
              fontSize: 34,
              fontWeight: 900,
              padding: '6px 14px',
              borderRadius: 10,
              letterSpacing: 1,
            }}
          >
            {num}
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 38,
                fontWeight: 900,
                color: THEME.textMain,
                lineHeight: 1.1,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: THEME.primary,
                letterSpacing: 2,
                marginTop: 4,
              }}
            >
              {tag} · {num}/09
            </div>
          </div>
        </div>
      </DieCutSticker>

      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh-tech.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={8} durationInFrames={18}>
        <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.55} />
      </Sequence>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 2. 通用步骤进度条贴纸（支持 3 步或 4 步，自动逐项高亮 + 清脆点击音效）
 *    Canvas: 960 x 240, 30fps, 150 frames (5s) / 180 frames (6s)
 * ============================================================================ */
export interface StepCardProps {
  steps?: string[];
  stepInterval?: number;
}

export const StandaloneStepCard: React.FC<StepCardProps> = ({
  steps = ['打开支付宝', '手机绑定', '开启 NFC'],
  stepInterval = 42,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const exit = useExitFade(durationInFrames);
  const activeStep = Math.min(
    steps.length - 1,
    Math.floor(Math.max(0, frame - 8) / stepInterval)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 34px',
        opacity: exit,
      }}
    >
      <DieCutSticker
        variant="standard"
        rotate={-0.7}
        delay={0}
        seed={21}
        padding="14px 18px"
        style={{ width: '100%' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          {steps.map((label, idx) => {
            const active = idx === activeStep;
            const done = idx < activeStep;
            return (
              <React.Fragment key={label}>
                <div
                  style={{
                    flex: 1,
                    padding: '10px 8px',
                    borderRadius: 12,
                    backgroundColor: active
                      ? THEME.primary
                      : done
                        ? 'rgba(54, 117, 136, 0.14)'
                        : 'transparent',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      color: active ? THEME.primaryLight : THEME.primary,
                    }}
                  >
                    {done ? '✓' : `0${idx + 1}`}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: steps.length >= 4 ? 22 : 27,
                      fontWeight: 900,
                      color: active ? THEME.white : THEME.textMain,
                      whiteSpace: 'nowrap',
                      marginTop: 2,
                    }}
                  >
                    {label}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                      color: THEME.primary,
                      opacity: 0.6,
                    }}
                  >
                    →
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </DieCutSticker>

      {steps.map((_, i) => (
        <Sequence key={i} from={8 + i * stepInterval} durationInFrames={14}>
          <Audio src={staticFile('sfx/click-ui.mp3')} volume={0.68} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 3. 开头主标题组合贴纸（9个隐藏实用功能 + 一条包教会）
 *    Canvas: 940 x 400, 30fps, 135 frames (4.5s)
 * ============================================================================ */
export const StandaloneIntroTitle: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const exit = useExitFade(durationInFrames);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: exit,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
        <DieCutSticker
          variant="standard"
          rotate={-1.8}
          delay={2}
          seed={1}
          withTape
          padding="22px 34px"
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 94,
                fontWeight: 900,
                color: THEME.primary,
                lineHeight: 0.9,
              }}
            >
              9
            </span>
            <div>
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 54,
                  fontWeight: 900,
                  color: THEME.textMain,
                  lineHeight: 1.08,
                }}
              >
                个隐藏实用功能
              </div>
              <HandDrawnUnderline width={340} delay={12} />
            </div>
          </div>
        </DieCutSticker>

        <DieCutSticker
          variant="highlight"
          rotate={1.6}
          delay={24}
          seed={2}
          padding="14px 30px"
        >
          <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, letterSpacing: 2 }}>
            华为 WATCH AIR · 一条包教会
          </div>
        </DieCutSticker>
      </div>

      <Sequence from={0} durationInFrames={22}>
        <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.62} />
      </Sequence>
      <Sequence from={24} durationInFrames={24}>
        <Audio src={staticFile('sfx/pop-light.mp3')} volume={0.62} />
      </Sequence>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * 4. 通用单张高亮 / 交互状态卡片（通过 cardType 切换全部 12 种专属卡片）
 *    Canvas: 920 x 360 (or tighter per composition), 30fps
 * ============================================================================ */
export type FeatureCardType =
  | 'nfc-success'
  | 'nfc-dual-tags'
  | 'wechat-compare'
  | 'wechat-reply'
  | 'xiaoyi-alarm'
  | 'radar-find'
  | 'remote-camera'
  | 'torch-switch'
  | 'wrist-recorder'
  | 'water-eject'
  | 'dual-key-shot'
  | 'ending-recap'
  | 'ending-cta';

export const StandaloneFeatureCard: React.FC<{ cardType?: FeatureCardType }> = ({
  cardType = 'nfc-success',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const exit = useExitFade(durationInFrames);

  if (cardType === 'nfc-success') {
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant="highlight" rotate={-1.4} delay={0} seed={11} padding="18px 34px">
          <div style={{ fontFamily: FONT_SANS, fontSize: 40, fontWeight: 900, letterSpacing: 1.5 }}>
            ✓ 碰一下 · 极速支付成功
          </div>
        </DieCutSticker>
        <Sequence from={0} durationInFrames={55}>
          <Audio src={staticFile('sfx/notify-ding.mp3')} volume={0.65} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'nfc-dual-tags') {
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <div style={{ display: 'flex', gap: 22 }}>
          <DieCutSticker variant="standard" rotate={-1.6} delay={0} seed={12} padding="16px 26px">
            <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900, color: THEME.primary }}>
              ✓ 熄屏可用
            </span>
          </DieCutSticker>
          <DieCutSticker variant="highlight" rotate={1.4} delay={10} seed={13} padding="16px 26px">
            <span style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900 }}>
              不用掏手机
            </span>
          </DieCutSticker>
        </div>
        <Sequence from={0} durationInFrames={18}>
          <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.6} />
        </Sequence>
        <Sequence from={10} durationInFrames={22}>
          <Audio src={staticFile('sfx/pop-light.mp3')} volume={0.6} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'wechat-compare') {
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center' }}>
          <DieCutSticker variant="standard" rotate={-1.8} delay={2} seed={21} padding="18px 28px">
            <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 800, color: THEME.textMuted }}>
              ✕ 开会铃声响 · 掏手机尴尬
            </div>
          </DieCutSticker>
          <DieCutSticker variant="highlight" rotate={1.5} delay={18} seed={22} withTape padding="20px 30px">
            <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900 }}>
              ✓ 抬腕挂断 · 秒回「正在忙」
            </div>
          </DieCutSticker>
        </div>
        <Sequence from={2} durationInFrames={18}>
          <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.6} />
        </Sequence>
        <Sequence from={18} durationInFrames={22}>
          <Audio src={staticFile('sfx/pop-light.mp3')} volume={0.65} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'wechat-reply') {
    const replied = frame >= 38;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant={replied ? 'highlight' : 'standard'} rotate={replied ? 1.2 : -1.4} delay={0} seed={26} padding="18px 30px">
          <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900 }}>
            {replied ? '✓ 快捷回复：「正在忙」' : '📵 抬腕一键挂断语音来电'}
          </div>
        </DieCutSticker>
        <Sequence from={0} durationInFrames={32}>
          <Audio src={staticFile('sfx/click-switch.mp3')} volume={0.6} />
        </Sequence>
        <Sequence from={38} durationInFrames={20}>
          <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.65} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'xiaoyi-alarm') {
    const confirmed = frame >= 48;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant={confirmed ? 'highlight' : 'standard'} rotate={confirmed ? 1.2 : -1.5} delay={0} seed={33} withTape padding="18px 30px">
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: confirmed ? THEME.primaryLight : THEME.primary }}>
                🔘 长按手表下键
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 900, marginTop: 4 }}>
                {confirmed ? '✓ 07:30 闹钟已设好' : '小艺语音设闹钟…'}
              </div>
            </div>
            {!confirmed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: 54 }}>
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 7,
                      height: 14 + Math.abs(Math.sin(frame * 0.35 + i * 0.8)) * 38,
                      borderRadius: 99,
                      backgroundColor: THEME.primary,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </DieCutSticker>
        <Sequence from={0} durationInFrames={32}>
          <Audio src={staticFile('sfx/click-switch.mp3')} volume={0.6} />
        </Sequence>
        <Sequence from={48} durationInFrames={55}>
          <Audio src={staticFile('sfx/success-bell.mp3')} volume={0.55} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'radar-find') {
    const step2 = frame >= 60;
    const ping = (frame % 22) / 22;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant={step2 ? 'highlight' : 'standard'} rotate={step2 ? 1.2 : -1.4} delay={0} seed={45} padding="16px 28px">
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 58, height: 58, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div
                style={{
                  position: 'absolute',
                  width: 18 + ping * 44,
                  height: 18 + ping * 44,
                  borderRadius: '50%',
                  border: `3px solid ${step2 ? THEME.white : THEME.primary}`,
                  opacity: 1 - ping,
                }}
              />
              <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: step2 ? THEME.white : THEME.primary }} />
            </div>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 900 }}>
                {step2 ? '运动健康 → 找设备 → 找手表' : '表盘下滑 → 点「找手机」'}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: step2 ? THEME.primaryLight : THEME.primary, marginTop: 2 }}>
                {step2 ? 'PHONE → WATCH' : 'WATCH → PHONE'}
              </div>
            </div>
          </div>
        </DieCutSticker>
        <Sequence from={0} durationInFrames={14}>
          <Audio src={staticFile('sfx/click-ui.mp3')} volume={0.62} />
        </Sequence>
        <Sequence from={60} durationInFrames={22}>
          <Audio src={staticFile('sfx/pop-light.mp3')} volume={0.62} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'remote-camera') {
    const captured = frame >= 48;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant={captured ? 'highlight' : 'standard'} rotate={captured ? 1.5 : -1.2} delay={0} seed={55} padding="18px 30px">
          <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900 }}>
            {captured ? '✓ 快门已触发 · 单人拍全身' : '📸 手表化身无线快门遥控器'}
          </div>
        </DieCutSticker>
        <Sequence from={0} durationInFrames={18}>
          <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.55} />
        </Sequence>
        <Sequence from={48} durationInFrames={24}>
          <Audio src={staticFile('sfx/camera-shutter.mp3')} volume={0.78} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'torch-switch') {
    const isOn = frame >= 16;
    const knob = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 12, stiffness: 170 } });
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant="standard" rotate={-1.2} delay={0} seed={66} padding="16px 28px">
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900, color: THEME.textMain }}>
                应急手电筒 · 一键常亮
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: THEME.primary, marginTop: 2 }}>
                应用列表 → 点开「手电筒」
              </div>
            </div>
            <div style={{ width: 108, height: 54, borderRadius: 999, backgroundColor: isOn ? THEME.primary : '#CBD5E1', padding: 5, display: 'flex', alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', backgroundColor: THEME.white, transform: `translateX(${interpolate(knob, [0, 1], [0, 54])}px)` }} />
            </div>
          </div>
        </DieCutSticker>
        <Sequence from={16} durationInFrames={34}>
          <Audio src={staticFile('sfx/click-switch.mp3')} volume={0.68} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'wrist-recorder') {
    const synced = frame >= 84;
    const sec = Math.floor(frame / 30);
    const cs = Math.floor(((frame % 30) / 30) * 100);
    const timeStr = `00:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant={synced ? 'highlight' : 'standard'} rotate={synced ? 1.2 : -1.2} delay={0} seed={77} padding="18px 28px">
          {!synced ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#E11D48', opacity: frame % 18 < 10 ? 1 : 0.25 }} />
                <span style={{ fontFamily: FONT_MONO, fontSize: 36, fontWeight: 900, color: THEME.textMain }}>
                  REC {timeStr}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, height: 48 }}>
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 6,
                      height: 12 + Math.abs(Math.sin(frame * 0.4 + i * 0.7)) * 36,
                      borderRadius: 99,
                      backgroundColor: THEME.primary,
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div style={{ fontFamily: FONT_SANS, fontSize: 36, fontWeight: 900 }}>
              ✓ 腕上录音 → 一键同步至手机
            </div>
          )}
        </DieCutSticker>
        <Sequence from={0} durationInFrames={14}>
          <Audio src={staticFile('sfx/click-ui.mp3')} volume={0.65} />
        </Sequence>
        <Sequence from={84} durationInFrames={48}>
          <Audio src={staticFile('sfx/notify-ding.mp3')} volume={0.6} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'water-eject') {
    const shakeX = Math.sin(frame * 1.4) * 4;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant="standard" rotate={-1.3} delay={0} seed={88} withTape padding="16px 28px">
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span style={{ fontSize: 42, display: 'inline-block', transform: `translateX(${shakeX}px)` }}>💧</span>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 35, fontWeight: 900, color: THEME.textMain }}>
                表屏下滑点「排水」→ 甩一甩
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: THEME.primary }}>
                SONIC WATER EJECTION
              </div>
            </div>
          </div>
        </DieCutSticker>
        <Sequence from={4} durationInFrames={36}>
          <Audio src={staticFile('sfx/pop-water.mp3')} volume={0.72} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'dual-key-shot') {
    const flashed = frame >= 48;
    const pulse = 1 + Math.sin(frame * 0.45) * 0.1;
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
        <DieCutSticker variant={flashed ? 'highlight' : 'standard'} rotate={flashed ? 1.2 : -1.3} delay={0} seed={99} padding="16px 28px">
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ width: 56, height: 66, borderRadius: 14, border: `3px solid ${flashed ? THEME.white : THEME.primary}`, position: 'relative', flexShrink: 0 }}>
              <div style={{ position: 'absolute', right: -10, top: 10, width: 9, height: 16, borderRadius: 3, backgroundColor: flashed ? THEME.white : THEME.primary, transform: `scale(${pulse})` }} />
              <div style={{ position: 'absolute', right: -9, bottom: 10, width: 8, height: 18, borderRadius: 3, backgroundColor: flashed ? THEME.white : THEME.primary, transform: `scale(${pulse})` }} />
            </div>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 35, fontWeight: 900 }}>
                {flashed ? '✓ 带表体截屏已同步相册' : '[表冠] + [下键] 同时短按'}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: flashed ? THEME.primaryLight : THEME.primary, marginTop: 2 }}>
                {flashed ? 'FRAMED SCREENSHOT SYNCED' : 'DUAL HARDWARE KEY COMBO'}
              </div>
            </div>
          </div>
        </DieCutSticker>
        <Sequence from={0} durationInFrames={14}>
          <Audio src={staticFile('sfx/click-ui.mp3')} volume={0.62} />
        </Sequence>
        <Sequence from={48} durationInFrames={34}>
          <Audio src={staticFile('sfx/camera-snap.mp3')} volume={0.75} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  if (cardType === 'ending-recap') {
    const items = [
      '01 碰一碰支付', '02 微信挂/回', '03 语音设闹钟',
      '04 表机互找', '05 遥控拍照', '06 手电筒',
      '07 腕上录音', '08 声波排水', '09 带壳截屏',
    ];
    return (
      <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', padding: '0 28px', opacity: exit }}>
        <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {items.map((label, i) => (
            <DieCutSticker
              key={label}
              variant={i % 4 === 0 ? 'highlight' : 'standard'}
              rotate={(i % 3 - 1) * 1.3}
              delay={i * 4}
              seed={110 + i}
              padding="12px 10px"
              radius={14}
              style={{ width: '100%' }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, textAlign: 'center', whiteSpace: 'nowrap' }}>
                {label}
              </div>
            </DieCutSticker>
          ))}
        </div>
        <Sequence from={4} durationInFrames={64}>
          <Audio src={staticFile('sfx/tech-chime.mp3')} volume={0.58} />
        </Sequence>
      </AbsoluteFill>
    );
  }

  // ending-cta
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center', opacity: exit }}>
      <div style={{ display: 'flex', gap: 22 }}>
        <DieCutSticker variant="standard" rotate={-1.8} delay={0} seed={121} padding="16px 26px">
          <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900, color: THEME.textMain }}>
            💬 评论区告诉我
          </span>
        </DieCutSticker>
        <DieCutSticker variant="highlight" rotate={1.6} delay={12} seed={122} withTape padding="16px 28px">
          <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 900 }}>
            + 关注get玩机技巧
          </span>
        </DieCutSticker>
      </div>
      <Sequence from={0} durationInFrames={18}>
        <Audio src={staticFile('sfx/pop-bubble.mp3')} volume={0.58} />
      </Sequence>
      <Sequence from={12} durationInFrames={60}>
        <Audio src={staticFile('sfx/success-bell.mp3')} volume={0.58} />
      </Sequence>
    </AbsoluteFill>
  );
};
