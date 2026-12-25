import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import {
  Box,
  Check,
  Copy,
  Film,
  Frame,
  Layers,
  RotateCcw,
  Search,
  Sliders,
  Sparkles,
  Sticker,
  Terminal,
  BarChart3,
  Clapperboard,
} from 'lucide-react';

// 1. Vibe Editorial MG
import { CANVAS_W, CANVAS_H, FPS } from '../modules/vibe/components/shared';
import { MG01CalendarNotebook, mg01DefaultProps } from '../modules/vibe/compositions/MG01CalendarNotebook';
import { MG02GlassFolderFan, mg02DefaultProps } from '../modules/vibe/compositions/MG02GlassFolderFan';
import { MG03TimelineCompare, mg03DefaultProps } from '../modules/vibe/compositions/MG03TimelineCompare';
import { MG04EditorialNewspaper, mg04DefaultProps } from '../modules/vibe/compositions/MG04EditorialNewspaper';
import { MG05GlowingSplinePath, mg05DefaultProps } from '../modules/vibe/compositions/MG05GlowingSplinePath';
import { MG06KineticPortraitType, mg06DefaultProps } from '../modules/vibe/compositions/MG06KineticPortraitType';
import { MG07PromptTerminalUI, mg07DefaultProps } from '../modules/vibe/compositions/MG07PromptTerminalUI';
import {
  MasterShowreel,
  masterShowreelDefaultProps,
  MASTER_DURATION,
} from '../modules/vibe/compositions/MasterShowreel';

// 2. Multi-Style Short-Video MG + Transparent Sticker Packs
import { AllMGShowreel } from '../modules/style/compositions/AllMGShowreel';
import { MG01MagazineCarousel } from '../modules/style/compositions/MG01MagazineCarousel';
import { MG02RetroCollage } from '../modules/style/compositions/MG02RetroCollage';
import { MG03SplitSliceAndPills } from '../modules/style/compositions/MG03SplitSliceAndPills';
import { MG04SpeakerMaskTypography } from '../modules/style/compositions/MG04SpeakerMaskTypography';
import { MG05BusinessMindmapGlass } from '../modules/style/compositions/MG05BusinessMindmapGlass';
import { MG06TechPowerFlow } from '../modules/style/compositions/MG06TechPowerFlow';
import { MG07DataVizImpact } from '../modules/style/compositions/MG07DataVizImpact';
import { MG08RhythmCards } from '../modules/style/compositions/MG08RhythmCards';
import {
  StandaloneChapterSticker,
  StandaloneFeatureCard,
  StandaloneIntroTitle,
  StandaloneStepCard,
} from '../modules/style/compositions/StandaloneStickerPacks';

// 3. Talking-Head Storyboard MG (AI AutoEdit)
import { TOTAL_PREVIEW_FRAMES } from '../modules/script/data/scriptShots';
import { FullScriptPreview, fullScriptDefaultProps } from '../modules/script/compositions/FullScriptPreview';
import { Shot01OpeningHook, shot01DefaultProps } from '../modules/script/compositions/Shot01OpeningHook';
import { Shot02KineticRhythm, shot02DefaultProps } from '../modules/script/compositions/Shot02KineticRhythm';
import { Shot03LocalH3Workflow, shot03DefaultProps } from '../modules/script/compositions/Shot03LocalH3Workflow';
import { Shot04AntigravityAutoEdit, shot04DefaultProps } from '../modules/script/compositions/Shot04AntigravityAutoEdit';
import { Shot05SkillAnatomy, shot05DefaultProps } from '../modules/script/compositions/Shot05SkillAnatomy';
import { Shot06EditorValue, shot06DefaultProps } from '../modules/script/compositions/Shot06EditorValue';
import { Shot07VerticalCTA, shot07DefaultProps } from '../modules/script/compositions/Shot07VerticalCTA';

// 4. Luxury Etiquette Editorial MG + 3D
import { EtiquetteLuxuryPack, etiquettePackDefaultProps } from '../modules/etiquette/EtiquetteLuxuryPack';

// 5. 16:9 60fps Blood Pressure DataViz MG
import { BloodPressure24h, defaultBloodPressureProps } from '../modules/dataviz/BloodPressure24h';

// 6. Unified Blender 4.2 3D Modeling Hub
import {
  ALL_BLENDER_SCENES,
  Blender3DHub,
  blenderHubDefaultProps,
  CORE_3D_TOTAL_FRAMES,
} from '../modules/blender3d/Blender3DHub';

type Category = 'all' | 'showreel' | 'vibe-mg' | 'style-mg' | 'script-mg' | 'sticker-viz' | '3d';

interface TemplateItem {
  id: string;
  compositionId: string;
  category: Exclude<Category, 'all'>;
  badge: string;
  title: string;
  sourceProject: string;
  aspectLabel: string;
  description: string;
  durationInFrames: number;
  width: number;
  height: number;
  fps: number;
  supportsSafeZone?: boolean;
  transparentBg?: boolean;
  component: React.FC<any>;
  defaultProps: Record<string, any>;
  blendFile?: string;
  blenderScript?: string;
}

const FEATURE_CARD_OPTIONS = [
  'nfc-success',
  'wechat-bubble',
  'voice-wave',
  'battery-card',
  'wrist-shake',
  'sos-radar',
  'camera-shutter',
  'ending-recap',
];

