# VibeMotion + Blender 3D Master Hub（全量 122+ 动效 & 22 套 3D 总库）

一套统一整合 **5 大动效与三维模板库** 的跨平台 Remotion 4.0 + Blender 4.2 LTS + Vite 交互预览与渲染工程：

1. **KAE AI 全自动剪辑新库（14 款 · NEW!）**：9 套全新竖屏 MG/交互视觉钩子（电影级 3D 渲染视口白模/拓扑线框/Z分层解构、土味字幕红杠划除、人后 3D 透视音轨排轨、巨型问号 + 360° 环绕选卡、ComfyUI 拟真鼠标拖拽工作流、12 轨专业剪辑台 + 圆形口播蒙版、0.5s 留白冻结条 + 弹性手风琴 `SKILL.md` 规则卡、暖金指针倒流时钟、16:9→9:16 变形三卡筛选 + 物理按压立体键帽）+ **5 套全新 Blender 4.2 3D 场景**（重拳砸骨牌 4 层冲击波、立方体裂地碎石四散、暖调影棚陀螺仪播放棱柱、AI vs 人类不间断双拳手对决、暖调酒红 3D 机械三连键帽），并附带 `scripts/kae14/` 下全部 7 份 Blender / RTX BT.709 抠像与白模通道生成源码。
2. **港风礼仪口播高定库（13 款）**：香槟金 × 孔雀蓝高定竖屏口播包装全套模板与实片双看对照。
3. **GitHub Top 40 律动库（40 款）**：20 款 16:9 横屏 + 20 款 9:16 竖屏，全面注入迪士尼 12 原则物理引擎。
4. **全量 MG + Blender 3D 库（43 款）**：28 套 Remotion MG 动效（Vibe 手账/科技、8 大短视频风格、口播分镜、轻奢礼仪、透明贴纸、24h 数据图表）+ 11 套 Blender 4.2 3D 场景 + 4 套综合样片。
5. **VHS / 相机 / 抽屉 / 三连 双版库（12 款）**：6 套双版 MG + 4 套 9:16 & 16:9 双版 Blender 3D + 2 套综合样片，支持同屏双画幅实时对照。

## 在任意新电脑运行（Windows / macOS / Linux）
```bash
npm install
npm run preview:web   # 本地交互预览 http://127.0.0.1:5195
npm run studio        # 原生 Remotion Studio 图形化导出 MP4
```

## 在线静态部署（GitHub Pages / Vercel / Cloudflare Pages）
- **GitHub Pages**：本仓库已自带 `.github/workflows/deploy-pages.yml`，推送到 GitHub 后在 `Settings → Pages → Source` 选择 `GitHub Actions` 即可自动构建并获得永久在线预览网址。
- **Vercel / Cloudflare Pages**：直接导入本 GitHub 仓库，一键零配置部署（已内置 `vercel.json` 与相对路径 `base: './'`）。
