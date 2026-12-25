import React from 'react';
import { Composition } from 'remotion';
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
} from './Esther13Templates';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="EST01-BRollTitle" component={EST01BRollTitle} durationInFrames={90} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ badge: '年末送礼', headline: '客户推辞礼物怎么办？', accentTeal: '#367588', accentGold: '#D3B464', showSafeZone: false }} />
    <Composition id="EST02-SpeechBubble" component={EST02SpeechBubble} durationInFrames={90} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ quoteText: '“太客气了，不用了”', accentTeal: '#367588', accentGold: '#D3B464', showSafeZone: false }} />
    <Composition id="EST03-VoguePortraitMaskEN" component={EST03VoguePortraitMask} durationInFrames={120} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ bigWord: 'ESTHER', isChinese: false, bottomWatermark: 'ETIQUETTE', cardLeftImage: 'card_push_gift.jpg', cardLeftLabel: '忌 · 硬塞', cardRightImage: 'card_pull_back.jpg', cardRightLabel: '忌 · 秒收', showSafeZone: false }} />
    <Composition id="EST04-Domino3D" component={EST04Domino3D} durationInFrames={150} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ stepTag: '01 / 忌', title: '强行硬塞', quote: '“我老板一定要送给你”', badge: '对方压力很大', showSafeZone: false }} />
    <Composition id="EST05-P09TornPaper" component={EST05P09TornPaper} durationInFrames={120} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ strip1: '02 / 忌 · 一推就秒收', strip2: '整个场面', strip3: '很尴尬 · 很僵', noteText: '一推就缩回 / 气氛瞬间冻住', showSafeZone: false }} />
    <Composition id="EST06-SilkyCardDeck" component={EST06CardDeck} durationInFrames={140} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ heading: '轻盈降压', card1: '小小心意', card2: '谢谢照顾', card3: '并非贵重', showSafeZone: false }} />
    <Composition id="EST07-Vibe02FolderPortrait" component={EST07Vibe02Folder} durationInFrames={150} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ folderTitle: '香港行业规限', centerRule: '不可收高价礼物', summaryText: '公营机构 · 酒店 · 传媒均有明文规限', showSafeZone: false }} />
    <Composition id="EST08-Vibe01Notebook" component={EST08Vibe01Notebook} durationInFrames={120} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ line1: '他不收礼物', line2: '≠ 不领你的情', check1: '理解对方公司规限', check2: '心意其实已经收到', showSafeZone: false }} />
    <Composition id="EST09-VoguePortraitMaskCN" component={EST03VoguePortraitMask} durationInFrames={120} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ bigWord: '仍坚持拒收', isChinese: true, bottomWatermark: '优雅退场', cardLeftImage: 'card_graceful_take.jpg', cardLeftLabel: '大方收回', cardRightImage: 'card_warm_words.jpg', cardRightLabel: '温暖补句', showSafeZone: false }} />
    <Composition id="EST10-ExecutiveRibbon" component={EST10ExecutiveRibbon} durationInFrames={105} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ step1: '大方先收回', step2: '补上一句', showSafeZone: false }} />
    <Composition id="EST11-PolkaPrismStack" component={EST11PolkaPrismStack} durationInFrames={135} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ title: '记住补上一句', bar1: '“我也明白的”', bar2: '“给你交份心意”', bar3: '“感谢今年的支持”', sideNote: '礼物收回 · 体面留给彼此', showSafeZone: false }} />
    <Composition id="EST12-P02TealGoldQuote" component={EST12P02TealGoldQuote} durationInFrames={114} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ line1: '记住了，礼仪不是让人拘束的', highlightLine: '是应该让大家都感觉到舒服。', footerText: '真正的高情商商务礼仪 · 彼此从容体面', showSafeZone: false }} />
    <Composition id="EST13-Lanyard3D04" component={EST13Lanyard3D04} durationInFrames={90} fps={EST_FPS} width={EST_W} height={EST_H} defaultProps={{ showSafeZone: false }} />
  </>
);