const TEMPLATES: TemplateItem[] = [
  // ===== SHOWREELS (4) =====
  {
    id: 'reel-vibe',
    compositionId: 'VibeMasterShowreel',
    category: 'showreel',
    badge: 'SHOWREEL',
    title: 'Vibe MG + Blender 3D 综合样片',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '48 秒串联展示全部 7 套手账/科技 MG 动效与 6 套 Blender 4.2 真实 3D 场景。',
    durationInFrames: MASTER_DURATION,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MasterShowreel,
    defaultProps: masterShowreelDefaultProps,
  },
  {
    id: 'reel-style',
    compositionId: 'StyleAllMGShowreel',
    category: 'showreel',
    badge: 'STYLE REEL',
    title: '短视频 8 大热门 MG 风格连播',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '60 秒连续展示杂志轮播、黑白红拼贴、人物遮罩、毛玻璃导图、科技电流、波形图表等 8 套风格。',
    durationInFrames: 1800,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: AllMGShowreel,
    defaultProps: {},
  },
  {
    id: 'reel-script',
    compositionId: 'ScriptFullPreview',
    category: 'showreel',
    badge: 'SCRIPT REEL',
    title: 'AI 口播全自动分镜 MG+3D 全片',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '7 镜完整口播分镜样片：涵盖黄金 3 秒擂台钩子、卡点标尺、节点工作流、四轨时间线与竖屏 CTA。',
    durationInFrames: TOTAL_PREVIEW_FRAMES,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: FullScriptPreview,
    defaultProps: fullScriptDefaultProps,
  },
  {
    id: 'reel-3d-all',
    compositionId: 'Blender3DHub-AllCore',
    category: 'showreel',
    badge: '3D REEL',
    title: 'Blender 4.2 全部 7 套 3D 场景连播',
    sourceProject: 'vibe + esther',
    aspectLabel: '9:16 竖屏',
    description: '连播本机全部 7 套 Blender 4.2 EEVEE Next 参数化 3D 建模作品（含新增轻奢黑金礼盒）。',
    durationInFrames: CORE_3D_TOTAL_FRAMES,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Blender3DHub,
    defaultProps: blenderHubDefaultProps,
  },

  // ===== 1. VIBE EDITORIAL MG (7) =====
  {
    id: 'vibe-mg01',
    compositionId: 'VibeMG01-CalendarNotebook',
    category: 'vibe-mg',
    badge: 'VIBE-01',
    title: '极简日历 & 螺旋手账翻页',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '日历日期圈选展开 + 3D 透视螺旋线圈本翻页 + 红色音频波形与动态勾选清单。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG01CalendarNotebook,
    defaultProps: mg01DefaultProps,
  },
  {
    id: 'vibe-mg02',
    compositionId: 'VibeMG02-GlassFolderFan',
    category: 'vibe-mg',
    badge: 'VIBE-02',
    title: '毛玻璃文件夹 & 扇形帧卡',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '点阵纸底 + 裁切角标 + 磨砂玻璃文件夹收纳卡片，平滑切至 13 张连续帧扇形画廊。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG02GlassFolderFan,
    defaultProps: mg02DefaultProps,
  },
  {
    id: 'vibe-mg03',
    compositionId: 'VibeMG03-TimelineCompare',
    category: 'vibe-mg',
    badge: 'VIBE-03',
    title: '浅色时间轴 & 逐帧对比滑块',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '30fps 标尺播放头滑动、算力点阵消耗条，以及 118 vs 120 帧左右擦除对比 UI。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG03TimelineCompare,
    defaultProps: mg03DefaultProps,
  },
  {
    id: 'vibe-mg04',
    compositionId: 'VibeMG04-EditorialNewspaper',
    category: 'vibe-mg',
    badge: 'VIBE-04',
    title: '复古报纸运镜 & Sound Off',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '贴胶带对开报纸 2D 推拉运镜与荧光黄划词高光，切入 Sound On → Off 静音动效。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG04EditorialNewspaper,
    defaultProps: mg04DefaultProps,
  },
  {
    id: 'vibe-mg05',
    compositionId: 'VibeMG05-GlowingSplinePath',
    category: 'vibe-mg',
    badge: 'VIBE-05',
    title: '暗黑发光曲线路径（AI 图谱）',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '电光蓝贝塞尔曲线避开右侧按钮区向下延展，依次触发全模态参考、金色声波与计数。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG05GlowingSplinePath,
    defaultProps: mg05DefaultProps,
  },
  {
    id: 'vibe-mg06',
    compositionId: 'VibeMG06-KineticPortraitType',
    category: 'vibe-mg',
    badge: 'VIBE-06',
    title: '人物前景遮罩 & 标语扫光',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '前景人物与巨型背景半透明字叠层排版 + 品牌金句逐词弹入扫光。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG06KineticPortraitType,
    defaultProps: mg06DefaultProps,
  },
  {
    id: 'vibe-mg07',
    compositionId: 'VibeMG07-PromptTerminalUI',
    category: 'vibe-mg',
    badge: 'VIBE-07',
    title: '提示词终端 & 用时对比条',
    sourceProject: 'vibe-mg-3d-recreation',
    aspectLabel: '9:16 竖屏',
    description: '/imagine 指令打字机 + 编号构图笔记 + 传统 1,000 秒 vs AI 1 秒冲击比例条。',
    durationInFrames: 150,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: MG07PromptTerminalUI,
    defaultProps: mg07DefaultProps,
  },

  // ===== 2. MULTI-STYLE SHORT-VIDEO MG (8) =====
  {
    id: 'style-mg01',
    compositionId: 'StyleMG01-MagazineCarousel',
    category: 'style-mg',
    badge: 'STYLE-01',
    title: '冷蓝高定杂志聚光灯 & 3D 轮播',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '4 层顶部聚光灯羽化渐变 + 蓝紫磨砂底板 + 3:4 卡片顺时针 3D 轮转高亮 + 柔光描边口播。',
    durationInFrames: 180,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG01MagazineCarousel,
    defaultProps: {
      showBadge: false,
      quoteLine1: '“剪辑之下',
      quoteLine2: '自是无境”',
      englishDisplay: 'PRESIDENT',
    },
  },
  {
    id: 'style-mg02',
    compositionId: 'StyleMG02-RetroCollage',
    category: 'style-mg',
    badge: 'STYLE-02',
    title: '黑白红复古杂志拼贴风',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '粗黑毛笔涂鸦扫屏 + 黑白抠像缩放漂移 + 斜向引导线生长 + 错位红底关键词卡。',
    durationInFrames: 180,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG02RetroCollage,
    defaultProps: {
      showBadge: false,
      keyword1: '打破常规排版',
      keyword2: '强化视觉记忆',
    },
  },
  {
    id: 'style-mg03',
    compositionId: 'StyleMG03-SplitSliceAndPills',
    category: 'style-mg',
    badge: 'STYLE-03',
    title: '多格分屏切片 & 序号胶囊节点树',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '高频视觉切换：多格斜切切片、弹跳序号胶囊标签与展开式逻辑节点树。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG03SplitSliceAndPills,
    defaultProps: { showBadge: false },
  },
  {
    id: 'style-mg04',
    compositionId: 'StyleMG04-SpeakerMaskTypography',
    category: 'style-mg',
    badge: 'STYLE-04',
    title: '人物遮罩巨型双语字 & 红叉辟谣',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '人物前景遮挡超大双语标题 + 三列编号图卡 + 双列大红叉边界辟谣对比。',
    durationInFrames: 210,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG04SpeakerMaskTypography,
    defaultProps: { showBadge: false },
  },
  {
    id: 'style-mg05',
    compositionId: 'StyleMG05-BusinessMindmapGlass',
    category: 'style-mg',
    badge: 'STYLE-05',
    title: '高级商业毛玻璃三卡 & 导图树',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '白雾商业思维导图分支树 + 毛玻璃三列虚线图标卡 + 斜切对比分屏。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG05BusinessMindmapGlass,
    defaultProps: { showBadge: false },
  },
  {
    id: 'style-mg06',
    compositionId: 'StyleMG06-TechPowerFlow',
    category: 'style-mg',
    badge: 'STYLE-06',
    title: '硬核科技代码雨 & 电流链路流程',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '代码雨电弧开场 + 全链路电流节点流程（含故障切红与无缝切换备用通路动画）。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG06TechPowerFlow,
    defaultProps: { showBadge: false },
  },
  {
    id: 'style-mg07',
    compositionId: 'StyleMG07-DataVizImpact',
    category: 'style-mg',
    badge: 'STYLE-07',
    title: '数据可视化冲击组（波形+滚数）',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '阶梯倍增柱状图 + 15 倍双轨波形动态对比 + 巨型高速滚动核心数据。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG07DataVizImpact,
    defaultProps: { showBadge: false },
  },
  {
    id: 'style-mg08',
    compositionId: 'StyleMG08-RhythmCards',
    category: 'style-mg',
    badge: 'STYLE-08',
    title: '节奏冲击卡（时间轴+开关+气泡）',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '9:16 竖屏',
    description: '顶部时间轴推进 + 拟物拨动开关切换 + 词义双气泡拆解对比卡片。',
    durationInFrames: 210,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    component: MG08RhythmCards,
    defaultProps: { showBadge: false },
  },

  // ===== 3. TALKING-HEAD STORYBOARD & LUXURY ETIQUETTE MG (8) =====
  {
    id: 'script-01',
    compositionId: 'Script01-OpeningHook',
    category: 'script-mg',
    badge: 'SHOT-01',
    title: '黄金 3 秒钩子（CRT + 擂台 3D 联动）',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '双 Blender 3D 场景无缝接力 + 强冲突核心问题大卡片，专治前 3 秒划走。',
    durationInFrames: 180,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot01OpeningHook,
    defaultProps: shot01DefaultProps,
  },
  {
    id: 'script-02',
    compositionId: 'Script02-KineticRhythm',
    category: 'script-mg',
    badge: 'SHOT-02',
    title: '口播卡点动能实演（30fps 标尺）',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '30fps 时间轴标尺 + 逐字律动追踪 + 关键词 1.35× 过冲放大 + 声波 SFX 弹出。',
    durationInFrames: 210,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot02KineticRhythm,
    defaultProps: shot02DefaultProps,
  },
  {
    id: 'script-03',
    compositionId: 'Script03-LocalH3Workflow',
    category: 'script-mg',
    badge: 'SHOT-03',
    title: 'AI 节点连线工作流（ComfyUI 风格）',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '暗色网格画布 + 发光 SVG 贝塞尔连线依次点亮「输入 → 提示词 → 参数 → 100% 输出」。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot03LocalH3Workflow,
    defaultProps: shot03DefaultProps,
  },
  {
    id: 'script-04',
    compositionId: 'Script04-AntigravityAutoEdit',
    category: 'script-mg',
    badge: 'SHOT-04',
    title: '四轨全自动时间线 + 3D 魔方冲击',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '双素材卡片汇聚引擎 + 展开字幕/动效/音效/配乐四轨扫描线 + 黑金魔方碎裂。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot04AntigravityAutoEdit,
    defaultProps: shot04DefaultProps,
  },
  {
    id: 'script-05',
    compositionId: 'Script05-SkillAnatomy',
    category: 'script-mg',
    badge: 'SHOT-05',
    title: 'Skill 规则解剖卡 & 流水线复用',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: 'macOS 代码卡展示锁定剪辑规则 + 多条任务滑过流水线一键出片（联动 DiT 3D）。',
    durationInFrames: 300,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot05SkillAnatomy,
    defaultProps: shot05DefaultProps,
  },
  {
    id: 'script-06',
    compositionId: 'Script06-EditorValue',
    category: 'script-mg',
    badge: 'SHOT-06',
    title: '核心价值金句扫光（联动金属工牌 3D）',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '杂志前景排版 + 对比划掉卡片 + 金色扫光升华 + Blender 金属悬挂工牌 3D。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot06EditorValue,
    defaultProps: shot06DefaultProps,
  },
  {
    id: 'script-07',
    compositionId: 'Script07-VerticalCTA',
    category: 'script-mg',
    badge: 'SHOT-07',
    title: '16:9 vs 9:16 稀缺对比 & 结尾 CTA',
    sourceProject: 'ai-autoedit-script-preview',
    aspectLabel: '9:16 竖屏',
    description: '灰暗堆叠 16:9 退场 → 高亮 9:16 竖屏主体弹出 → 资料包领取按钮与互动条。',
    durationInFrames: 210,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Shot07VerticalCTA,
    defaultProps: shot07DefaultProps,
  },
  {
    id: 'etiquette-luxury',
    compositionId: 'EtiquetteMG-LuxuryEditorial',
    category: 'script-mg',
    badge: 'LUXURY MG',
    title: '港风轻奢手账 MG + 3D 礼盒套装',
    sourceProject: 'esther-gift-etiquette-edit',
    aspectLabel: '9:16 竖屏',
    description: '暖米点阵杂志手账 + 雷区压力值进度条 + 磨砂黑金三步话术卡 + 轻奢 3D 礼盒合规金句。',
    durationInFrames: 240,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: EtiquetteLuxuryPack,
    defaultProps: etiquettePackDefaultProps,
  },

  // ===== 4. TRANSPARENT STICKER PACKS & 16:9 DATAVIZ MG (5) =====
  {
    id: 'dataviz-bp24h',
    compositionId: 'DataViz-BloodPressure24h',
    category: 'sticker-viz',
    badge: '16:9 60FPS',
    title: '24 小时血压变化双卡同步曲线',
    sourceProject: 'bp-24h-mg-remotion',
    aspectLabel: '16:9 横屏',
    description: '1920×1080 60fps 暗黑医疗级数据动效：左右卡片同步进场，红折线与蓝贝塞尔曲线同步绘制与波纹弹点。',
    durationInFrames: 360,
    width: 1920,
    height: 1080,
    fps: 60,
    component: BloodPressure24h,
    defaultProps: defaultBloodPressureProps,
  },
  {
    id: 'sticker-chapter',
    compositionId: 'Sticker-ChapterCard',
    category: 'sticker-viz',
    badge: 'ALPHA 贴纸',
    title: '剪映透明贴纸 · 章节邮票卡',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '680×280 Alpha',
    description: '可导出 ProRes 4444 透明通道，直接拖入剪映叠加的手账模切章节标题贴纸（含内置音效）。',
    durationInFrames: 120,
    width: 680,
    height: 280,
    fps: FPS,
    transparentBg: true,
    component: StandaloneChapterSticker,
    defaultProps: {
      num: '01',
      title: '支付宝碰一碰',
      tag: 'NFC TAP TO PAY',
    },
  },
  {
    id: 'sticker-step',
    compositionId: 'Sticker-StepCard',
    category: 'sticker-viz',
    badge: 'ALPHA 贴纸',
    title: '剪映透明贴纸 · 渐进步骤流程条',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '960×240 Alpha',
    description: '透明背景多步骤进度卡片，按节拍逐项高亮步骤并配清脆 UI 点击音效。',
    durationInFrames: 150,
    width: 960,
    height: 240,
    fps: FPS,
    transparentBg: true,
    component: StandaloneStepCard,
    defaultProps: {
      steps: ['打开支付宝', '手机绑定', '开启 NFC'],
      stepInterval: 42,
    },
  },
  {
    id: 'sticker-intro',
    compositionId: 'Sticker-IntroTitle',
    category: 'sticker-viz',
    badge: 'ALPHA 贴纸',
    title: '剪映透明贴纸 · 开场模切大标题',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '940×400 Alpha',
    description: '手账白边模切质感开场标题组件，支持透明通道直接叠在真人实拍画面上方。',
    durationInFrames: 135,
    width: 940,
    height: 400,
    fps: FPS,
    transparentBg: true,
    component: StandaloneIntroTitle,
    defaultProps: {},
  },
  {
    id: 'sticker-feature',
    compositionId: 'Sticker-FeatureCard',
    category: 'sticker-viz',
    badge: 'ALPHA 贴纸',
    title: '剪映透明贴纸 · 8 款功能弹窗卡',
    sourceProject: 'vertical-mg-preview',
    aspectLabel: '920×260 Alpha',
    description: '内置 8 种功能卡片样式（NFC/微信气泡/声波/续航/摇腕/SOS雷达/快门/结尾总结），右侧实时切换。',
    durationInFrames: 120,
    width: 920,
    height: 260,
    fps: FPS,
    transparentBg: true,
    component: StandaloneFeatureCard,
    defaultProps: {
      cardType: 'nfc-success',
    },
  },

  // ===== 5. BLENDER 4.2 3D MODELING TEMPLATES (7 CORE + 4 CUSTOM VARIANTS) =====
  ...ALL_BLENDER_SCENES.map((s, idx): TemplateItem => ({
    id: `blender-${s.id.toLowerCase()}`,
    compositionId: 'Blender3DHub-AllCore',
    category: '3d',
    badge: s.id,
    title: s.title,
    sourceProject: s.sourceProject,
    aspectLabel: s.variant === 'core' ? '9:16 3D 核心' : '9:16 3D 定制版',
    description: s.tech,
    durationInFrames: s.durationInFrames,
    width: CANVAS_W,
    height: CANVAS_H,
    fps: FPS,
    supportsSafeZone: true,
    component: Blender3DHub,
    defaultProps: {
      selectedSceneIndex: idx,
      showHudOverlay: false,
      hudAccent: '#F5DA42',
      showSafeZone: false,
    },
    blendFile: s.blend,
    blenderScript: s.script,
  })),
];

