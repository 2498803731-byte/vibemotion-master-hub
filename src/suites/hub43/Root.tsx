import React from 'react';
import { Composition } from 'remotion';
import { CANVAS_W, CANVAS_H, FPS } from './modules/vibe/components/shared';

// 1. Vibe Editorial MG (7) + MasterShowreel
import { MG01CalendarNotebook, mg01Schema, mg01DefaultProps } from './modules/vibe/compositions/MG01CalendarNotebook';
import { MG02GlassFolderFan, mg02Schema, mg02DefaultProps } from './modules/vibe/compositions/MG02GlassFolderFan';
import { MG03TimelineCompare, mg03Schema, mg03DefaultProps } from './modules/vibe/compositions/MG03TimelineCompare';
import { MG04EditorialNewspaper, mg04Schema, mg04DefaultProps } from './modules/vibe/compositions/MG04EditorialNewspaper';
import { MG05GlowingSplinePath, mg05Schema, mg05DefaultProps } from './modules/vibe/compositions/MG05GlowingSplinePath';
import { MG06KineticPortraitType, mg06Schema, mg06DefaultProps } from './modules/vibe/compositions/MG06KineticPortraitType';
import { MG07PromptTerminalUI, mg07Schema, mg07DefaultProps } from './modules/vibe/compositions/MG07PromptTerminalUI';
import { MasterShowreel, masterShowreelSchema, masterShowreelDefaultProps, MASTER_DURATION } from './modules/vibe/compositions/MasterShowreel';

// 2. Short-Video Multi-Style MG (8) + AllMGShowreel + Transparent Sticker Packs (4)
import { AllMGShowreel } from './modules/style/compositions/AllMGShowreel';
import { MG01MagazineCarousel } from './modules/style/compositions/MG01MagazineCarousel';
import { MG02RetroCollage } from './modules/style/compositions/MG02RetroCollage';
import { MG03SplitSliceAndPills } from './modules/style/compositions/MG03SplitSliceAndPills';
import { MG04SpeakerMaskTypography } from './modules/style/compositions/MG04SpeakerMaskTypography';
import { MG05BusinessMindmapGlass } from './modules/style/compositions/MG05BusinessMindmapGlass';
import { MG06TechPowerFlow } from './modules/style/compositions/MG06TechPowerFlow';
import { MG07DataVizImpact } from './modules/style/compositions/MG07DataVizImpact';
import { MG08RhythmCards } from './modules/style/compositions/MG08RhythmCards';
import {
  StandaloneChapterSticker,
  StandaloneFeatureCard,
  StandaloneIntroTitle,
  StandaloneStepCard,
} from './modules/style/compositions/StandaloneStickerPacks';

// 3. AI-AutoEdit Talking-Head Storyboard MG (7) + FullScriptPreview
import { TOTAL_PREVIEW_FRAMES } from './modules/script/data/scriptShots';
import { FullScriptPreview, fullScriptSchema, fullScriptDefaultProps } from './modules/script/compositions/FullScriptPreview';
import { Shot01OpeningHook, shot01Schema, shot01DefaultProps } from './modules/script/compositions/Shot01OpeningHook';
import { Shot02KineticRhythm, shot02Schema, shot02DefaultProps } from './modules/script/compositions/Shot02KineticRhythm';
import { Shot03LocalH3Workflow, shot03Schema, shot03DefaultProps } from './modules/script/compositions/Shot03LocalH3Workflow';
import { Shot04AntigravityAutoEdit, shot04Schema, shot04DefaultProps } from './modules/script/compositions/Shot04AntigravityAutoEdit';
import { Shot05SkillAnatomy, shot05Schema, shot05DefaultProps } from './modules/script/compositions/Shot05SkillAnatomy';
import { Shot06EditorValue, shot06Schema, shot06DefaultProps } from './modules/script/compositions/Shot06EditorValue';
import { Shot07VerticalCTA, shot07Schema, shot07DefaultProps } from './modules/script/compositions/Shot07VerticalCTA';

