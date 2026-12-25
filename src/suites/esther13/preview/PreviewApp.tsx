import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import {
  Check,
  ExternalLink,
  Film,
  Frame,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
  Volume2,
} from 'lucide-react';
import {
  EST01BRollTitle,
  EST02SpeechBubble,
  EST03VoguePortraitMask,
  EST04Domino3D,
  EST05P09TornPaper,
  EST06CardDeck,
  EST07Vibe02Folder,
  EST08Vibe01Notebook,
  EST10ExecutiveRibbon,
  EST11PolkaPrismStack,
  EST12P02TealGoldQuote,
  EST13Lanyard3D04,
  EST_FPS,
  EST_H,
  EST_W,
} from '../Esther13Templates';

type Category = 'all' | 'mask' | 'mg' | 'editorial' | '3d';

interface ItemSpec {
  id: string;
  compId: string;
  category: Exclude<Category, 'all'>;
  badge: string;
  title: string;
  timeRange: string;
  foley: string;
  description: string;
  clipFile: string;
  durationInFrames: number;
  component: React.FC<any>;
  defaultProps: Record<string, any>;
}

const ITEMS: ItemSpec[] = [
  {
    id: 'est01',
    compId: 'EST01-BRollTitle',
    category: 'mg',
    badge: 'EST-01',
    title: 'B-Roll 安全区上置大标题',
    timeRange: '00:01.2 – 00:04.3',
    foley: '丝绸轻拂风声',
    description: '上移右对齐单行衬线大标题 + 孔雀蓝徽标 + 香槟金下划线动态绘制，1.0× 零缩放衔接。',
    clipFile: 'esther-previews/est01_broll_title.mp4',
    durationInFrames: 90,
    component: EST01BRollTitle,
    defaultProps: { badge: '年末送礼', headline: '客户推辞礼物怎么办？', accentTeal: '#367588', accentGold: '#D3B464' },
  },
  {
    id: 'est02',
    compId: 'EST02-SpeechBubble',
    category: 'mg',
    badge: 'EST-02',
    title: 'Q 弹律动对白气泡',
    timeRange: '00:04.3 – 00:06.7',
    foley: '有机水滴冒泡音',
    description: '放大高对比白底金边蓝杠对白气泡，搭配弹簧过冲入场与自然律动摇摆。',
    clipFile: 'esther-previews/est02_speech_bubble.mp4',
    durationInFrames: 90,
    component: EST02SpeechBubble,
    defaultProps: { quoteText: '“太客气了，不用了”', accentTeal: '#367588', accentGold: '#D3B464' },
  },
  {
    id: 'est03',
    compId: 'EST03-VoguePortraitMaskEN',
    category: 'mask',
    badge: 'EST-03',
    title: 'Vogue 香槟柔光人物探头蒙版（英文）',
    timeRange: '00:06.7 – 00:11.8',
    foley: '徕卡机械快门 + 重磅相纸落桌',
    description: '明亮暖香槟珠光虚化背景 + SVG 条纹渐变实心巨字 ESTHER + GPU 抠像头顶探出 + 双杂志静物摄影卡。',
    clipFile: 'esther-previews/est03_vogue_en_mask.mp4',
    durationInFrames: 120,
    component: EST03VoguePortraitMask,
    defaultProps: { bigWord: 'ESTHER', isChinese: false, bottomWatermark: 'ETIQUETTE', cardLeftImage: 'card_push_gift.jpg', cardLeftLabel: '忌 · 硬塞', cardRightImage: 'card_pull_back.jpg', cardRightLabel: '忌 · 秒收' },
  },
  {
    id: 'est04',
    compId: 'EST04-Domino3D',
    category: '3d',
    badge: 'EST-04',
    title: 'Blender 3D 极速骨牌重压（1.65×）',
    timeRange: '00:11.8 – 00:18.1',
    foley: '硬木 6 连骨牌撞击 + 电影低频重击',
    description: '1.65× 提速 3D 多米诺骨牌链式推倒背景 + 放大顶部主标与左下引用标签 + 右下人物方框。',
    clipFile: 'esther-previews/est04_3d_domino.mp4',
    durationInFrames: 150,
    component: EST04Domino3D,
    defaultProps: { stepTag: '01 / 忌', title: '强行硬塞', quote: '“我老板一定要送给你”', badge: '对方压力很大' },
  },
  {
    id: 'est05',
    compId: 'EST05-P09TornPaper',
    category: 'mg',
    badge: 'EST-05',
    title: 'P09 撕纸拼贴快闪 & 人物换位',
    timeRange: '00:18.1 – 00:22.5',
    foley: '牛皮纸撕裂 + 拼贴拍打 + 皮带扣击',
    description: '黑金/孔雀蓝/白锯齿撕纸条依次砸入，人物方框带弧线律动切至左下角平衡构图。',
    clipFile: 'esther-previews/est05_p09_torn_paper.mp4',
    durationInFrames: 120,
    component: EST05P09TornPaper,
    defaultProps: { strip1: '02 / 忌 · 一推就秒收', strip2: '整个场面', strip3: '很尴尬 · 很僵', noteText: '一推就缩回 / 气氛瞬间冻住' },
  },
  {
    id: 'est06',
    compId: 'EST06-SilkyCardDeck',
    category: 'mg',
    badge: 'EST-06',
    title: '丝滑连续弹簧 3D 弧线切牌',
    timeRange: '00:23.5 – 00:28.3',
    foley: '真实荷官纸牌滑推 + 木质拨弦',
    description: '连续阻尼弹簧驱动的 3D 弧线飞出与后排补位 + 84 BPM 律动摇摆 + 左侧放大三步高亮清单。',
    clipFile: 'esther-previews/est06_3d_card_deck.mp4',
    durationInFrames: 140,
    component: EST06CardDeck,
    defaultProps: { heading: '轻盈降压', card1: '小小心意', card2: '谢谢照顾', card3: '并非贵重' },
  },
  {
    id: 'est07',
    compId: 'EST07-Vibe02FolderPortrait',
    category: 'editorial',
    badge: 'EST-07',
    title: 'vibe02 毛玻璃文件夹 + 13 卡扇形（含人物）',
    timeRange: '00:28.3 – 00:35.4',
    foley: '磨砂玻璃轻叩 + 13 张快速搓扇展开',
    description: '毛玻璃文件夹收纳三张行业卡片后展开 13 张扇形画廊，右下角无缝衔接 Esther 方形人物蒙版。',
    clipFile: 'esther-previews/est07_vibe02_folder.mp4',
    durationInFrames: 150,
    component: EST07Vibe02Folder,
    defaultProps: { folderTitle: '香港行业规限', centerRule: '不可收高价礼物', summaryText: '公营机构 · 酒店 · 传媒均有明文规限' },
  },
  {
    id: 'est08',
    compId: 'EST08-Vibe01Notebook',
    category: 'editorial',
    badge: 'EST-08',
    title: 'vibe01 3D 螺旋线圈笔记本翻页',
    timeRange: '00:35.4 – 00:38.6',
    foley: '厚纸翻页 + 真实钢笔勾选摩擦声',
    description: '3D 透视金属螺旋线圈本掀开封面，呈现核心洞察、动态声波条与香槟金勾选清单。',
    clipFile: 'esther-previews/est08_vibe01_notebook.mp4',
    durationInFrames: 120,
    component: EST08Vibe01Notebook,
    defaultProps: { line1: '他不收礼物', line2: '≠ 不领你的情', check1: '理解对方公司规限', check2: '心意其实已经收到' },
  },
  {
    id: 'est09',
    compId: 'EST09-VoguePortraitMaskCN',
    category: 'mask',
    badge: 'EST-09',
    title: 'Vogue 香槟柔光人物探头蒙版（中文）',
    timeRange: '00:38.6 – 00:41.5',
    foley: '单反机械快门 + 相纸落桌',
    description: '中文条纹渐变巨字「仍坚持拒收」+ 优雅退场底纹水印 + 大方收回 / 温暖补句双静物摄影卡。',
    clipFile: 'esther-previews/est09_vogue_cn_mask.mp4',
    durationInFrames: 120,
    component: EST03VoguePortraitMask,
    defaultProps: { bigWord: '仍坚持拒收', isChinese: true, bottomWatermark: '优雅退场', cardLeftImage: 'card_graceful_take.jpg', cardLeftLabel: '大方收回', cardRightImage: 'card_warm_words.jpg', cardRightLabel: '温暖补句' },
  },
  {
    id: 'est10',
    compId: 'EST10-ExecutiveRibbon',
    category: 'mg',
    badge: 'EST-10',
    title: '商务双节点金线流程条',
    timeRange: '00:41.5 – 00:45.0',
    foley: '瑞士腕表表冠棘轮 + 开关锁止',
    description: '黑金节点 01 → SVG 香槟金箭头动态绘制 → 孔雀蓝节点 02，干练优雅不挡人物。',
    clipFile: 'esther-previews/est10_exec_twostep.mp4',
    durationInFrames: 105,
    component: EST10ExecutiveRibbon,
    defaultProps: { step1: '大方先收回', step2: '补上一句' },
  },
  {
    id: 'est11',
    compId: 'EST11-PolkaPrismStack',
    category: 'mg',
    badge: 'EST-11',
    title: '白底小波点 3D 翻转三棱柱',
    timeRange: '00:45.0 – 00:50.2',
    foley: '奢牌机场机械翻页牌三声脆响',
    description: '纯白细腻蓝金小波点缓动背景 + 零抖动零眩光丝滑三棱柱 90° 翻转 + 左侧放大收尾文案。',
    clipFile: 'esther-previews/est11_polka_prism.mp4',
    durationInFrames: 135,
    component: EST11PolkaPrismStack,
    defaultProps: { title: '记住补上一句', bar1: '“我也明白的”', bar2: '“给你交份心意”', bar3: '“感谢今年的支持”', sideNote: '礼物收回 · 体面留给彼此' },
  },
  {
    id: 'est12',
    compId: 'EST12-P02TealGoldQuote',
    category: 'editorial',
    badge: 'EST-12',
    title: '孔雀蓝金 P02 屏摄鱼眼金句聚焦',
    timeRange: '00:55.4 – 00:59.2',
    foley: '光学镜头推近 + 绒面荧光笔和声高潮',
    description: '暖孔雀蓝 × 香槟金点阵影棚背景 + 鱼眼前摇推进 + 单行金色荧光笔高光横扫核心金句。',
    clipFile: 'esther-previews/est12_p02_fisheye.mp4',
    durationInFrames: 114,
    component: EST12P02TealGoldQuote,
    defaultProps: { line1: '记住了，礼仪不是让人拘束的', highlightLine: '是应该让大家都感觉到舒服。', footerText: '真正的高情商商务礼仪 · 彼此从容体面' },
  },
  {
    id: 'est13',
    compId: 'EST13-Lanyard3D04',
    category: '3d',
    badge: 'EST-13',
    title: 'Blender 3D04 原色金属悬挂工牌',
    timeRange: '00:59.2 – 01:01.9',
    foley: '黄铜扣环清脆碰撞 + 沙龙铃韵收尾',
    description: 'Blender Standard 原色人物写真嵌入拉丝金属工牌，搭配香槟金圆扣 E. 与物理摆动双吊牌。',
    clipFile: 'esther-previews/est13_3d04_lanyard.mp4',
    durationInFrames: 90,
    component: EST13Lanyard3D04,
    defaultProps: {},
  },
];

