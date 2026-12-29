import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import { Check, Flame, Frame, RotateCcw, Sliders, Terminal, Volume2 } from 'lucide-react';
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
} from '../Kae14Templates';

type Category = 'all' | 'hook' | '3d' | 'ui' | 'mg';

interface KaeSpec {
  id: string;
  compId: string;
  category: Exclude<Category, 'all'>;
  badge: string;
  title: string;
  foley: string;
  description: string;
  durationInFrames: number;
  component: React.FC<any>;
  defaultProps: Record<string, any>;
}

const ITEMS: KaeSpec[] = [
  {
    id: 'kae01',
    compId: 'KAE01-ViewportDeconstruct',
    category: 'hook',
    badge: 'KAE-01',
    title: '电影级 3D 渲染视口解构（白模/线框/Z分层）',
    foley: '光学扫光微鸣 + 双机械通道切换 + 气动吸合',
    description: '暖金扫光自下而上掠过画面，切入 3D 建筑网格视口、白模雕塑、拓扑线框与 Z 轴三层玻璃卡片空间分层。',
    durationInFrames: 120,
    component: KAE01ViewportDeconstruct,
    defaultProps: { modeLabel: 'VIEWPORT · MULTI-LAYER', metricRight: 'LIP-SYNC: 99.8%', accentColor: '#8B1E28' },
  },
  {
    id: 'kae02',
    compId: 'KAE02-TackySlash',
    category: 'hook',
    badge: 'KAE-02',
    title: '土味模板字幕红杠划掉 + 律动警示',
    foley: '重磅卡纸落桌 + 粗马克笔划除声',
    description: '胸口安全区弹出传统双行土味字幕，随即酒红粗斜杠一笔划除并置灰，引出高定包装反差。',
    durationInFrames: 90,
    component: KAE02TackySlash,
    defaultProps: { tackyLine1: '干货满满！赶紧点赞收藏！', tackyLine2: '（传统双行模板字幕）', rejectBadge: '✕ NOT THIS · 告别土味模板' },
  },
  {
    id: 'kae03',
    compId: 'KAE03-FistDomino3D',
    category: '3d',
    badge: 'KAE-03',
    title: 'Blender 3D 重拳砸倒骨牌 + 4层扩散冲击波',
    foley: '皮革重拳击打 + 低频冲击 + 多米诺连响',
    description: '全新 Blender 4.2 刚体渲染：酒红/黄铜机械拳头一拳砸倒加高多米诺骨牌，附带 4 层自然渐变扩散波纹。',
    durationInFrames: 90,
    component: KAE03FistDomino3D,
    defaultProps: { stepLabel: 'DEMO 04 · BLENDER 4.2 LTS', headline: '第一块骨牌倒了' },
  },
  {
    id: 'kae04',
    compId: 'KAE04-BehindSpeakerSync',
    category: 'mg',
    badge: 'KAE-04',
    title: '人后 3D 透视音轨排轨宇宙',
    foley: '多音色木质/玻璃节点轻叩 + 磁吸收束',
    description: '3D 倾角透视时间轴 + 游标扫光 + 剪刀入点锚标 + 6 块跳动迷你骨牌落波形峰 + 磁吸收敛 AI 徽章。',
    durationInFrames: 120,
    component: KAE04BehindSpeakerSync,
    defaultProps: { sealTitle: 'AI 听声自动排轨', leftPin: 'f0478', rightPin: 'f0506' },
  },
  {
    id: 'kae05',
    compId: 'KAE05-OrbitQuestionCards',
    category: 'hook',
    badge: 'KAE-05',
    title: '背后巨型问号 + 360° 环绕选卡锁定',
    foley: '闷音拨弦 + 扇形搓牌 + 金色锁定轻响',
    description: '人后探出律动巨型问号，随后 8 张工作流卡片 360° 环绕旋转，最终高光定格核心主卡。',
    durationInFrames: 120,
    component: KAE05OrbitQuestionCards,
    defaultProps: { heroCardTitle: '生成这个我', heroStepTag: 'STEP 01 · 选中' },
  },
  {
    id: 'kae06',
    compId: 'KAE06-WorkflowCursorDemo',
    category: 'ui',
    badge: 'KAE-06',
    title: '拟真鼠标拖拽工作流交互演示',
    foley: '玻璃拖拽轻叩 + 翻页 + 锁扣确认 + 金光微鸣',
    description: '丝滑模拟鼠标将参考图拖入工作流节点、跟随镜头推拉缩放，并点击切换 9:16 竖屏比例。',
    durationInFrames: 110,
    component: KAE06WorkflowCursorDemo,
    defaultProps: { workflowName: 'ComfyUI · H3 WORKFLOW', ratioChoice: '9:16 (Portrait)' },
  },
  {
    id: 'kae07',
    compId: 'KAE07-CubeSlam3D',
    category: '3d',
    badge: 'KAE-07',
    title: 'Blender 3D 立方体高空砸落裂地 + 碎石四散',
    foley: '重型电影低频砸地 + 16 颗碎石弹跳散落',
    description: '全新 Blender 4.2 物理场景：Antigravity 主题立方体垂直重砸暖色台面、地面龟裂、26 块几何碎石四散飞溅。',
    durationInFrames: 72,
    component: KAE07CubeSlam3D,
    defaultProps: { badgeText: '一起交给 AI 自动接管' },
  },
  {
    id: 'kae08',
    compId: 'KAE08-ProNLE12Tracks',
    category: 'ui',
    badge: 'KAE-08',
    title: '12 轨专业剪辑台自动铺轨 + 圆形口播蒙版',
    foley: '精密表冠棘轮 + 多轨铺轨连击 + 撕纸破页',
    description: '12 条专业非线性剪辑轨道瀑布式自动铺满，右下角嵌入暖金描边圆形口播画中画，支持手撕片段转场。',
    durationInFrames: 115,
    component: KAE08ProNLE12Tracks,
    defaultProps: { headerText: 'AUTO-EDIT ENGINE · 12 ACTIVE TRACKS' },
  },
  {
    id: 'kae09',
    compId: 'KAE09-CinemaStage3D',
    category: '3d',
    badge: 'KAE-09',
    title: 'Blender 3D 暖调影棚陀螺仪播放棱柱',
    foley: '交响暖光铺底 + 丝绸掠风',
    description: '暖白大理石影棚实景光线追踪：3 道反向旋转镂空黄铜/酒红陀螺仪环绕立体播放棱柱与悬浮关键帧菱形。',
    durationInFrames: 60,
    component: KAE09CinemaStage3D,
    defaultProps: {},
  },
  {
    id: 'kae10',
    compId: 'KAE10-SkillAccordionAndSilence',
    category: 'mg',
    badge: 'KAE-10',
    title: '0.5s 精准留白冻结条 + 弹性手风琴规则卡',
    foley: '线圈翻页 + 卡纸轻扫 + 0dB 绝对静音',
    description: '顶部 0.5s 声波冻结留白条 + 胸口安全区随口播逐条向下弹性延伸展开的 SKILL.md 规则卡片（绝不挡脸）。',
    durationInFrames: 115,
    component: KAE10SkillAccordionAndSilence,
    defaultProps: { rule1: '讲对比 → 拉分屏对比', rule2: '抛重点 → 给高定动效', rule3: '遇转折 → 主动大留白' },
  },
  {
    id: 'kae11',
    compId: 'KAE11-BoxingFight3D',
    category: '3d',
    badge: 'KAE-11',
    title: 'Blender 3D AI vs 人类剪辑师不间断拳击对决',
    foley: '三连铜钟开场铃 + 扫光风声 + 7 连皮革重拳',
    description: '120 帧不间断双人 3D 拳击对攻擂台（咖黑金拳 AI vs 米白酒红人类剪辑师），配击打高光闪屏。',
    durationInFrames: 120,
    component: KAE11BoxingFight3D,
    defaultProps: { headline: '剪辑师，还有必要存在吗？', leftFighter: '⚡ AI 拳手', rightFighter: '🥊 人类剪辑师' },
  },
  {
    id: 'kae12',
    compId: 'KAE12-RewindClock',
    category: 'mg',
    badge: 'KAE-12',
    title: '极简暖金指针倒流时钟（03:45 → 00:02）',
    foley: '瑞士机械腕表表冠连续倒转',
    description: '去杂乱化高级视觉表达：暖金弧线进度与指针极速倒转，直观呈现 AI 省下熬夜调动画的时间。',
    durationInFrames: 100,
    component: KAE12RewindClock,
    defaultProps: { headline: '省下熬夜调动画的时间', cardText: '把体力活交给 AI' },
  },
  {
    id: 'kae13',
    compId: 'KAE13-AspectMorphCards',
    category: 'mg',
    badge: 'KAE-13',
    title: '16:9 → 9:16 3D 旋转变形 + 三卡动态筛选',
    foley: '折扇滑移 + 实录纸牌滑推 + 玻璃棱镜翻转',
    description: '横屏画幅 360° 旋转变形为竖屏 9:16，随后三张资源卡飞入，自动飞走冗余步骤、放大高亮直达核心步。',
    durationInFrames: 120,
    component: KAE13AspectMorphCards,
    defaultProps: { pack1: '100+ 动效三维库', pack2: '竖屏剪辑 SKILL', pack3: 'H3 本地工作流' },
  },
  {
    id: 'kae14',
    compId: 'KAE14-WarmKeycapsCTA',
    category: '3d',
    badge: 'KAE-14',
    title: '暖调酒红 3D 机械键帽 + 物理按压「竖屏」键',
    foley: '机械轴体双连击 + 重型键帽下沉 + 精品铃韵收尾',
    description: '重配酒红/咖黑/米白/黄铜 Blender 3D 三连键帽，衔接胸口立体按键被光标真实按压下沉与金色光环扩散。',
    durationInFrames: 120,
    component: KAE14WarmKeycapsCTA,
    defaultProps: { ctaPrompt: '评论区回复 · 领取全套竖屏方案', keycapText: '竖屏' },
  },
];

