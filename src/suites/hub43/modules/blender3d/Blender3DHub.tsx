import React from 'react';
import { AbsoluteFill, Sequence, Video, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import {
  VerticalStage,
  SAFE_ZONE,
  FONT_SANS,
  FONT_MONO,
  easeSpring,
  clampInterp,
} from '../vibe/components/shared';

export const blenderHubSchema = z.object({
  selectedSceneIndex: z.number().min(-1).max(10),
  showHudOverlay: z.boolean(),
  hudAccent: z.string(),
  showSafeZone: z.boolean().optional(),
});

export type BlenderHubProps = z.infer<typeof blenderHubSchema>;

export const blenderHubDefaultProps: BlenderHubProps = {
  selectedSceneIndex: -1,
  showHudOverlay: false,
  hudAccent: '#F5DA42',
  showSafeZone: false,
};

export interface BlenderAssetItem {
  id: string;
  file: string;
  blend: string;
  script: string;
  sourceProject: string;
  variant: 'core' | 'custom';
  durationInFrames: number;
  title: string;
  enTitle: string;
  tech: string;
}

export const ALL_BLENDER_SCENES: BlenderAssetItem[] = [
  {
    id: '3D-01',
    file: 'blender/01_retro_crt_desk.mp4',
    blend: 'blender/scenes/01_retro_crt_desk.blend',
    script: 'blender/scripts/scene_01_crt_desk.py',
    sourceProject: 'vibe-mg-3d-recreation',
    variant: 'core',
    durationInFrames: 90,
    title: '复古 CRT 电脑桌面（原版）',
    enTitle: 'Retro CRT Monitor & Desk',
    tech: 'Bevel 倒角壳体 · 荧光屏自发光 · 5张可改字便利贴 · 机械键盘缓推运镜',
  },
  {
    id: '3D-02',
    file: 'blender/02_dit_spatiotemporal_cubes.mp4',
    blend: 'blender/scenes/02_dit_spatiotemporal_cubes.blend',
    script: 'blender/scripts/scene_02_dit_cubes.py',
    sourceProject: 'vibe-mg-3d-recreation',
    variant: 'core',
    durationInFrames: 90,
    title: 'DiT 时空切片魔方（原版）',
    enTitle: 'DiT Spatiotemporal Patch Cubes',
    tech: 'UV 分块映射 · 4×6×4 时空阵列 · 发光线框高亮 · 爆散聚合关键帧',
  },
  {
    id: '3D-03',
    file: 'blender/03_boxing_ring_arena.mp4',
    blend: 'blender/scenes/03_boxing_ring_arena.blend',
    script: 'blender/scripts/scene_03_boxing_ring.py',
    sourceProject: 'vibe-mg-3d-recreation',
    variant: 'core',
    durationInFrames: 90,
    title: '2026 拳击擂台模型对决（原版）',
    enTitle: '2026 Boxing Ring Showdown',
    tech: 'BLENDED 体积光锥 · 镀铬绳索围栏 · 角色落地挤压弹跳 · 可灵 vs Seedance',
  },
  {
    id: '3D-04',
    file: 'blender/04_lanyard_id_badge.mp4',
    blend: 'blender/scenes/04_lanyard_id_badge.blend',
    script: 'blender/scripts/scene_04_lanyard_badge.py',
    sourceProject: 'vibe-mg-3d-recreation',
    variant: 'core',
    durationInFrames: 90,
    title: '金属悬挂实习工牌（原版）',
    enTitle: '3D Hanging Lanyard ID Badge',
    tech: '3D 螺旋弹簧曲线 · 多级阻尼钟摆物理 · 百叶窗斜光投影 · 双珐琅摇摆铭牌',
  },
  {
    id: '3D-05',
    file: 'blender/05_metal_cube_impact.mp4',
    blend: 'blender/scenes/05_metal_cube_impact.blend',
    script: 'blender/scripts/scene_05_metal_cube_impact.py',
    sourceProject: 'vibe-mg-3d-recreation',
    variant: 'core',
    durationInFrames: 90,
    title: '黑金算力魔方坠地碎裂（原版）',
    enTitle: 'AI Metal Cube Ground Impact',
    tech: '拉丝铝倒角 · 发光缝隙暗墙 · 放射地面裂纹 · 38块碎屑迸飞 + 震镜',
  },
  {
    id: '3D-06',
    file: 'blender/06_ocean_paper_boat.mp4',
    blend: 'blender/scenes/06_ocean_paper_boat.blend',
    script: 'blender/scripts/scene_06_ocean_paper_boat.py',
    sourceProject: 'vibe-mg-3d-recreation',
    variant: 'core',
    durationInFrames: 90,
    title: '暗海浪涛与红边折纸小船',
    enTitle: 'Stormy Ocean & Origami Boat',
    tech: '双波浪置换网格 · 次表面青绿海水 · bmesh 红边折纸船 · 逆光浪峰起伏',
  },
  {
    id: '3D-07',
    file: 'blender/luxury_gift_box_3d.mp4',
    blend: 'blender/scenes/07_luxury_gift_box.blend',
    script: 'blender/scripts/scene_07_luxury_gift_box.py',
    sourceProject: 'esther-gift-etiquette-edit',
    variant: 'core',
    durationInFrames: 120,
    title: '轻奢黑金礼盒与轨道金环',
    enTitle: 'Luxury Gift Box & Orbital Rings',
    tech: '琥珀金倒角礼盒 · 绯红缎带蝴蝶结 · 双轨道拉丝金环 · 悬浮金粉景深运镜',
  },
  {
    id: '3D-01B',
    file: 'blender-autoedit/01_retro_crt_desk.mp4',
    blend: 'blender/scenes/01_retro_crt_desk.blend',
    script: 'blender/scripts/scene_01_crt_desk.py',
    sourceProject: 'ai-autoedit-script-preview',
    variant: 'custom',
    durationInFrames: 90,
    title: 'CRT 桌面 · AI自动剪辑定制版',
    enTitle: 'Retro CRT (AI Auto-Edit Variant)',
    tech: '复用 3D-01 参数化配置（config_autoedit.json）：AI AUTO-EDIT 屏幕 + 剪辑便利贴',
  },
  {
    id: '3D-03B',
    file: 'blender-autoedit/03_boxing_ring_arena.mp4',
    blend: 'blender/scenes/03_boxing_ring_arena.blend',
    script: 'blender/scripts/scene_03_boxing_ring.py',
    sourceProject: 'ai-autoedit-script-preview',
    variant: 'custom',
    durationInFrames: 90,
    title: '拳击擂台 · AI剪辑 vs 剪辑师',
    enTitle: 'Boxing Ring (AI vs Editor Variant)',
    tech: '复用 3D-03 参数化配置：2026 擂台「AI 剪辑」vs「剪辑师」冲突开场',
  },
  {
    id: '3D-04B',
    file: 'blender-autoedit/04_lanyard_id_badge.mp4',
    blend: 'blender/scenes/04_lanyard_id_badge.blend',
    script: 'blender/scripts/scene_04_lanyard_badge.py',
    sourceProject: 'ai-autoedit-script-preview',
    variant: 'custom',
    durationInFrames: 90,
    title: '金属工牌 · 剪辑师/导演定制版',
    enTitle: 'Lanyard Badge (Editor/Director Variant)',
    tech: '复用 3D-04 参数化配置：剪辑师不可替 / 导演 RHYTHM / 节奏感 & 审美铭牌',
  },
  {
    id: '3D-05B',
    file: 'blender-autoedit/05_metal_cube_impact.mp4',
    blend: 'blender/scenes/05_metal_cube_impact.blend',
    script: 'blender/scripts/scene_05_metal_cube_impact.py',
    sourceProject: 'ai-autoedit-script-preview',
    variant: 'custom',
    durationInFrames: 90,
    title: '黑金魔方 · Antigravity Skill 版',
    enTitle: 'Metal Cube (Antigravity Skill Variant)',
    tech: '复用 3D-05 参数化配置：Antigravity 口播动画 Skill 重磅坠地碎裂',
  },
];

export const CORE_3D_TOTAL_FRAMES = ALL_BLENDER_SCENES.filter((s) => s.variant === 'core').reduce(
  (sum, s) => sum + s.durationInFrames,
  0
);

const SingleClip: React.FC<{
  item: BlenderAssetItem;
  showHud: boolean;
  accent: string;
}> = ({ item, showHud, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hudIn = easeSpring(frame, fps, 4, 16, 130);
  const fadeOut = clampInterp(frame, [item.durationInFrames - 8, item.durationInFrames], [1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0B0E', opacity: fadeOut }}>
      <Video
        src={staticFile(item.file)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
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
              backgroundColor: 'rgba(14, 15, 20, 0.76)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.2)',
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
              BLENDER {item.id}
            </span>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>
                {item.title}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: 'rgba(255,255,255,0.68)', marginTop: 2 }}>
                {item.blend}
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Blender3DHub: React.FC<BlenderHubProps> = (props) => {
  if (props.selectedSceneIndex >= 0 && props.selectedSceneIndex < ALL_BLENDER_SCENES.length) {
    const target = ALL_BLENDER_SCENES[props.selectedSceneIndex];
    return (
      <VerticalStage showSafeZone={props.showSafeZone}>
        <SingleClip item={target} showHud={props.showHudOverlay} accent={props.hudAccent} />
      </VerticalStage>
    );
  }

  const coreScenes = ALL_BLENDER_SCENES.filter((s) => s.variant === 'core');
  let cursor = 0;

  return (
    <VerticalStage showSafeZone={props.showSafeZone}>
      <AbsoluteFill style={{ backgroundColor: '#0A0B0E' }}>
        {coreScenes.map((s) => {
          const from = cursor;
          cursor += s.durationInFrames;
          return (
            <Sequence key={s.id} from={from} durationInFrames={s.durationInFrames}>
              <SingleClip item={s} showHud={props.showHudOverlay} accent={props.hudAccent} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </VerticalStage>
  );
};
