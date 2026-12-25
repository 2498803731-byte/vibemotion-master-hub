import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../components/shared';

export const shot03Schema = z.object({
  engineName: z.string(),
  accentCyan: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type Shot03Props = z.infer<typeof shot03Schema>;

export const shot03DefaultProps: Shot03Props = {
  engineName: '本地部署 · H3',
  accentCyan: '#00F0FF',
  showSafeZone: false,
};

export const Shot03LocalH3Workflow: React.FC<Shot03Props> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = easeSpring(frame, fps, 4, 15, 140);
  const n1In = easeSpring(frame, fps, 24, 14, 145); // 传参考图
  const n2In = easeSpring(frame, fps, 58, 14, 145); // 填提示词
  const n3In = easeSpring(frame, fps, 108, 14, 145); // 选竖屏分辨率
  const n4In = easeSpring(frame, fps, 150, 13, 140); // 生成口播素材

  const promptFull = '室内自然光，博主正对镜头自然口播，清晰唇形同步，电影级肤质...';
  const typedLen = Math.floor(clampInterp(frame, [66, 114], [0, promptFull.length]));
  const typedPrompt = promptFull.slice(0, typedLen);

  const wire1 = clampInterp(frame, [42, 62], [0, 1]);
  const wire2 = clampInterp(frame, [96, 118], [0, 1]);
  const wire3 = clampInterp(frame, [136, 158], [0, 1]);

  const genProgress = Math.round(clampInterp(frame, [162, 212], [0, 100]));
  const donePop = easeSpring(frame, fps, 212, 12, 180);

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 35% 22%, #182336 0%, #0D1017 65%, #090B10 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle ComfyUI Blueprint Dot Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(130, 180, 255, 0.16) 1.3px, transparent 1.3px)',
            backgroundSize: '26px 26px',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 8,
            bottom: SAFE_ZONE.bottom + 8,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.right,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {/* Top Step Banner */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              borderRadius: 14,
              backgroundColor: 'rgba(18, 24, 38, 0.88)',
              border: `1.5px solid ${props.accentCyan}`,
              boxShadow: `0 8px 28px ${props.accentCyan}26`,
              opacity: headerIn,
              transform: `translateY(${(1 - headerIn) * -18}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                  backgroundColor: props.accentCyan,
                  color: '#081018',
                  padding: '4px 9px',
                  borderRadius: 6,
                }}
              >
                STEP 01
              </span>
              <span style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 900, color: '#FFFFFF' }}>
                {props.engineName} 人像工作流
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  backgroundColor: '#39F28E',
                  boxShadow: '0 0 10px #39F28E',
                }}
              />
              <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#7BF5B2', fontWeight: 700 }}>
                LOCAL GPU
              </span>
            </div>
          </div>

          {/* Node Canvas Container */}
          <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {/* Animated SVG Connecting Wires */}
            <svg
              width={SAFE_ZONE.width}
              height={740}
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
            >
              <defs>
                <filter id="h3WireGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Wire 1: Node 1 -> Node 2 */}
              <path
                d="M 160 148 C 160 190, 420 170, 420 212"
                fill="none"
                stroke={props.accentCyan}
                strokeWidth={3.5}
                strokeDasharray={400}
                strokeDashoffset={400 * (1 - wire1)}
                filter="url(#h3WireGlow)"
              />
              {/* Wire 2: Node 2 -> Node 3 */}
              <path
                d="M 420 356 C 420 392, 190 384, 190 422"
                fill="none"
                stroke="#7B93FF"
                strokeWidth={3.5}
                strokeDasharray={400}
                strokeDashoffset={400 * (1 - wire2)}
                filter="url(#h3WireGlow)"
              />
              {/* Wire 3: Node 3 -> Node 4 */}
              <path
                d="M 290 524 C 290 554, 290 558, 290 584"
                fill="none"
                stroke="#39F28E"
                strokeWidth={4}
                strokeDasharray={180}
                strokeDashoffset={180 * (1 - wire3)}
                filter="url(#h3WireGlow)"
              />
            </svg>

            {/* NODE 1: 传参考图 */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '88%',
                borderRadius: 15,
                backgroundColor: 'rgba(20, 26, 40, 0.94)',
                border: `1.5px solid ${frame >= 28 ? props.accentCyan : 'rgba(255,255,255,0.14)'}`,
                padding: '13px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxShadow: '0 14px 32px rgba(0,0,0,0.4)',
                opacity: n1In,
                transform: `translateX(${(1 - n1In) * -28}px)`,
              }}
            >
              {/* Stylized Portrait Reference Thumbnail */}
              <div
                style={{
                  width: 78,
                  height: 96,
                  borderRadius: 11,
                  background: 'linear-gradient(155deg, #2D3B59 0%, #6D5B8A 60%, #E0A888 100%)',
                  border: `1.5px solid ${props.accentCyan}`,
                  position: 'relative',
                  overflow: 'hidden',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                }}
              >
                <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: '#F6DFD2', position: 'absolute', top: 18 }} />
                <div style={{ width: 58, height: 42, borderRadius: '26px 26px 0 0', backgroundColor: '#1E2438' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: props.accentCyan, fontWeight: 800 }}>
                  NODE 01 · LOAD IMAGE
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 900, color: '#FFFFFF', marginTop: 3 }}>
                  上传参考图
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: '#8FA2C2', marginTop: 4 }}>
                  portrait_ref_01.png · 锁脸一致 ✓
                </div>
              </div>
            </div>

            {/* NODE 2: 填提示词 */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '92%',
                alignSelf: 'flex-end',
                borderRadius: 15,
                backgroundColor: 'rgba(20, 26, 40, 0.94)',
                border: `1.5px solid ${frame >= 64 ? '#7B93FF' : 'rgba(255,255,255,0.14)'}`,
                padding: '13px 16px',
                boxShadow: '0 14px 32px rgba(0,0,0,0.4)',
                opacity: n2In,
                transform: `translateX(${(1 - n2In) * 28}px)`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#9AB2FF', fontWeight: 800 }}>
                  NODE 02 · PROMPT ENCODER
                </span>
                <span style={{ fontFamily: FONT_SANS, fontSize: 17, fontWeight: 800, color: '#FFFFFF' }}>
                  填写提示词
                </span>
              </div>
              <div
                style={{
                  borderRadius: 10,
                  backgroundColor: 'rgba(8, 12, 22, 0.85)',
                  border: '1px solid rgba(154,178,255,0.28)',
                  padding: '10px 12px',
                  fontFamily: FONT_SANS,
                  fontSize: 17,
                  color: '#E5EEFF',
                  minHeight: 62,
                  lineHeight: 1.45,
                }}
              >
                {typedPrompt}
                <span style={{ color: props.accentCyan, opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0 }}>▍</span>
              </div>
            </div>

            {/* NODE 3: 选好竖屏分辨率 */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '94%',
                borderRadius: 15,
                backgroundColor: 'rgba(20, 26, 40, 0.94)',
                border: `1.5px solid ${frame >= 112 ? '#F5DA42' : 'rgba(255,255,255,0.14)'}`,
                padding: '13px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 14px 32px rgba(0,0,0,0.4)',
                opacity: n3In,
                transform: `translateY(${(1 - n3In) * 24}px)`,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#F5DA42', fontWeight: 800 }}>
                  NODE 03 · LATENT RESOLUTION
                </div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 23, fontWeight: 900, color: '#FFFFFF', marginTop: 3 }}>
                  选好竖屏分辨率
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div
                  style={{
                    padding: '7px 10px',
                    borderRadius: 9,
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    color: 'rgba(255,255,255,0.35)',
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    textDecoration: 'line-through',
                  }}
                >
                  16:9
                </div>
                <div
                  style={{
                    padding: '7px 14px',
                    borderRadius: 9,
                    backgroundColor: '#F5DA42',
                    color: '#0D1017',
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    boxShadow: '0 0 20px rgba(245,218,66,0.45)',
                  }}
                >
                  9:16 · 1080×1920 ✓
                </div>
              </div>
            </div>

            {/* NODE 4: 直接生成口播素材 */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: 16,
                background: 'linear-gradient(135deg, rgba(16, 44, 42, 0.95), rgba(18, 28, 46, 0.95))',
                border: `2px solid ${genProgress === 100 ? '#39F28E' : 'rgba(57,242,142,0.45)'}`,
                padding: '15px 18px',
                boxShadow: genProgress === 100 ? '0 0 36px rgba(57,242,142,0.35)' : '0 14px 30px rgba(0,0,0,0.45)',
                opacity: n4In,
                transform: `scale(${0.92 + n4In * 0.08})`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: '#39F28E', fontWeight: 800 }}>
                    OUTPUT · H3 VIDEO GENERATOR
                  </div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 900, color: '#FFFFFF', marginTop: 2 }}>
                    直接生成口播人像素材
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 30,
                    fontWeight: 900,
                    color: '#39F28E',
                    transform: genProgress === 100 ? `scale(${0.9 + donePop * 0.15})` : 'none',
                  }}
                >
                  {genProgress}%
                </div>
              </div>

              <div style={{ height: 11, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${genProgress}%`,
                    background: 'linear-gradient(90deg, #00F0FF, #39F28E)',
                    boxShadow: '0 0 14px #39F28E',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 9, fontFamily: FONT_MONO, fontSize: 13, color: '#A5E8C5' }}>
                <span>h3_talking_head_9x16.mp4</span>
                <span>{genProgress === 100 ? '✓ READY FOR STEP 02' : 'RENDERING FRAMES...'}</span>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </VerticalStage>
  );
};
