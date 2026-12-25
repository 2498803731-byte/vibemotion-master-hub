import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import {
  Copy,
  Check,
  RotateCcw,
  Layers,
  Box,
  Film,
  Sliders,
  Terminal,
  Sparkles,
  Frame,
  Smartphone,
  Monitor,
  Columns2,
} from 'lucide-react';
import { ASPECT_CONFIG, AspectMode, FPS } from '../components/shared';
import { MG01BlueprintCursorSwap, mg01DefaultProps } from '../compositions/MG01BlueprintCursorSwap';
import { MG02DeskStoryboardPrompt, mg02DefaultProps } from '../compositions/MG02DeskStoryboardPrompt';
import { MG03SplitFlapPricing4K, mg03DefaultProps } from '../compositions/MG03SplitFlapPricing4K';
import { MG04PinboardColorCompare, mg04DefaultProps } from '../compositions/MG04PinboardColorCompare';
import { MG05BinderArenaLeaderboard, mg05DefaultProps } from '../compositions/MG05BinderArenaLeaderboard';
import { MG06DualTabletTechHUD, mg06DefaultProps } from '../compositions/MG06DualTabletTechHUD';
import {
  Blender3DShowcase,
  BLENDER_SCENES,
  blenderShowcaseDefaultProps,
} from '../compositions/Blender3DShowcase';
import {
  MasterShowreel,
  masterShowreelDefaultProps,
  MASTER_DURATION,
} from '../compositions/MasterShowreel';

type Category = 'all' | 'showreel' | 'mg' | '3d';
type ViewMode = 'split' | '9:16' | '16:9';

interface TemplateItem {
  id: string;
  compBaseId: string;
  category: Exclude<Category, 'all'>;
  badge: string;
  title: string;
  timestamp: string;
  description: string;
  durationInFrames: number;
  component: React.FC<any>;
  defaultProps: Record<string, any>;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: 'master',
    compBaseId: 'MasterShowreel',
    category: 'showreel',
    badge: 'FULL REEL',
    title: '全片复刻综合样片（6×MG + 4×3D）',
    timestamp: '00:00 – 02:37',
    description: '完整串联《被Ai“真实了！”》核心视觉段落，支持 9:16 竖屏安全区与 16:9 横屏双版实时对照。',
    durationInFrames: MASTER_DURATION,
    component: MasterShowreel,
    defaultProps: masterShowreelDefaultProps,
  },
  {
    id: 'mg01',
    compBaseId: 'MG01-BlueprintCursorSwap',
    category: 'mg',
    badge: 'MG-01',
    title: '制图纸像素光标框选换词',
    timestamp: '00:00 – 00:03',
    description: '工程网格桌面 + 35mm胶片边条 + 像素手拖拽荧光绿选框把「render」瞬切为「渲染」。',
    durationInFrames: 120,
    component: MG01BlueprintCursorSwap,
    defaultProps: mg01DefaultProps,
  },
  {
    id: 'mg02',
    compBaseId: 'MG02-DeskStoryboardPrompt',
    category: 'mg',
    badge: 'MG-02',
    title: '桌面平拍三视图 & 提示词胶囊',
    timestamp: '00:19 – 00:25',
    description: '4张角色参考卡 + ROLL 05 监视器进度条推拉 + 荧光绿打字机提示词悬浮卡片。',
    durationInFrames: 120,
    component: MG02DeskStoryboardPrompt,
    defaultProps: mg02DefaultProps,
  },
  {
    id: 'mg03',
    compBaseId: 'MG03-SplitFlapPricing4K',
    category: 'mg',
    badge: 'MG-03',
    title: '百叶窗光影胶片 + 4K & 翻页计价器',
    timestamp: '00:40 – 00:46',
    description: '百叶窗斜影白棚 + 滚动胶片丝带 + 4K Prime 玻璃角标 + 机械翻页计价牌与堆叠硬币。',
    durationInFrames: 120,
    component: MG03SplitFlapPricing4K,
    defaultProps: mg03DefaultProps,
  },
  {
    id: 'mg04',
    compBaseId: 'MG04-PinboardColorCompare',
    category: 'mg',
    badge: 'MG-04',
    title: '贴胶带色卡情绪板对比',
    timestamp: '00:47 – 00:53',
    description: '双模型画质同屏对比 + 5色提取色卡条 + 动态吸管取色圈 + 黄色便利贴与 35mm 标注。',
    durationInFrames: 120,
    component: MG04PinboardColorCompare,
    defaultProps: mg04DefaultProps,
  },
  {
    id: 'mg05',
    compBaseId: 'MG05-BinderArenaLeaderboard',
    category: 'mg',
    badge: 'MG-05',
    title: '活页画册 & Video Arena 排行榜',
    timestamp: '01:26 – 01:37',
    description: '金属活页杂志排版 + 像素手拉出蓝色高亮框 + 暗黑 ELO 评分榜 + My take 手写批注。',
    durationInFrames: 120,
    component: MG05BinderArenaLeaderboard,
    defaultProps: mg05DefaultProps,
  },
  {
    id: 'mg06',
    compBaseId: 'MG06-DualTabletTechHUD',
    category: 'mg',
    badge: 'MG-06',
    title: '双暗黑科技平板人脸网格 & 台历',
    timestamp: '01:50 – 01:58',
    description: '双铝壳平板显示 3D 人脸关键点线框与扫描线 + 底部「12月 模型混战？」桌面日历。',
    durationInFrames: 120,
    component: MG06DualTabletTechHUD,
    defaultProps: mg06DefaultProps,
  },
  {
    id: 'blender-all',
    compBaseId: 'Blender3DShowcase',
    category: '3d',
    badge: '3D ALL',
    title: 'Blender 4.2 真实渲染全 4 场连播',
    timestamp: '4 × 3 秒双版',
    description: '全部 4 个 Blender EEVEE Next 真实渲染镜头，独立针对 9:16 竖屏与 16:9 横屏分别运镜构图。',
    durationInFrames: 360,
    component: Blender3DShowcase,
    defaultProps: blenderShowcaseDefaultProps,
  },
  ...BLENDER_SCENES.map((s, idx) => ({
    id: `blender-${idx}`,
    compBaseId: 'Blender3DShowcase',
    category: '3d' as const,
    badge: s.id,
    title: s.title,
    timestamp: s.timestamp,
    description: s.tech,
    durationInFrames: 90,
    component: Blender3DShowcase,
    defaultProps: {
      selectedSceneIndex: idx,
      showHudOverlay: false,
      hudAccent: '#B8E858',
      showSafeZone: false,
    },
  })),
];

