export const THEME = {
  primary: '#367588', // 孔雀蓝灰主强调色
  primaryDark: '#234F5C',
  primaryLight: '#9AD0DF',
  paper: '#FAF8F4', // 贴纸/相纸暖白
  bgEditorial: '#F3EFE7', // 杂志点阵手账底色
  bgKraft: '#E7DCCB',
  bgDeepTeal: '#1B3741',
  white: '#FFFFFF',
  textMain: '#1C2024',
  textMuted: '#57534E',
  textSubtle: '#78716C',
  washi: 'rgba(54, 117, 136, 0.66)',
  shadowPaper:
    '0 10px 24px rgba(28, 32, 36, 0.14), 0 3px 8px rgba(28, 32, 36, 0.08)',
  shadowFrame:
    '0 18px 42px rgba(28, 32, 36, 0.18), 0 4px 12px rgba(28, 32, 36, 0.10)',
} as const;

/**
 * 1080x1920 竖屏安全区硬性约束
 * - 顶部状态栏: y = 0 ~ 150px
 * - 右侧平台互动按钮: x = 930 ~ 1080px (y = 650 ~ 1560px)
 * - 底部外部普通字幕预留区: y = 1520 ~ 1720px
 * - 底部平台文案区: y = 1720 ~ 1920px
 */
export const SAFE = {
  top: 158,
  left: 48,
  rightClear: 162, // 1080 - 918 => 严格避让 x = 930~1080
  bottomLimit: 1505, // 严格高于 y = 1520 外部字幕预留区
} as const;

export const FONT_SANS =
  '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif';
export const FONT_SERIF =
  '"Georgia", "SimSun", "Songti SC", "Times New Roman", serif';
export const FONT_MONO =
  '"Cascadia Code", "Consolas", "Courier New", monospace';