const FIELD_LABELS: Record<string, string> = {
  title: '主标题',
  tagline: '副标语',
  accentColor: '主题强调色',
  accentYellow: '高亮黄色',
  accentGold: '金色高光',
  accentCyan: '青色强调',
  highlightColor: '荧光笔颜色',
  splineColor: '曲线发光色',
  hudAccent: 'HUD 标签色',
  include3D: '混剪包含 Blender 3D',
  showHudOverlay: '显示左上角 3D 资产角标',
  selectedSceneIndex: '3D 场景编号 (-1=全部核心, 0~10=单场)',
  showBadge: '显示顶部风格角标',
  quoteLine1: '主金句第 1 行',
  quoteLine2: '主金句第 2 行',
  englishDisplay: '背景巨型英文',
  keyword1: '关键词 1',
  keyword2: '关键词 2',
  num: '章节序号',
  tag: '英文标签',
  stepInterval: '步骤间隔（帧）',
  cardType: '贴纸卡片类型',
  mainTitle: '主标题',
  leftTitle: '左卡标题',
  leftSubtitle: '左卡副标题',
  rightTitle: '右卡标题',
  rightSubtitle: '右卡副标题',
  sleepBadgeText: '睡眠徽章文案',
  dayLabel: '白天标签',
  nightLabel: '夜间标签',
  bottomCaption: '底部结论文案',
  redColor: '异常曲线红',
  blueColor: '参考曲线蓝',
  issueText: '杂志刊头文案',
  hookTitle: '开场痛点大标题',
  mistake1: '雷区标题',
  mistakeQuote: '雷区反例台词',
  scriptLine1: '高情商话术 1',
  scriptLine2: '高情商话术 2',
  scriptLine3: '高情商话术 3',
  ctaTagline: '收尾金句 CTA',
  monthTitle: '月份标题',
  calendarYear: '日历年份',
  highlightDay: '圈选日期',
  folderTitle: '文件夹名称',
  headerTitle: '时间轴标题',
  headline: '报纸大标题',
  statHighlight: '高光数据',
  personName: '人物姓名',
  brandTitle: '品牌标题',
  promptCommand: '终端 Prompt 指令',
  manualSeconds: '传统耗时（秒）',
  aiSeconds: 'AI 耗时（秒）',
};