// 4. Luxury Etiquette Editorial MG + 3D Pack
import { EtiquetteLuxuryPack, etiquettePackSchema, etiquettePackDefaultProps } from './modules/etiquette/EtiquetteLuxuryPack';

// 5. 16:9 60fps DataViz MG (Blood Pressure 24h)
import { BloodPressure24h, bloodPressureSchema, defaultBloodPressureProps } from './modules/dataviz/BloodPressure24h';

// 6. Unified Blender 4.2 3D Modeling Showcase (7 Core + 4 Customized Variants)
import {
  Blender3DHub,
  blenderHubSchema,
  blenderHubDefaultProps,
  CORE_3D_TOTAL_FRAMES,
} from './modules/blender3d/Blender3DHub';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ===== SHOWREELS ===== */}
      <Composition
        id="VibeMasterShowreel"
        component={MasterShowreel}
        durationInFrames={MASTER_DURATION}
        fps={FPS}
        width={CANVAS_W}
        height={CANVAS_H}
        schema={masterShowreelSchema}
        defaultProps={masterShowreelDefaultProps}
      />
      <Composition
        id="StyleAllMGShowreel"
        component={AllMGShowreel}
        durationInFrames={1800}
        fps={FPS}
        width={CANVAS_W}
        height={CANVAS_H}
      />
      <Composition
        id="ScriptFullPreview"
        component={FullScriptPreview}
        durationInFrames={TOTAL_PREVIEW_FRAMES}
        fps={FPS}
        width={CANVAS_W}
        height={CANVAS_H}
        schema={fullScriptSchema}
        defaultProps={fullScriptDefaultProps}
      />
      <Composition
        id="Blender3DHub-AllCore"
        component={Blender3DHub}
        durationInFrames={CORE_3D_TOTAL_FRAMES}
        fps={FPS}
        width={CANVAS_W}
        height={CANVAS_H}
        schema={blenderHubSchema}
        defaultProps={blenderHubDefaultProps}
      />

      {/* ===== 1. VIBE EDITORIAL MG (7) ===== */}
      <Composition id="VibeMG01-CalendarNotebook" component={MG01CalendarNotebook} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg01Schema} defaultProps={mg01DefaultProps} />
      <Composition id="VibeMG02-GlassFolderFan" component={MG02GlassFolderFan} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg02Schema} defaultProps={mg02DefaultProps} />
      <Composition id="VibeMG03-TimelineCompare" component={MG03TimelineCompare} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg03Schema} defaultProps={mg03DefaultProps} />
      <Composition id="VibeMG04-EditorialNewspaper" component={MG04EditorialNewspaper} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg04Schema} defaultProps={mg04DefaultProps} />
      <Composition id="VibeMG05-GlowingSplinePath" component={MG05GlowingSplinePath} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg05Schema} defaultProps={mg05DefaultProps} />
      <Composition id="VibeMG06-KineticPortraitType" component={MG06KineticPortraitType} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg06Schema} defaultProps={mg06DefaultProps} />
      <Composition id="VibeMG07-PromptTerminalUI" component={MG07PromptTerminalUI} durationInFrames={150} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={mg07Schema} defaultProps={mg07DefaultProps} />

      {/* ===== 2. MULTI-STYLE SHORT-VIDEO MG (8) ===== */}
      <Composition
        id="StyleMG01-MagazineCarousel"
        component={MG01MagazineCarousel}
        durationInFrames={180}
        fps={FPS}
        width={CANVAS_W}
        height={CANVAS_H}
        defaultProps={{ showBadge: false, quoteLine1: '“剪辑之下', quoteLine2: '自是无境”', englishDisplay: 'PRESIDENT' }}
      />
      <Composition
        id="StyleMG02-RetroCollage"
        component={MG02RetroCollage}
        durationInFrames={180}
        fps={FPS}
        width={CANVAS_W}
        height={CANVAS_H}
        defaultProps={{ showBadge: false, keyword1: '打破常规排版', keyword2: '强化视觉记忆' }}
      />
      <Composition id="StyleMG03-SplitSliceAndPills" component={MG03SplitSliceAndPills} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} defaultProps={{ showBadge: false }} />
      <Composition id="StyleMG04-SpeakerMaskTypography" component={MG04SpeakerMaskTypography} durationInFrames={210} fps={FPS} width={CANVAS_W} height={CANVAS_H} defaultProps={{ showBadge: false }} />
      <Composition id="StyleMG05-BusinessMindmapGlass" component={MG05BusinessMindmapGlass} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} defaultProps={{ showBadge: false }} />
      <Composition id="StyleMG06-TechPowerFlow" component={MG06TechPowerFlow} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} defaultProps={{ showBadge: false }} />
      <Composition id="StyleMG07-DataVizImpact" component={MG07DataVizImpact} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} defaultProps={{ showBadge: false }} />
      <Composition id="StyleMG08-RhythmCards" component={MG08RhythmCards} durationInFrames={210} fps={FPS} width={CANVAS_W} height={CANVAS_H} defaultProps={{ showBadge: false }} />

      {/* ===== 3. TALKING-HEAD STORYBOARD & LUXURY ETIQUETTE MG (8) ===== */}
      <Composition id="Script01-OpeningHook" component={Shot01OpeningHook} durationInFrames={180} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot01Schema} defaultProps={shot01DefaultProps} />
      <Composition id="Script02-KineticRhythm" component={Shot02KineticRhythm} durationInFrames={210} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot02Schema} defaultProps={shot02DefaultProps} />
      <Composition id="Script03-LocalH3Workflow" component={Shot03LocalH3Workflow} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot03Schema} defaultProps={shot03DefaultProps} />
      <Composition id="Script04-AntigravityAutoEdit" component={Shot04AntigravityAutoEdit} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot04Schema} defaultProps={shot04DefaultProps} />
      <Composition id="Script05-SkillAnatomy" component={Shot05SkillAnatomy} durationInFrames={300} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot05Schema} defaultProps={shot05DefaultProps} />
      <Composition id="Script06-EditorValue" component={Shot06EditorValue} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot06Schema} defaultProps={shot06DefaultProps} />
      <Composition id="Script07-VerticalCTA" component={Shot07VerticalCTA} durationInFrames={210} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={shot07Schema} defaultProps={shot07DefaultProps} />
      <Composition id="EtiquetteMG-LuxuryEditorial" component={EtiquetteLuxuryPack} durationInFrames={240} fps={FPS} width={CANVAS_W} height={CANVAS_H} schema={etiquettePackSchema} defaultProps={etiquettePackDefaultProps} />

      {/* ===== 4. TRANSPARENT STICKER PACKS & 16:9 DATAVIZ MG (5) ===== */}
      <Composition
        id="Sticker-ChapterCard"
        component={StandaloneChapterSticker}
        durationInFrames={120}
        fps={FPS}
        width={680}
        height={280}
        defaultProps={{ num: '01', title: '支付宝碰一碰', tag: 'NFC TAP TO PAY' }}
      />
      <Composition
        id="Sticker-StepCard"
        component={StandaloneStepCard}
        durationInFrames={150}
        fps={FPS}
        width={960}
        height={240}
        defaultProps={{ steps: ['打开支付宝', '手机绑定', '开启 NFC'], stepInterval: 42 }}
      />
      <Composition id="Sticker-IntroTitle" component={StandaloneIntroTitle} durationInFrames={135} fps={FPS} width={940} height={400} />
      <Composition
        id="Sticker-FeatureCard"
        component={StandaloneFeatureCard}
        durationInFrames={120}
        fps={FPS}
        width={920}
        height={260}
        defaultProps={{ cardType: 'nfc-success' as const }}
      />
      <Composition
        id="DataViz-BloodPressure24h"
        component={BloodPressure24h}
        durationInFrames={360}
        fps={60}
        width={1920}
        height={1080}
        schema={bloodPressureSchema}
        defaultProps={defaultBloodPressureProps}
      />
    </>
  );
};
