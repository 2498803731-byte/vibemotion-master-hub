import React from 'react';
import { OffthreadVideo, Sequence, staticFile } from 'remotion';
import { z } from 'zod';
import { AdaptiveStage, AspectMode, ASPECT_CONFIG, FONT_MONO, FONT_SANS, getSafeZone } from '../components/shared';

export const BLENDER_SCENES = [
  {
    id: '3D-01',
    file: '01_vhs_deck.mp4',
    blend: '01_vhs_deck',
    title: '半透明 VHS 磁带滑入白银便携播放器',
    timestamp: '00:03 – 00:07',
    tech: 'Blender 4.2 EEVEE Next · 磨砂半透明聚碳酸酯材质 + 环形发光 OLED + 机械工业风按键旋钮',
  },
  {
    id: '3D-02',
    file: '02_retro_camera.mp4',
    blend: '02_retro_camera',
    title: '复古旁轴相机 + 青橙玻璃滤镜翻开',
    timestamp: '00:54 – 00:58',
    tech: 'Blender 4.2 EEVEE Next · 拉丝银金属 + 9叶光圈 + BLENDED 无噪点青橙半透明玻璃滤镜铰链动画',
  },
  {
    id: '3D-03',
    file: '03_model_drawer.mp4',
    blend: '03_model_drawer',
    title: '暗黑桌面抽屉滑出 + 3D 模型图标块弹跳',
    timestamp: '02:00 – 02:06',
    tech: 'Blender 4.2 EEVEE Next · 橙色自发光拉手 + 9枚倒角发光模型方块波浪式弹起',
  },
  {
    id: '3D-04',
    file: '04_outro_keycaps.mp4',
    blend: '04_outro_keycaps',
    title: '片尾三连机械按键（点赞 / 收藏 / 转发）',
    timestamp: '02:28 – 02:36',
    tech: 'Blender 4.2 EEVEE Next · 旋钮转动 + 三枚背光机械键逐一按下点亮顶部 LED 与底部灯带',
  },
] as const;

export const blenderShowcaseSchema = z.object({
  aspect: z.enum(['9:16', '16:9']).default('9:16'),
  selectedSceneIndex: z.number().int().min(-1).max(3).default(-1),
  showHudOverlay: z.boolean().default(false),
  hudAccent: z.string().default('#B8E858'),
  showSafeZone: z.boolean().default(false),
});

export type BlenderShowcaseProps = z.infer<typeof blenderShowcaseSchema>;

export const blenderShowcaseDefaultProps: BlenderShowcaseProps = {
  aspect: '9:16',
  selectedSceneIndex: -1,
  showHudOverlay: false,
  hudAccent: '#B8E858',
  showSafeZone: false,
};

const CLIP_DURATION = 90;

const SingleBlenderClip: React.FC<{
  scene: (typeof BLENDER_SCENES)[number];
  aspect: AspectMode;
  showHudOverlay: boolean;
  hudAccent: string;
}> = ({ scene, aspect, showHudOverlay, hudAccent }) => {
  const folder = ASPECT_CONFIG[aspect].folder;
  const sz = getSafeZone(aspect);
  const src = staticFile(`blender/${folder}/${scene.file}`);

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#06070B' }}>
      <OffthreadVideo
        src={src}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {showHudOverlay && (
        <div
          style={{
            position: 'absolute',
            top: sz.top + 10,
            left: sz.left + 10,
            backgroundColor: 'rgba(10, 12, 18, 0.78)',
            border: `1.5px solid ${hudAccent}`,
            borderRadius: 10,
            padding: '7px 14px',
            color: '#FFFFFF',
            fontFamily: FONT_SANS,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 800, color: hudAccent }}>
            {scene.id} · BLENDER 4.2 ({aspect})
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, marginTop: 2 }}>{scene.title}</div>
        </div>
      )}
    </div>
  );
};

export const Blender3DShowcase: React.FC<BlenderShowcaseProps> = ({
  aspect,
  selectedSceneIndex,
  showHudOverlay,
  hudAccent,
  showSafeZone,
}) => {
  const activeAspect = aspect as AspectMode;
  if (selectedSceneIndex >= 0 && selectedSceneIndex < BLENDER_SCENES.length) {
    return (
      <AdaptiveStage aspect={activeAspect} showSafeZone={showSafeZone}>
        <SingleBlenderClip
          scene={BLENDER_SCENES[selectedSceneIndex]}
          aspect={activeAspect}
          showHudOverlay={showHudOverlay}
          hudAccent={hudAccent}
        />
      </AdaptiveStage>
    );
  }

  return (
    <AdaptiveStage aspect={activeAspect} showSafeZone={showSafeZone}>
      {BLENDER_SCENES.map((s, idx) => (
        <Sequence key={s.id} from={idx * CLIP_DURATION} durationInFrames={CLIP_DURATION}>
          <SingleBlenderClip
            scene={s}
            aspect={activeAspect}
            showHudOverlay={showHudOverlay}
            hudAccent={hudAccent}
          />
        </Sequence>
      ))}
    </AdaptiveStage>
  );
};
