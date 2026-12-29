import React from 'react';
import { Composition } from 'remotion';
import {
  KAE01ViewportDeconstruct,
  KAE02TackySlash,
  KAE03FistDomino3D,
  KAE04BehindSpeakerSync,
  KAE05OrbitQuestionCards,
  KAE06WorkflowCursorDemo,
  KAE07CubeSlam3D,
  KAE08ProNLE12Tracks,
  KAE09CinemaStage3D,
  KAE10SkillAccordionAndSilence,
  KAE11BoxingFight3D,
  KAE12RewindClock,
  KAE13AspectMorphCards,
  KAE14WarmKeycapsCTA,
  KAE_FPS,
  KAE_H,
  KAE_W,
} from './Kae14Templates';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="KAE01-ViewportDeconstruct" component={KAE01ViewportDeconstruct} durationInFrames={120} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ modeLabel: 'VIEWPORT · MULTI-LAYER', metricRight: 'LIP-SYNC: 99.8%', accentColor: '#8B1E28', showSafeZone: false }} />
    <Composition id="KAE02-TackySlash" component={KAE02TackySlash} durationInFrames={90} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ tackyLine1: '干货满满！赶紧点赞收藏！', tackyLine2: '（传统双行模板字幕）', rejectBadge: '✕ NOT THIS · 告别土味模板', showSafeZone: false }} />
    <Composition id="KAE03-FistDomino3D" component={KAE03FistDomino3D} durationInFrames={90} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ stepLabel: 'DEMO 04 · BLENDER 4.2 LTS', headline: '第一块骨牌倒了', showSafeZone: false }} />
    <Composition id="KAE04-BehindSpeakerSync" component={KAE04BehindSpeakerSync} durationInFrames={120} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ sealTitle: 'AI 听声自动排轨', leftPin: 'f0478', rightPin: 'f0506', showSafeZone: false }} />
    <Composition id="KAE05-OrbitQuestionCards" component={KAE05OrbitQuestionCards} durationInFrames={120} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ heroCardTitle: '生成这个我', heroStepTag: 'STEP 01 · 选中', showSafeZone: false }} />
    <Composition id="KAE06-WorkflowCursorDemo" component={KAE06WorkflowCursorDemo} durationInFrames={110} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ workflowName: 'ComfyUI · H3 WORKFLOW', ratioChoice: '9:16 (Portrait)', showSafeZone: false }} />
    <Composition id="KAE07-CubeSlam3D" component={KAE07CubeSlam3D} durationInFrames={72} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ badgeText: '一起交给 AI 自动接管', showSafeZone: false }} />
    <Composition id="KAE08-ProNLE12Tracks" component={KAE08ProNLE12Tracks} durationInFrames={115} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ headerText: 'AUTO-EDIT ENGINE · 12 ACTIVE TRACKS', showSafeZone: false }} />
    <Composition id="KAE09-CinemaStage3D" component={KAE09CinemaStage3D} durationInFrames={60} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ showSafeZone: false }} />
    <Composition id="KAE10-SkillAccordionAndSilence" component={KAE10SkillAccordionAndSilence} durationInFrames={115} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ rule1: '讲对比 → 拉分屏对比', rule2: '抛重点 → 给高定动效', rule3: '遇转折 → 主动大留白', showSafeZone: false }} />
    <Composition id="KAE11-BoxingFight3D" component={KAE11BoxingFight3D} durationInFrames={120} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ headline: '剪辑师，还有必要存在吗？', leftFighter: '⚡ AI 拳手', rightFighter: '🥊 人类剪辑师', showSafeZone: false }} />
    <Composition id="KAE12-RewindClock" component={KAE12RewindClock} durationInFrames={100} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ headline: '省下熬夜调动画的时间', cardText: '把体力活交给 AI', showSafeZone: false }} />
    <Composition id="KAE13-AspectMorphCards" component={KAE13AspectMorphCards} durationInFrames={120} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ pack1: '100+ 动效三维库', pack2: '竖屏剪辑 SKILL', pack3: 'H3 本地工作流', showSafeZone: false }} />
    <Composition id="KAE14-WarmKeycapsCTA" component={KAE14WarmKeycapsCTA} durationInFrames={120} fps={KAE_FPS} width={KAE_W} height={KAE_H} defaultProps={{ ctaPrompt: '评论区回复 · 领取全套竖屏方案', keycapText: '竖屏', showSafeZone: false }} />
  </>
);