const FIELD_LABELS: Record<string, string> = {
  title: '片头主标题',
  tagline: '片头副标语',
  accentLime: '荧光绿强调色',
  accentColor: '主题蓝色',
  accentBlue: '高亮选框蓝',
  accentCyan: '科技扫描青',
  hudAccent: 'HUD 角标色',
  include3D: '混剪包含 Blender 3D',
  showHudOverlay: '显示 3D 资产角标',
  selectedSceneIndex: '场景编号 (-1=全播, 0~3=单场)',
  beforeWord: '替换前英文词',
  afterWord: '替换后中文词',
  prefixLabel: '上方前缀胶囊',
  recBadge: '左上录制标签',
  fpsBadge: '右上规格字样',
  rollTitle: '监视器卷号标题',
  promptTag: '提示词标签',
  promptText: '提示词打字内容',
  ref1: '参考图 1',
  ref2: '参考图 2',
  ref3: '参考图 3',
  ref4: '参考图 4',
  tierBadge: '清晰度大标',
  planName: '版本名称',
  unitPriceLabel: '单价标签',
  totalSeconds: '统计秒数',
  pricePerSec: '每秒单价 (元)',
  footnote: '底部备注',
  boardTitle: '情绪板大标题',
  leftModel: '左侧对比项',
  leftTag: '左侧标签',
  rightModel: '右侧对比项',
  rightTag: '右侧标签',
  stickyNote: '黄色便利贴',
  lensCaption: '底部镜头说明',
  headerBrand: '画册报头',
  issueTag: '期数标签',
  highlightHeadline: '蓝框高亮大字',
  subHeadline: '副标题成绩',
  row1Name: '榜首名称',
  row1Score: '榜首分数',
  row2Name: '第二名名称',
  row2Score: '第二名分数',
  row3Name: '第三名名称',
  row3Score: '第三名分数',
  myTakeLabel: '批注标签',
  tablet1Code: '平板 1 编号',
  tablet1Title: '平板 1 标题',
  tablet1Metric: '平板 1 指标',
  tablet2Code: '平板 2 编号',
  tablet2Title: '平板 2 标题',
  tablet2Metric: '平板 2 指标',
  calendarMonth: '日历月份',
  calendarTape: '日历胶带字',
};