export const PreviewApp: React.FC = () => {
  const [cat, setCat] = useState<Category>('all');
  const [selectedId, setSelectedId] = useState<string>('est03');
  const [stageMode, setStageMode] = useState<'dual' | 'template' | 'clip'>('dual');
  const [showSafeZone, setShowSafeZone] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);
  const [propsMap, setPropsMap] = useState<Record<string, Record<string, any>>>(() => {
    const m: Record<string, Record<string, any>> = {};
    for (const it of ITEMS) m[it.id] = { ...it.defaultProps };
    return m;
  });

  const active = useMemo(() => ITEMS.find((x) => x.id === selectedId) ?? ITEMS[0], [selectedId]);
  const activeProps = propsMap[active.id] ?? active.defaultProps;
  const list = useMemo(() => (cat === 'all' ? ITEMS : ITEMS.filter((x) => x.category === cat)), [cat]);

  const updateProp = (k: string, v: any) =>
    setPropsMap((prev) => ({ ...prev, [active.id]: { ...prev[active.id], [k]: v } }));

  const copyCmd = async () => {
    const clean = { ...activeProps, showSafeZone: false };
    const cmd = `[IO.File]::WriteAllText("out/props_${active.id}.json", '${JSON.stringify(clean).replace(/'/g, "''")}'); npx remotion render src/index.ts ${active.compId} out/${active.id}.mp4 --props=out/props_${active.id}.json`;
    await navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '310px 1fr 305px', height: '100%', overflow: 'hidden', background: '#090B10', color: '#F8FAFC', fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif' }}>
      {/* LEFT CATALOG */}
      <aside style={{ borderRight: '1px solid rgba(211,180,100,0.18)', background: '#10131A', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 14px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #D3B464, #367588)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#141618' }}>
              <Sparkles size={17} />
            </div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 800 }}>港风礼仪口播高定库 (13)</div>
              <div style={{ fontSize: 11, color: '#94A3B8' }}>#D3B464 香槟金 × #367588 孔雀蓝</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginTop: 12 }}>
            {[
              { id: 'all', label: '全部' },
              { id: 'mask', label: '蒙版' },
              { id: 'mg', label: 'MG' },
              { id: 'editorial', label: '手账' },
              { id: '3d', label: '3D' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setCat(t.id as Category)}
                style={{
                  border: cat === t.id ? '1px solid #D3B464' : '1px solid rgba(255,255,255,0.1)',
                  background: cat === t.id ? 'rgba(211,180,100,0.18)' : 'rgba(255,255,255,0.03)',
                  color: cat === t.id ? '#D3B464' : '#94A3B8',
                  borderRadius: 7,
                  padding: '5px 2px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: 7 }}>
          {list.map((it) => {
            const sel = it.id === active.id;
            return (
              <button
                key={it.id}
                onClick={() => setSelectedId(it.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 11px',
                  borderRadius: 10,
                  border: sel ? '1.5px solid #D3B464' : '1px solid rgba(255,255,255,0.07)',
                  background: sel ? 'rgba(211,180,100,0.12)' : 'rgba(255,255,255,0.025)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 5, background: it.category === '3d' ? 'rgba(211,180,100,0.22)' : 'rgba(54,117,136,0.28)', color: it.category === '3d' ? '#E8CA7A' : '#7DD3FC' }}>
                    {it.badge}
                  </span>
                  <span style={{ fontSize: 10.5, color: '#8C95A8', fontFamily: 'Consolas, monospace' }}>{it.timeRange}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>{it.title}</div>
                <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 3, lineHeight: 1.4 }}>{it.description}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* CENTER STAGE */}
      <main style={{ display: 'flex', flexDirection: 'column', padding: '14px 18px', background: 'radial-gradient(circle at 50% 25%, #161C24 0%, #090B10 100%)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 15.5, fontWeight: 800 }}>{active.badge} · {active.title}</div>
            <div style={{ fontSize: 11.5, color: '#D3B464', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Volume2 size={13} /> 真实拟音配置：{active.foley}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', background: '#141822', padding: 3, borderRadius: 9, border: '1px solid rgba(255,255,255,0.1)' }}>
              {[
                { id: 'dual', label: '实片+模板双看' },
                { id: 'clip', label: 'V10 成片实效' },
                { id: 'template', label: '可调参数模板' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setStageMode(m.id as any)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: 6,
                    border: 'none',
                    background: stageMode === m.id ? '#D3B464' : 'transparent',
                    color: stageMode === m.id ? '#141618' : '#94A3B8',
                    fontSize: 11.5,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowSafeZone((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 10px',
                borderRadius: 8,
                border: showSafeZone ? '1px solid #38BDF8' : '1px solid rgba(255,255,255,0.14)',
                background: showSafeZone ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.04)',
                color: showSafeZone ? '#38BDF8' : '#CBD5E1',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Frame size={13} /> 安全区
            </button>

            <a
              href="./all_mg_templates_hub.html"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 10px',
                borderRadius: 8,
                border: '1px solid rgba(211,180,100,0.45)',
                background: 'rgba(211,180,100,0.12)',
                color: '#E8CA7A',
                fontSize: 11.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={13} /> 动效总览页
            </a>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, minHeight: 0 }}>
          {(stageMode === 'dual' || stageMode === 'clip') && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#D3B464', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Film size={13} /> V10 成片实效（含真实拟音，可开声）
              </div>
              <div style={{ height: 'calc(100vh - 185px)', maxHeight: 700, aspectRatio: '9 / 16', borderRadius: 20, overflow: 'hidden', boxShadow: '0 22px 60px rgba(0,0,0,0.6)', border: '1px solid rgba(211,180,100,0.35)', background: '#000' }}>
                <video
                  key={active.clipFile}
                  src={`./${active.clipFile}`}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          )}

          {(stageMode === 'dual' || stageMode === 'template') && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#38BDF8' }}>
                可复用 Remotion 模板（右侧实时改文案/配色）
              </div>
              <div style={{ height: 'calc(100vh - 185px)', maxHeight: 700, aspectRatio: '9 / 16', borderRadius: 20, overflow: 'hidden', boxShadow: '0 22px 60px rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.16)', background: '#000' }}>
                <Player
                  key={active.id}
                  component={active.component}
                  inputProps={{ ...activeProps, showSafeZone }}
                  durationInFrames={active.durationInFrames}
                  compositionWidth={EST_W}
                  compositionHeight={EST_H}
                  fps={EST_FPS}
                  controls
                  loop
                  autoPlay
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* RIGHT PROPS PANEL */}
      <aside style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', background: '#10131A', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '14px 14px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 800 }}>
            <Sliders size={14} color="#D3B464" /> 实时改字 / 配色
          </div>
          <button
            onClick={() => setPropsMap((p) => ({ ...p, [active.id]: { ...active.defaultProps } }))}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#CBD5E1', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }}
          >
            <RotateCcw size={11} /> 重置
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Object.entries(activeProps).length === 0 ? (
            <div style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.6 }}>
              此项为 Blender 4.2 实景渲染 3D 资产（Standard 原色管线）。可通过 `scripts/build_lanyard_v8_tex.py` 替换任意人物照片与吊牌文案后重渲。
            </div>
          ) : (
            Object.entries(activeProps).map(([k, val]) => {
              const isColor = typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val);
              return (
                <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label style={{ fontSize: 11.5, color: '#CBD5E1', fontFamily: 'Consolas, monospace' }}>{k}</label>
                  {typeof val === 'boolean' ? (
                    <input type="checkbox" checked={val} onChange={(e) => updateProp(k, e.target.checked)} style={{ width: 16, height: 16, accentColor: '#D3B464' }} />
                  ) : isColor ? (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input type="color" value={val} onChange={(e) => updateProp(k, e.target.value)} style={{ width: 36, height: 30, border: 'none', background: 'transparent' }} />
                      <input type="text" value={val} onChange={(e) => updateProp(k, e.target.value)} style={{ flex: 1, background: '#171B24', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 7, padding: '6px 8px', color: '#FFF', fontSize: 12 }} />
                    </div>
                  ) : (
                    <input type="text" value={String(val)} onChange={(e) => updateProp(k, e.target.value)} style={{ background: '#171B24', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 7, padding: '7px 9px', color: '#FFF', fontSize: 12.5 }} />
                  )}
                </div>
              );
            })
          )}
        </div>

        <div style={{ padding: 14, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            onClick={copyCmd}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '10px',
              borderRadius: 9,
              border: 'none',
              background: 'linear-gradient(90deg, #D3B464, #367588)',
              color: '#0D1016',
              fontSize: 12.5,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {copied ? <Check size={14} /> : <Terminal size={14} />}
            {copied ? '已复制一键渲染命令！' : '复制 9:16 竖屏渲染命令'}
          </button>
        </div>
      </aside>
    </div>
  );
};
