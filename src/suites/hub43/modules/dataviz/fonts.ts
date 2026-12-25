import { continueRender, delayRender, staticFile } from 'remotion';

let loaded = false;

export const FONT_FAMILY = "'Noto Sans SC Local', 'Microsoft YaHei', 'PingFang SC', sans-serif";

export const ensureChineseFontLoaded = () => {
  if (loaded || typeof window === 'undefined' || typeof FontFace === 'undefined') {
    return;
  }
  loaded = true;
  const handle = delayRender('Loading NotoSansSC-VF.ttf');
  const face = new FontFace(
    'Noto Sans SC Local',
    `url(${staticFile('fonts/NotoSansSC-VF.ttf')}) format('truetype')`,
    { weight: '100 900', style: 'normal' }
  );

  face
    .load()
    .then((loadedFace) => {
      document.fonts.add(loadedFace);
      continueRender(handle);
    })
    .catch((err) => {
      console.error('Failed to load NotoSansSC-VF.ttf:', err);
      continueRender(handle);
    });
};