export const PreviewApp: React.FC = () => {
  const [category, setCategory] = useState<Category>('all');
  const [selectedId, setSelectedId] = useState<string>('master');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [showSafeZoneGuide, setShowSafeZoneGuide] = useState<boolean>(true);
  const [propsMap, setPropsMap] = useState<Record<string, Record<string, any>>>(() => {
    const init: Record<string, Record<string, any>> = {};
    for (const t of TEMPLATES) {
      init[t.id] = { ...t.defaultProps };
    }
    return init;
  });
  const [copiedMode, setCopiedMode] = useState<'none' | '9x16' | '16x9'>('none');

  const activeTemplate = useMemo(
    () => TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0],
    [selectedId]
  );

  const activeProps = propsMap[activeTemplate.id] ?? activeTemplate.defaultProps;

  const filteredTemplates = useMemo(
    () => (category === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.category === category)),
    [category]
  );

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

  const makeCleanProps = (aspect: AspectMode) => {
    const clean: Record<string, any> = { ...activeProps, aspect };
    delete clean.showSafeZone;
    return clean;
  };

  const handleCopyCmd = async (aspect: AspectMode) => {
    const tag = aspect === '9:16' ? '9x16' : '16x9';
    const compId = `${activeTemplate.compBaseId}-${tag}`;
    const clean = makeCleanProps(aspect);
    const cmd = `[IO.File]::WriteAllText("out/props_${tag}.json", '${JSON.stringify(clean).replace(/'/g, "''")}'); npx remotion render src/index.ts ${compId} out/${activeTemplate.id}_${tag}.mp4 --props=out/props_${tag}.json`;
    await navigator.clipboard.writeText(cmd);
    setCopiedMode(tag);
    setTimeout(() => setCopiedMode('none'), 1800);
  };

  const renderPlayerCard = (aspect: AspectMode, isSplit: boolean) => {
    const cfg = ASPECT_CONFIG[aspect];
    const inputProps = { ...activeProps, aspect, showSafeZone: showSafeZoneGuide };
    const isV = aspect === '9:16';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          flex: isSplit ? (isV ? '0 0 auto' : '1 1 0') : '1 1 0',
          minWidth: 0,
          maxHeight: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12.5,
            fontWeight: 800,
            color: isV ? '#00F0FF' : '#B8E858',
            fontFamily: 'Consolas, monospace',
          }}
        >
          {isV ? <Smartphone size={14} /> : <Monitor size={14} />}
          <span>{isV ? '9:16 竖屏版 (1080×1920)' : '16:9 横屏版 (1920×1080)'}</span>
        </div>

        <div
          style={{
            height: isV ? (isSplit ? 'calc(100vh - 180px)' : 'calc(100vh - 155px)') : undefined,
            width: isV ? undefined : '100%',
            maxWidth: isV ? undefined : isSplit ? 760 : 1020,
            maxHeight: isV ? 740 : 'calc(100vh - 190px)',
            aspectRatio: isV ? '9 / 16' : '16 / 9',
            borderRadius: isV ? 22 : 16,
            overflow: 'hidden',
            boxShadow: '0 24px 68px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.16)',
            background: '#000',
          }}
        >
          <Player
            key={`${activeTemplate.id}-${aspect}`}
            component={activeTemplate.component}
            inputProps={inputProps}
            durationInFrames={activeTemplate.durationInFrames}
            compositionWidth={cfg.canvasW}
            compositionHeight={cfg.canvasH}
            fps={FPS}
            controls
            loop
            autoPlay
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr 315px', height: '100vh', overflow: 'hidden', background: '#0A0B0F', color: '#FFF', fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif' }}>
      {/* LEFT SIDEBAR: TEMPLATE CATALOG */}
      <aside style={{ borderRight: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', background: '#11131A', overflow: 'hidden' }}>
        <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #B8E858, #00F0FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B0D14' }}>
              <Sparkles size={18} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800 }}>被Ai“真实了！”复刻台</div>
              <div style={{ fontSize: 11, color: '#8C92A4', marginTop: 2 }}>9:16 竖屏 + 16:9 横屏双版预览</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5, marginTop: 12 }}>
            {[
              { id: 'all', label: '全部' },
              { id: 'showreel', label: '样片' },
              { id: 'mg', label: 'MG(6)' },
              { id: '3d', label: '3D(4)' },
            ].map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCategory(tab.id as Category)}
                  style={{
                    border: active ? '1px solid #B8E858' : '1px solid rgba(255,255,255,0.1)',
                    background: active ? 'rgba(184,232,88,0.16)' : 'rgba(255,255,255,0.03)',
                    color: active ? '#B8E858' : '#A9B0C3',
                    borderRadius: 7,
                    padding: '5px 4px',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '10px 10px 20px', display: 'flex', flexDirection: 'column', gap: 7 }}>
          {filteredTemplates.map((item) => {
            const isSelected = item.id === activeTemplate.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                style={{
                  textAlign: 'left',
                  padding: '11px 12px',
                  borderRadius: 11,
                  border: isSelected ? '1.5px solid #B8E858' : '1px solid rgba(255,255,255,0.07)',
                  background: isSelected ? 'rgba(184,232,88,0.12)' : 'rgba(255,255,255,0.025)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      padding: '2px 7px',
                      borderRadius: 5,
                      background:
                        item.category === '3d'
                          ? 'rgba(255,155,55,0.2)'
                          : item.category === 'showreel'
                            ? 'rgba(0,240,255,0.18)'
                            : 'rgba(184,232,88,0.2)',
                      color:
                        item.category === '3d'
                          ? '#FFB057'
                          : item.category === 'showreel'
                            ? '#00F0FF'
                            : '#B8E858',
                    }}
                  >
                    {item.badge}
                  </span>
                  <span style={{ fontSize: 10.5, color: '#7D8498', fontFamily: 'Consolas, monospace' }}>
                    {item.timestamp}
                  </span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#F4F5F8' }}>{item.title}</div>
                <div style={{ fontSize: 11, color: '#8F96A9', marginTop: 3, lineHeight: 1.4 }}>
                  {item.description}
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* CENTER STAGE: DUAL-ASPECT PLAYER (SPLIT / 9:16 / 16:9) */}
      <main style={{ display: 'flex', flexDirection: 'column', padding: '14px 20px', background: 'radial-gradient(circle at 50% 30%, #171B26 0%, #090A0F 100%)', overflow: 'hidden' }}>
        {/* Top Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {activeTemplate.category === '3d' ? (
              <Box size={16} color="#FFB057" />
            ) : activeTemplate.category === 'showreel' ? (
              <Film size={16} color="#00F0FF" />
            ) : (
              <Layers size={16} color="#B8E858" />
            )}
            <span style={{ fontSize: 15.5, fontWeight: 800 }}>{activeTemplate.title}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Dual / 9:16 / 16:9 View Switcher */}
            <div style={{ display: 'flex', background: '#141722', padding: 3, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)' }}>
              {[
                { id: 'split', label: '双版同屏', icon: Columns2 },
                { id: '9:16', label: '9:16 竖屏', icon: Smartphone },
                { id: '16:9', label: '16:9 横屏', icon: Monitor },
              ].map((m) => {
                const Icon = m.icon;
                const active = viewMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setViewMode(m.id as ViewMode)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '6px 11px',
                      borderRadius: 7,
                      border: 'none',
                      background: active ? '#B8E858' : 'transparent',
                      color: active ? '#0D1016' : '#A9B0C3',
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Icon size={13} />
                    {m.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowSafeZoneGuide((v) => !v)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 11px',
                borderRadius: 9,
                border: showSafeZoneGuide ? '1.5px solid #00F0FF' : '1px solid rgba(255,255,255,0.15)',
                background: showSafeZoneGuide ? 'rgba(0,240,255,0.14)' : 'rgba(255,255,255,0.05)',
                color: showSafeZoneGuide ? '#00F0FF' : '#B4BBD0',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Frame size={14} />
              安全区：{showSafeZoneGuide ? '开' : '关'}
            </button>
          </div>
        </div>

        {/* Video Preview Viewport */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            minHeight: 0,
            overflow: 'hidden',
          }}
        >
          {(viewMode === 'split' || viewMode === '9:16') && renderPlayerCard('9:16', viewMode === 'split')}
          {(viewMode === 'split' || viewMode === '16:9') && renderPlayerCard('16:9', viewMode === 'split')}
        </div>
      </main>

      {/* RIGHT SIDEBAR: LIVE PROPS EDITOR */}
      <aside style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', background: '#11131A', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Sliders size={15} color="#B8E858" />
            <span style={{ fontSize: 14, fontWeight: 800 }}>实时参数（双版同步）</span>
          </div>
          <button
            onClick={resetProps}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 11.5,
              color: '#A9B0C3',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 6,
              padding: '4px 8px',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={12} /> 重置
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Object.entries(activeProps)
            .filter(([key]) => key !== 'showSafeZone' && key !== 'aspect')
            .map(([key, val]) => {
              const label = FIELD_LABELS[key] ?? key;
              const isColor = typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val);
              return (
                <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label style={{ fontSize: 11.5, fontWeight: 600, color: '#B8C0D4', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{label}</span>
                    <span style={{ fontFamily: 'Consolas, monospace', fontSize: 10, color: '#6E758A' }}>{key}</span>
                  </label>
                  {typeof val === 'boolean' ? (
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12.5 }}>
                      <input type="checkbox" checked={val} onChange={(e) => updateProp(key, e.target.checked)} style={{ width: 16, height: 16, accentColor: '#B8E858' }} />
                      {val ? '已开启' : '已关闭'}
                    </label>
                  ) : typeof val === 'number' ? (
                    <input
                      type="number"
                      step="any"
                      value={val}
                      onChange={(e) => updateProp(key, Number(e.target.value))}
                      style={{ background: '#191C26', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 7, padding: '7px 9px', color: '#FFF', fontSize: 12.5, fontFamily: 'Consolas, monospace' }}
                    />
                  ) : isColor ? (
                    <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
                      <input type="color" value={val} onChange={(e) => updateProp(key, e.target.value)} style={{ width: 38, height: 32, border: 'none', background: 'transparent', cursor: 'pointer' }} />
                      <input type="text" value={val} onChange={(e) => updateProp(key, e.target.value)} style={{ flex: 1, background: '#191C26', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 7, padding: '6px 9px', color: '#FFF', fontSize: 12.5, fontFamily: 'Consolas, monospace' }} />
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={String(val)}
                      onChange={(e) => updateProp(key, e.target.value)}
                      style={{ background: '#191C26', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 7, padding: '7px 9px', color: '#FFF', fontSize: 12.5 }}
                    />
                  )}
                </div>
              );
            })}
        </div>

        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 7 }}>
          <button
            onClick={() => handleCopyCmd('9:16')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '9px 10px',
              borderRadius: 8,
              border: 'none',
              background: 'linear-gradient(90deg, #00D2FF, #3A7AFE)',
              color: '#09101A',
              fontSize: 12,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {copiedMode === '9x16' ? <Check size={14} /> : <Terminal size={14} />}
            {copiedMode === '9x16' ? '已复制 9:16 竖屏渲染命令！' : '复制 9:16 竖屏一键渲染命令'}
          </button>

          <button
            onClick={() => handleCopyCmd('16:9')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '9px 10px',
              borderRadius: 8,
              border: '1px solid rgba(184,232,88,0.45)',
              background: 'rgba(184,232,88,0.14)',
              color: '#B8E858',
              fontSize: 12,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {copiedMode === '16x9' ? <Check size={14} /> : <Copy size={14} />}
            {copiedMode === '16x9' ? '已复制 16:9 横屏渲染命令！' : '复制 16:9 横屏一键渲染命令'}
          </button>
        </div>
      </aside>
    </div>
  );
};