export const PreviewApp: React.FC = () => {
  const [cat, setCat] = useState<Category>('all');
  const [selectedId, setSelectedId] = useState<string>('kae01');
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
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 305px', height: '100%', overflow: 'hidden', background: '#0B0909', color: '#F5EDE2', fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif' }}>
      {/* LEFT CATALOG */}
      <aside style={{ borderRight: '1px solid rgba(200,139,75,0.22)', background: '#14100F', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 14px 12px', borderBottom: '1px solid rgba(245,237,226,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #8B1E28, #E6BD83)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FAF5EE' }}>
              <Flame size={17} />
            </div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 800 }}>KAE AI自动剪辑新库 (14)</div>
              <div style={{ fontSize: 11, color: '#C8A586' }}>9 套新 MG/交互 + 5 套新 Blender 3D</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginTop: 12 }}>
            {[
              { id: 'all', label: '全部' },
              { id: 'hook', label: '钩子' },
              { id: '3d', label: '3D' },
              { id: 'ui', label: '交互' },
              { id: 'mg', label: 'MG' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setCat(t.id as Category)}
                style={{
                  border: cat === t.id ? '1px solid #E6BD83' : '1px solid rgba(255,255,255,0.1)',
                  background: cat === t.id ? 'rgba(139,30,40,0.42)' : 'rgba(255,255,255,0.03)',
                  color: cat === t.id ? '#FAF5EE' : '#A89A90',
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

        <div style={{ flex: 1, overflowY: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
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
                  border: sel ? '1.5px solid #E6BD83' : '1px solid rgba(255,255,255,0.07)',
                  background: sel ? 'rgba(139,30,40,0.28)' : 'rgba(255,255,255,0.025)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 5, background: it.category === '3d' ? 'rgba(200,139,75,0.28)' : 'rgba(139,30,40,0.45)', color: '#E6BD83' }}>
                    {it.badge}
                  </span>
                  <span style={{ fontSize: 10, color: '#A89A90', fontFamily: 'Consolas, monospace' }}>{it.category.toUpperCase()}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#FAF5EE' }}>{it.title}</div>
                <div style={{ fontSize: 11, color: '#B3A499', marginTop: 3, lineHeight: 1.4 }}>{it.description}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* CENTER STAGE */}
      <main style={{ display: 'flex', flexDirection: 'column', padding: '14px 20px', background: 'radial-gradient(circle at 50% 20%, #241917 0%, #0B0909 100%)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 15.5, fontWeight: 800 }}>{active.badge} · {active.title}</div>
            <div style={{ fontSize: 11.5, color: '#E6BD83', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Volume2 size={13} /> 配套高定拟音：{active.foley}
            </div>
          </div>

          <button
            onClick={() => setShowSafeZone((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '6px 11px',
              borderRadius: 8,
              border: showSafeZone ? '1px solid #E6BD83' : '1px solid rgba(255,255,255,0.16)',
              background: showSafeZone ? 'rgba(139,30,40,0.45)' : 'rgba(255,255,255,0.04)',
              color: '#FAF5EE',
              fontSize: 11.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Frame size={13} /> {showSafeZone ? '安全区已开启' : '9:16 安全区'}
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 0 }}>
          <div style={{ height: 'calc(100vh - 160px)', maxHeight: 720, aspectRatio: '9 / 16', borderRadius: 20, overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.65)', border: '1.5px solid rgba(200,139,75,0.45)', background: '#000' }}>
            <Player
              key={active.id}
              component={active.component}
              inputProps={{ ...activeProps, showSafeZone }}
              durationInFrames={active.durationInFrames}
              compositionWidth={KAE_W}
              compositionHeight={KAE_H}
              fps={KAE_FPS}
              controls
              loop
              autoPlay
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
      </main>

      {/* RIGHT PROPS PANEL */}
      <aside style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', background: '#14100F', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '14px 14px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 800 }}>
            <Sliders size={14} color="#E6BD83" /> 实时改字 / 配色
          </div>
          <button
            onClick={() => setPropsMap((p) => ({ ...p, [active.id]: { ...active.defaultProps } }))}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#F5EDE2', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer' }}
          >
            <RotateCcw size={11} /> 重置
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Object.entries(activeProps).length === 0 ? (
            <div style={{ fontSize: 12, color: '#B3A499', lineHeight: 1.6 }}>
              此项为 Blender 4.2 EEVEE Next 实景渲染 3D 资产，源码脚本已同步收录于仓库 `scripts/kae14/` 目录，可自由修改材质与镜头后一键重渲。
            </div>
          ) : (
            Object.entries(activeProps).map(([k, val]) => {
              const isColor = typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val);
              return (
                <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label style={{ fontSize: 11.5, color: '#E6BD83', fontFamily: 'Consolas, monospace' }}>{k}</label>
                  {isColor ? (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input type="color" value={val} onChange={(e) => updateProp(k, e.target.value)} style={{ width: 36, height: 30, border: 'none', background: 'transparent' }} />
                      <input type="text" value={val} onChange={(e) => updateProp(k, e.target.value)} style={{ flex: 1, background: '#1F1816', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 7, padding: '6px 8px', color: '#FFF', fontSize: 12 }} />
                    </div>
                  ) : (
                    <input type="text" value={String(val)} onChange={(e) => updateProp(k, e.target.value)} style={{ background: '#1F1816', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 7, padding: '7px 9px', color: '#FFF', fontSize: 12.5 }} />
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
              padding: 10,
              borderRadius: 9,
              border: 'none',
              background: 'linear-gradient(90deg, #8B1E28, #C88B4B)',
              color: '#FAF5EE',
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