const CATEGORY_TABS: { id: Category; label: string; count: number }[] = [
  { id: 'all', label: '全部', count: TEMPLATES.length },
  { id: 'showreel', label: '样片', count: TEMPLATES.filter((t) => t.category === 'showreel').length },
  { id: 'vibe-mg', label: 'Vibe MG', count: TEMPLATES.filter((t) => t.category === 'vibe-mg').length },
  { id: 'style-mg', label: '多风格 MG', count: TEMPLATES.filter((t) => t.category === 'style-mg').length },
  { id: 'script-mg', label: '口播/礼仪', count: TEMPLATES.filter((t) => t.category === 'script-mg').length },
  { id: 'sticker-viz', label: '贴纸/图表', count: TEMPLATES.filter((t) => t.category === 'sticker-viz').length },
  { id: '3d', label: 'Blender 3D', count: TEMPLATES.filter((t) => t.category === '3d').length },
];

function badgePalette(cat: TemplateItem['category']): { bg: string; color: string } {
  switch (cat) {
    case 'showreel':
      return { bg: 'rgba(0,240,255,0.16)', color: '#00F0FF' };
    case 'vibe-mg':
      return { bg: 'rgba(91,134,255,0.20)', color: '#8AB0FF' };
    case 'style-mg':
      return { bg: 'rgba(168,85,247,0.22)', color: '#D8B4FE' };
    case 'script-mg':
      return { bg: 'rgba(244,63,94,0.20)', color: '#FDA4AF' };
    case 'sticker-viz':
      return { bg: 'rgba(16,185,129,0.20)', color: '#6EE7B7' };
    case '3d':
      return { bg: 'rgba(245,218,66,0.18)', color: '#F5DA42' };
  }
}

