export type AssetOrigin = '3d-custom' | 'mg-new' | 'hybrid';

export interface ScriptShotMeta {
  id: string;
  compositionId: string;
  shotNumber: string;
  title: string;
  timecode: string;
  startFrame: number;
  durationInFrames: number;
  origin: AssetOrigin;
  originLabel: string;
  assetsUsed: string[];
  scriptText: string;
  directorNote: string;
  sfxCues: string[];
}

export const SCRIPT_SHOTS: ScriptShotMeta[] = [
  {
    id: 'shot01',
    compositionId: 'Shot01-OpeningHook',
    shotNumber: 'SHOT 01',
    title: '悬念开场：全 AI 剪辑 vs 剪辑师',
    timecode: '00:00 – 00:06',
    startFrame: 0,
    durationInFrames: 180,
    origin: '3d-custom',
    originLabel: 'Blender 3D 定制重渲',
    assetsUsed: ['Blender 3D-01 复古CRT(定制)', 'Blender 3D-03 拳击擂台(定制)'],
    scriptText:
      '你现在看到的这条视频，从人像到字幕、动效、音效，全是 AI 自动剪的。自动剪辑都做到这一步了，剪辑师还有必要存在吗？',
    directorNote:
      '前3秒用定制 CRT 电脑+四项要素标签弹入建立“全 AI 自动剪辑”认知，后3秒硬切 3D 拳击擂台「AI 剪辑 vs 剪辑师」制造强冲突钩子。',
    sfxCues: ['00:00 复古开机滴声', '00:01.2 四连清脆 Pop', '00:03.0 拳击铃声 Ding + 重低音 Impact'],
  },
  {
    id: 'shot02',
    compositionId: 'Shot02-KineticRhythm',
    shotNumber: 'SHOT 02',
    title: '留存实演：卡点放大 + 两步拆解',
    timecode: '00:06 – 00:13',
    startFrame: 180,
    durationInFrames: 210,
    origin: 'mg-new',
    originLabel: '新增补充 MG + MG03 融合',
    assetsUsed: ['MG-NEW-01 口播卡点动能演示', 'MG-03 30fps 时间轴标尺基因'],
    scriptText:
      '别急着划走，看我这几句话：字幕跟着节奏走，说到重点自动放大，音效也精准卡点。你以为每次都得写一大堆提示词？其实我就做了两步。',
    directorNote:
      '用“画面即演示”的手法，在安全区中段用时间轴+声波+弹性放大实时演练“重点放大与精准卡点”；随后将杂乱提示词折叠撕裂，极简收敛为「01 / 02」两步卡片。',
    sfxCues: ['00:07.5 划词荧光笔沙沙声', '00:08.8 自动放大 Pop', '00:10.5 折叠 Whoosh + 双击轻响'],
  },
  {
    id: 'shot03',
    compositionId: 'Shot03-LocalH3Workflow',
    shotNumber: 'SHOT 03',
    title: '第一步：本地部署 H3 节点工作流',
    timecode: '00:13 – 00:21',
    startFrame: 390,
    durationInFrames: 240,
    origin: 'mg-new',
    originLabel: '新增补充 MG（节点流 UI）',
    assetsUsed: ['MG-NEW-02 ComfyUI/H3 节点连线工作流', 'MG-05 电光贝塞尔连线基因'],
    scriptText:
      '第一步，用本地部署的 H3 跑出人像。打开工作流，传参考图、填提示词，选好竖屏分辨率，直接生成口播素材。',
    directorNote:
      '采用当下最受欢迎的暗色节点工作流 UI 动效，电光青贝塞尔连线按口播顺序依次点亮「传参考图 → 填提示词 → 9:16 竖屏分辨率 → 口播人像素材输出」。',
    sfxCues: ['00:13.5 电子连线通电声', '00:15.5 机械键盘打字声', '00:19.2 渲染完成提示音'],
  },
  {
    id: 'shot04',
    compositionId: 'Shot04-AntigravityAutoEdit',
    shotNumber: 'SHOT 04',
    title: '第二步：Antigravity + Skill 四轨出片',
    timecode: '00:21 – 00:29',
    startFrame: 630,
    durationInFrames: 240,
    origin: 'hybrid',
    originLabel: 'Blender 3D 定制 + 新增 MG',
    assetsUsed: ['Blender 3D-05 黑金算力魔方(定制)', 'MG-NEW-03 拖拽入库四轨自动合成'],
    scriptText:
      '第二步，把素材和我整理好的“口播动画 Skill”，一起丢给 Antigravity，让它按这套 Skill 做后期。字幕、动效、音效、配乐，全自动出片。',
    directorNote:
      '定制 3D 黑金算力魔方「Antigravity · 口播动画 Skill」重磅砸地碎裂制造视觉高潮，顺势白闪切入拖拽合并动效，瞬间展开字幕/动效/音效/配乐四条全自动轨道。',
    sfxCues: ['00:21.8 金属重物砸地 Sub-Drop', '00:23.8 磁吸融合 Whoosh', '00:25.5 四轨依次展开连击音'],
  },
  {
    id: 'shot05',
    compositionId: 'Shot05-SkillAnatomy',
    shotNumber: 'SHOT 05',
    title: '硬核揭秘：Skill 剪辑标准与一键复用',
    timecode: '00:29 – 00:39',
    startFrame: 870,
    durationInFrames: 300,
    origin: 'hybrid',
    originLabel: 'Blender 3D 复用 + 新增 MG',
    assetsUsed: ['Blender 3D-02 DiT 切片魔方', 'MG-NEW-04 Skill 规则解剖与循环复用'],
    scriptText:
      '关键来了：一句话这么多字，AI 凭什么知道该放大哪个词、在哪儿停顿？不是它瞎猜，是我提前把剪辑标准写进了 Skill 里——转折词怎么控节奏、核心词怎么放大加音效，全定死了。下次换条新口播直接丢进去，根本不用重复教。',
    directorNote:
      '用 3D DiT 切片魔方金色线框精准锁定核心词块破题，切入 SKILL.md 规则标准面板拆解「转折词停顿 0.3s」「核心词放大 1.35×+音效」，结尾展示多条新口播无痛复用。',
    sfxCues: ['00:29.5 悬念脉冲上升 Riser', '00:32.2 规则锁定 Click', '00:36.5 流水线连续叮声'],
  },
  {
    id: 'shot06',
    compositionId: 'Shot06-EditorValue',
    shotNumber: 'SHOT 06',
    title: '价值升华：AI 替手速，替不了审美',
    timecode: '00:39 – 00:47',
    startFrame: 1170,
    durationInFrames: 240,
    origin: 'hybrid',
    originLabel: 'Blender 3D 定制 + MG06 金句',
    assetsUsed: ['Blender 3D-04 金属悬挂工牌(定制)', 'MG-06 杂志金句扫光排版'],
    scriptText:
      '所以剪辑师还有没有必要？你看到的是 AI 在剪，但你刚才被哪句话抓住、在哪一秒停了一下，都是人提前设计好的。AI 替的是手速，替不了节奏感和审美。',
    directorNote:
      '定制 3D 悬挂工牌「剪辑师 · 不可替」配「节奏感 / 审美」双珐琅摇摆铭牌，质感拉满；随后切入深色杂志排版金句扫光，把情绪价值推向顶峰。',
    sfxCues: ['00:39.2 金属链条轻晃清脆声', '00:42.5 低沉电影感转场 Boom', '00:44.8 金句高光扫过 Shimmer'],
  },
  {
    id: 'shot07',
    compositionId: 'Shot07-VerticalCTA',
    shotNumber: 'SHOT 07',
    title: '结尾转化：9:16 稀缺竖屏 Skill 领取',
    timecode: '00:47 – 00:54',
    startFrame: 1410,
    durationInFrames: 210,
    origin: 'mg-new',
    originLabel: '新增补充 MG + MG02 文件夹',
    assetsUsed: ['MG-NEW-05 横版vs竖屏对比卡', 'MG-02 磨砂资料包展开 CTA'],
    scriptText:
      '网上讲横版自动剪辑的多，竖屏口播的很少。这套竖屏 Skill 和工作流我都整理好了，评论区扣个“口播”（或进我粉丝群自取），手上有现成素材的，直接从第二步就能用。',
    directorNote:
      '先以 16:9 横版堆叠退场反衬 9:16 竖屏稀缺亮点，再展开磨砂玻璃资料包展示「H3 工作流 + 口播 Skill」，支持右侧参数面板一键切换两种评论/进群 CTA 文案。',
    sfxCues: ['00:47.5 卡片切屏 Whoosh', '00:50.2 文件夹弹出 Pop', '00:52.2 CTA 高亮清脆 Ding'],
  },
];

export const TOTAL_PREVIEW_FRAMES = SCRIPT_SHOTS.reduce(
  (acc, s) => acc + s.durationInFrames,
  0
);
