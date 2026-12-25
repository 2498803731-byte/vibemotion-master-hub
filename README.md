# VibeMotion + Blender 3D Master Hub（全量 95+ 动效总库）

一套统一整合 **3 大动效与三维模板库** 的跨平台 Remotion 4.0 + Vite 交互预览与渲染工程：

1. **GitHub Top 40 律动库（40 款）**：20 款 16:9 横屏 + 20 款 9:16 竖屏，全面注入迪士尼 12 原则物理引擎。
2. **全量 MG + Blender 3D 库（43 款）**：28 套 Remotion MG 动效（Vibe 手账/科技、8 大短视频风格、口播分镜、轻奢礼仪、透明贴纸、24h 数据图表）+ 11 套 Blender 4.2 3D 场景 + 4 套综合样片。
3. **VHS / 相机 / 抽屉 / 三连 双版库（12 款）**：6 套双版 MG + 4 套 9:16 & 16:9 双版 Blender 3D（半透明 VHS 磁带、复古旁轴相机、暗黑桌面抽屉、片尾机械三连按键）+ 2 套综合样片，支持同屏双画幅实时对照。

## 在任意新电脑运行（Windows / macOS / Linux）
```bash
npm install
npm run preview:web   # 本地交互预览 http://127.0.0.1:5195
npm run studio        # 原生 Remotion Studio 图形化导出 MP4
```

## 在线静态部署（GitHub Pages / Vercel / Cloudflare Pages）
- **GitHub Pages**：本仓库已自带 `.github/workflows/deploy-pages.yml`，推送到 GitHub 后在 `Settings → Pages → Source` 选择 `GitHub Actions` 即可自动构建并获得永久在线预览网址。
- **Vercel / Cloudflare Pages**：直接导入本 GitHub 仓库，一键零配置部署（已内置 `vercel.json` 与相对路径 `base: './'`）。