export const PreviewApp: React.FC = () => {
  const [category, setCategory] = useState<Category>('all');
  const [query, setQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>('reel-vibe');
  const [showSafeZoneGuide, setShowSafeZoneGuide] = useState<boolean>(true);
  const [propsMap, setPropsMap] = useState<Record<string, Record<string, any>>>(() => {
    const init: Record<string, Record<string, any>> = {};
    for (const t of TEMPLATES) {
      init[t.id] = { ...t.defaultProps };
    }
    return init;
  });
  const [copiedMode, setCopiedMode] = useState<'none' | 'json' | 'cmd'>('none');

  const activeTemplate = useMemo(
    () => TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0],
    [selectedId]
  );

  const activeProps = propsMap[activeTemplate.id] ?? activeTemplate.defaultProps;

  const playerInputProps = useMemo(() => {
    if (activeTemplate.supportsSafeZone) {
      return { ...activeProps, showSafeZone: showSafeZoneGuide };
    }
    return activeProps;
  }, [activeProps, activeTemplate.supportsSafeZone, showSafeZoneGuide]);

  const exportProps = useMemo(() => {
    const clean = { ...activeProps };
    delete clean.showSafeZone;
    return clean;
  }, [activeProps]);

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      if (category !== 'all' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.badge.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.sourceProject.toLowerCase().includes(q) ||
        t.compositionId.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const updateProp = (key: string, value: any) => {
    setPropsMap((prev) => ({
      ...prev,
      [activeTemplate.id]: {
        ...prev[activeTemplate.id],
        [key]: value,
      },
    }));
  };

  const resetProps = () => {
    setPropsMap((prev) => ({
      ...prev,
      [activeTemplate.id]: { ...activeTemplate.defaultProps },
    }));
  };

  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(exportProps, null, 2));
    setCopiedMode('json');
    setTimeout(() => setCopiedMode('none'), 1800);
  };

  const isAlphaSticker = Boolean(activeTemplate.transparentBg);
  const outExt = isAlphaSticker ? 'mov' : 'mp4';
  const codecFlags = isAlphaSticker ? ' --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le' : '';
  const hasProps = Object.keys(exportProps).length > 0;
  const renderCommand = hasProps
    ? `[IO.File]::WriteAllText("out/props.json", '${JSON.stringify(exportProps).replace(/'/g, "''")}'); npx remotion render src/index.ts ${activeTemplate.compositionId} out/${activeTemplate.id}.${outExt}${codecFlags} --props=out/props.json`
    : `npx remotion render src/index.ts ${activeTemplate.compositionId} out/${activeTemplate.id}.${outExt}${codecFlags}`;

  const handleCopyCmd = async () => {
    await navigator.clipboard.writeText(renderCommand);
    setCopiedMode('cmd');
    setTimeout(() => setCopiedMode('none'), 1800);
  };

  const isPortrait = activeTemplate.height > activeTemplate.width;
  const aspectRatio = `${activeTemplate.width} / ${activeTemplate.height}`;

  const renderCategoryIcon = (cat: TemplateItem['category']) => {
    switch (cat) {
      case '3d':
        return <Box size={16} color="#F5DA42" />;
      case 'showreel':
        return <Film size={16} color="#00F0FF" />;
      case 'sticker-viz':
        return activeTemplate.transparentBg ? (
          <Sticker size={16} color="#6EE7B7" />
        ) : (
          <BarChart3 size={16} color="#6EE7B7" />
        );
      case 'script-mg':
        return <Clapperboard size={16} color="#FDA4AF" />;
      default:
        return <Layers size={16} color="#8AB0FF" />;
    }
  };

  const editableEntries = Object.entries(activeProps).filter(
    ([key, val]) =>
      key !== 'showSafeZone' &&
      (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean')
  );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '355px 1fr 345px',
        height: '100vh',
        overflow: 'hidden',
        background: '#090B10',
      }}
    >
      {/* LEFT SIDEBAR: UNIFIED TEMPLATE CATALOG */}
      <aside
        style={{
          borderRight: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          flexDirection: 'column',
          background: '#101219',
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #00F0FF, #6366F1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#090B10',
                flexShrink: 0,
              }}
            >
              <Sparkles size={19} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#FFF' }}>全量 MG + Blender 3D 模板库</div>
              <div style={{ fontSize: 11, color: '#8C93A8', marginTop: 2 }}>
                已整合 28 套 MG · 7 套 3D (+4 定制) · 4 样片
              </div>
            </div>
          </div>

          {/* Search input */}
          <div
            style={{
              marginTop: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: '#171A24',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: 9,
              padding: '7px 10px',
            }}
          >
            <Search size={14} color="#7B8298" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索模板名 / 编号 / 风格 / 工程..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#F4F5F8',
                fontSize: 12.5,
              }}
            />
          </div>

          {/* Category filter chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCategory(tab.id)}
                  style={{
                    border: active ? '1px solid #00F0FF' : '1px solid rgba(255,255,255,0.1)',
                    background: active ? 'rgba(0,240,255,0.15)' : 'rgba(255,255,255,0.03)',
                    color: active ? '#00F0FF' : '#A9B0C3',
                    borderRadius: 7,
                    padding: '4px 8px',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Template List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '10px 12px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {filteredTemplates.map((item) => {
            const isSelected = item.id === activeTemplate.id;
            const bp = badgePalette(item.category);
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                style={{
                  textAlign: 'left',
                  padding: '11px 12px',
                  borderRadius: 12,
                  border: isSelected ? '1.5px solid #5B86FF' : '1px solid rgba(255,255,255,0.07)',
                  background: isSelected ? 'rgba(91,134,255,0.15)' : 'rgba(255,255,255,0.025)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      padding: '2px 7px',
                      borderRadius: 5,
                      background: bp.bg,
                      color: bp.color,
                    }}
                  >
                    {item.badge}
                  </span>
                  <span style={{ fontSize: 10.5, color: '#7D8498', fontFamily: 'Consolas, monospace' }}>
                    {item.aspectLabel} · {(item.durationInFrames / item.fps).toFixed(1)}s
                  </span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#F4F5F8' }}>{item.title}</div>
                <div style={{ fontSize: 11.2, color: '#8F96A9', marginTop: 4, lineHeight: 1.4 }}>
                  {item.description}
                </div>
              </button>
            );
          })}
          {filteredTemplates.length === 0 && (
            <div style={{ padding: 24, textAlign: 'center', color: '#7D8498', fontSize: 13 }}>
              没有匹配的模板，请更换关键词。
            </div>
          )}
        </div>
      </aside>

      {/* CENTER STAGE: ADAPTIVE PLAYER (9:16 / 16:9 / TRANSPARENT ALPHA STICKER) */}
      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px 26px',
          background: 'radial-gradient(circle at 50% 35%, #171B27 0%, #090B10 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 780,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {renderCategoryIcon(activeTemplate.category)}
              <span style={{ fontSize: 17, fontWeight: 800, color: '#FFF' }}>{activeTemplate.title}</span>
            </div>
            <div style={{ fontSize: 12, color: '#8C92A4', marginTop: 3 }}>
              <code style={{ color: '#C6D4FF' }}>{activeTemplate.compositionId}</code> · {activeTemplate.width}×
              {activeTemplate.height} · {activeTemplate.fps} fps ·{' '}
              {(activeTemplate.durationInFrames / activeTemplate.fps).toFixed(1)}s · 来源{' '}
              <span style={{ color: '#A5B4FC' }}>{activeTemplate.sourceProject}</span>
            </div>
          </div>

          {activeTemplate.supportsSafeZone && (
            <button
              onClick={() => setShowSafeZoneGuide((v) => !v)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '8px 12px',
                borderRadius: 10,
                border: showSafeZoneGuide ? '1.5px solid #00F0FF' : '1px solid rgba(255,255,255,0.16)',
                background: showSafeZoneGuide ? 'rgba(0,240,255,0.16)' : 'rgba(255,255,255,0.05)',
                color: showSafeZoneGuide ? '#00F0FF' : '#B4BBD0',
                fontSize: 12,
                fontWeight: 800,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              <Frame size={15} />
              剪映安全区：{showSafeZoneGuide ? '开启' : '关闭'}
            </button>
          )}
        </div>

        {/* Adaptive Preview Viewport */}
        <div
          style={{
            ...(isPortrait
              ? {
                  height: 'calc(100vh - 120px)',
                  maxHeight: 820,
                  aspectRatio,
                  borderRadius: 24,
                }
              : {
                  width: '100%',
                  maxWidth: activeTemplate.transparentBg ? 700 : 860,
                  aspectRatio,
                  borderRadius: 18,
                }),
            overflow: 'hidden',
            boxShadow: '0 28px 80px rgba(0,0,0,0.68), 0 0 0 1px rgba(255,255,255,0.15)',
            background: activeTemplate.transparentBg
              ? 'repeating-conic-gradient(#1f2430 0% 25%, #151922 0% 50%) 50% / 22px 22px'
              : '#000',
          }}
        >
          <Player
            key={activeTemplate.id}
            component={activeTemplate.component}
            inputProps={playerInputProps}
            durationInFrames={activeTemplate.durationInFrames}
            compositionWidth={activeTemplate.width}
            compositionHeight={activeTemplate.height}
            fps={activeTemplate.fps}
            controls
            loop
            autoPlay
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </main>

      {/* RIGHT SIDEBAR: LIVE PARAMETER EDITOR & EXPORT */}
      <aside
        style={{
          borderLeft: '1px solid rgba(255,255,255,0.08)',
          background: '#101219',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '16px 16px 13px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sliders size={16} color="#8AB0FF" />
            <span style={{ fontSize: 14, fontWeight: 800, color: '#FFF' }}>实时参数 & 导出配置</span>
          </div>
          {editableEntries.length > 0 && (
            <button
              onClick={resetProps}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                color: '#A9B0C3',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 7,
                padding: '4px 8px',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={12} /> 重置
            </button>
          )}
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 13,
          }}
        >
          {editableEntries.length === 0 ? (
            <div
              style={{
                padding: 13,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                fontSize: 12,
                color: '#A9B0C3',
                lineHeight: 1.6,
              }}
            >
              当前模板为固定编排样式，可直接一键渲染成片，或在 <code>src/modules/</code> 源码中按需自定义文案与素材。
            </div>
          ) : (
            editableEntries.map(([key, val]) => {
              const label = FIELD_LABELS[key] ?? key;
              const isColor = typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val);

              return (
                <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#B8C0D4',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{label}</span>
                    <span style={{ fontFamily: 'Consolas, monospace', fontSize: 10.5, color: '#6E758A' }}>
                      {key}
                    </span>
                  </label>

                  {key === 'cardType' ? (
                    <select
                      value={String(val)}
                      onChange={(e) => updateProp(key, e.target.value)}
                      style={{
                        background: '#191C26',
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: 8,
                        padding: '8px 10px',
                        color: '#FFF',
                        fontSize: 13,
                      }}
                    >
                      {FEATURE_CARD_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : typeof val === 'boolean' ? (
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        cursor: 'pointer',
                        fontSize: 13,
                        color: '#E4E7F0',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={val}
                        onChange={(e) => updateProp(key, e.target.checked)}
                        style={{ width: 17, height: 17, accentColor: '#5B86FF' }}
                      />
                      {val ? '已开启' : '已关闭'}
                    </label>
                  ) : typeof val === 'number' ? (
                    <input
                      type="number"
                      value={val}
                      onChange={(e) => updateProp(key, Number(e.target.value))}
                      style={{
                        background: '#191C26',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 8,
                        padding: '7px 10px',
                        color: '#FFF',
                        fontSize: 13,
                        fontFamily: 'Consolas, monospace',
                      }}
                    />
                  ) : isColor ? (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <input
                        type="color"
                        value={val}
                        onChange={(e) => updateProp(key, e.target.value)}
                        style={{ width: 40, height: 32, border: 'none', background: 'transparent', cursor: 'pointer' }}
                      />
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => updateProp(key, e.target.value)}
                        style={{
                          flex: 1,
                          background: '#191C26',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: 8,
                          padding: '7px 10px',
                          color: '#FFF',
                          fontSize: 13,
                          fontFamily: 'Consolas, monospace',
                        }}
                      />
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={String(val)}
                      onChange={(e) => updateProp(key, e.target.value)}
                      style={{
                        background: '#191C26',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 8,
                        padding: '7px 10px',
                        color: '#FFF',
                        fontSize: 13,
                      }}
                    />
                  )}
                </div>
              );
            })
          )}

          {activeTemplate.blendFile && (
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'rgba(245,218,66,0.08)',
                border: '1px solid rgba(245,218,66,0.28)',
                fontSize: 11.5,
                color: '#E7DC9B',
                lineHeight: 1.55,
              }}
            >
              <strong>Blender 4.2 源文件：</strong>
              <br />
              工程：<code>{activeTemplate.blendFile}</code>
              <br />
              脚本：<code>{activeTemplate.blenderScript}</code>
              <br />
              修改配置后运行 <code>blender/render_all.ps1</code> 即可重渲 1080×1920 3D 成片。
            </div>
          )}

          {activeTemplate.transparentBg && (
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.3)',
                fontSize: 11.5,
                color: '#A7F3D0',
                lineHeight: 1.55,
              }}
            >
              <strong>剪映透明通道贴纸：</strong>
              棋盘格为透明区域，下方渲染命令已自动带上 <code>ProRes 4444 (yuva444p10le)</code> Alpha 参数，导入剪映直接叠加使用。
            </div>
          )}

          {activeTemplate.supportsSafeZone && (
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'rgba(0,240,255,0.07)',
                border: '1px solid rgba(0,240,255,0.22)',
                fontSize: 11.5,
                color: '#B8EDF4',
                lineHeight: 1.55,
              }}
            >
              <strong>9:16 剪映安全区规范：</strong>
              顶 <code>228px</code> / 右 <code>144px</code> / 底 <code>396px</code> 无遮挡。导出时自动隐藏青色参考线。
            </div>
          )}
        </div>

        {/* Bottom Export Buttons */}
        <div
          style={{
            padding: '13px 16px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <button
            onClick={handleCopyJson}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '8px 12px',
              borderRadius: 9,
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(255,255,255,0.05)',
              color: '#F4F5F8',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {copiedMode === 'json' ? <Check size={14} color="#49F28E" /> : <Copy size={14} />}
            {copiedMode === 'json' ? '已复制当前参数 JSON' : '复制当前模板 JSON 配置'}
          </button>

          <button
            onClick={handleCopyCmd}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: '10px 12px',
              borderRadius: 9,
              border: 'none',
              background: 'linear-gradient(90deg, #4E7CFF, #7A5BFF)',
              color: '#FFFFFF',
              fontSize: 12.5,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {copiedMode === 'cmd' ? <Check size={14} /> : <Terminal size={14} />}
            {copiedMode === 'cmd'
              ? '已复制一键渲染命令！'
              : isAlphaSticker
                ? '复制透明通道 (.mov) 渲染命令'
                : '复制一键无字幕渲染命令'}
          </button>
        </div>
      </aside>
    </div>
  );
};
