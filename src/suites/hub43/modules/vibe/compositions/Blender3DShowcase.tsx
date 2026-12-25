import React from 'react';
import { AbsoluteFill, Sequence, Video, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { VerticalStage, SAFE_ZONE, FONT_SANS, FONT_MONO, easeSpring, clampInterp } from '../components/shared';

export const blenderShowcaseSchema = z.object({
  selectedSceneIndex: z.number().min(-1).max(5),
  showHudOverlay: z.boolean(),
  hudAccent: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type BlenderShowcaseProps = z.infer<typeof blenderShowcaseSchema>;

export const blenderShowcaseDefaultProps: BlenderShowcaseProps = {
  selectedSceneIndex: -1,
  showHudOverlay: false,
  hudAccent: '#F5DA42',
  showSafeZone: false,
};

export const BLENDER_SCENES = [
  {
    id: '3D-01',
    file: 'blender/01_retro_crt_desk.mp4',
    poster: 'blender/01_retro_crt_desk.png',
    blend: '01_retro_crt_desk.blend',
    title: '复古 CRT 电脑桌面',
    enTitle: 'Retro CRT Monitor & Desk',
    timestamp: '00:06 – 00:16',
    tech: 'Bevel 倒角壳体 · 荧光屏自发光 · 便利贴材质 · 缓推运镜',
  },
  {
    id: '3D-02',
    file: 'blender/02_dit_spatiotemporal_cubes.mp4',
    poster: 'blender/02_dit_spatiotemporal_cubes.png',
    blend: '02_dit_spatiotemporal_cubes.blend',
    title: 'DiT 时空切片魔方',
    enTitle: 'DiT Spatiotemporal Patch Cubes',
    timestamp: '02:00 – 02:10',
    tech: 'UV 分块映射 · 4×6×4 时空阵列 · 发光线框高亮 · 聚合关键帧',
  },
  {
    id: '3D-03',
    file: 'blender/03_boxing_ring_arena.mp4',
    poster: 'blender/03_boxing_ring_arena.png',
    blend: '03_boxing_ring_arena.blend',
    title: '2026 拳击擂台模型对决',
    enTitle: '2026 Boxing Ring Showdown',
    timestamp: '02:40 – 02:46',
    tech: '顶部光束锥 · 绳索围栏 · 角色落地挤压弹跳 · 擂台聚光',
  },
  {
    id: '3D-04',
    file: 'blender/04_lanyard_id_badge.mp4',
    poster: 'blender/04_lanyard_id_badge.png',
    blend: '04_lanyard_id_badge.blend',
    title: '金属悬挂实习工牌',
    enTitle: '3D Hanging Lanyard ID Badge',
    timestamp: '03:26 – 03:32',
    tech: '螺旋弹簧曲线 · 多级阻尼钟摆 · 百叶窗斜光投影 · 双铭牌',
  },
  {
    id: '3D-05',
    file: 'blender/05_metal_cube_impact.mp4',
    poster: 'blender/05_metal_cube_impact.png',
    blend: '05_metal_cube_impact.blend',
    title: '黑金算力魔方坠地碎裂',
    enTitle: 'AI Metal Cube Ground Impact',
    timestamp: '04:06 – 04:08',
    tech: '拉丝铝倒角 · 放射裂纹 · 38 块碎屑迸飞 · 镜头冲击震动',
  },
  {
    id: '3D-06',
    file: 'blender/06_ocean_paper_boat.mp4',
    poster: 'blender/06_ocean_paper_boat.png',
    blend: '06_ocean_paper_boat.blend',
    title: '暗海浪涛与红边折纸小船',
    enTitle: 'Stormy Ocean & Origami Boat',
    timestamp: '07:06 – 07:16',
    tech: '双波浪置换 · 次表面青绿海水 · 折纸建模 · 夕阳逆光起伏',
  },
] as const;

const SingleBlenderClip: React.FC<{
  sceneIndex: number;
  showHud: boolean;
  accent: string;
}> = ({ sceneIndex, showHud, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const info = BLENDER_SCENES[sceneIndex] ?? BLENDER_SCENES[0];
  const hudIn = easeSpring(frame, fps, 4, 16, 130);
  const fadeOut = clampInterp(frame, [82, 90], [1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0B0E', opacity: fadeOut }}>
      <Video
        src={staticFile(info.file)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />

      {/* Optional top asset tag placed strictly inside Jianying 9:16 Safe Zone (zero bottom subtitles!) */}
      {showHud && (
        <div
          style={{
            position: 'absolute',
            top: SAFE_ZONE.top + 8,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.right,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            opacity: hudIn,
            transform: `translateY(${(1 - hudIn) * -14}px)`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(14, 15, 20, 0.72)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: 11,
              padding: '8px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span
              style={{
                backgroundColor: accent,
                color: '#141518',
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 800,
                padding: '3px 7px',
                borderRadius: 5,
              }}
            >
              BLENDER {info.id}
            </span>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>
                {info.title}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
                {info.blend}
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Blender3DShowcase: React.FC<BlenderShowcaseProps> = (props) => {
  if (props.selectedSceneIndex >= 0 && props.selectedSceneIndex < BLENDER_SCENES.length) {
    return (
      <VerticalStage showSafeZone={props.showSafeZone}>
        <SingleBlenderClip
          sceneIndex={props.selectedSceneIndex}
          showHud={props.showHudOverlay}
          accent={props.hudAccent}
        />
      </VerticalStage>
    );
  }

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#0A0B0E' }}>
        {BLENDER_SCENES.map((s, idx) => (
          <Sequence key={s.id} from={idx * 90} durationInFrames={90}>
            <SingleBlenderClip
              sceneIndex={idx}
              showHud={props.showHudOverlay}
              accent={props.hudAccent}
            />
          </Sequence>
        ))}
      </AbsoluteFill>
    </VerticalStage>
  );
};
