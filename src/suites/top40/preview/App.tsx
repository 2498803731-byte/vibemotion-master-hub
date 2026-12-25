import React, { useMemo, useState } from 'react';
import { Player, Thumbnail } from '@remotion/player';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Grid,
  Monitor,
  Play,
  RotateCcw,
  Search,
  Shield,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react';
import { EFFECTS_CATALOG, LANDSCAPE_EFFECTS, PORTRAIT_EFFECTS } from '../catalog';
import { EffectMeta, EffectProps } from '../shared/types';

const ACCENT_SWATCHES = [
  '#f97316',
  '#f43f5e',
  '#38bdf8',
  '#6366f1',
  '#a78bfa',
  '#10b981',
  '#fbbf24',
  '#ec4899',
  '#22d3ee',
];

export const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'stage' | 'gallery'>('stage');
  const [orientationFilter, setOrientationFilter] = useState<'all' | 'landscape' | 'portrait'>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(EFFECTS_CATALOG[0].id);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [showSafeZone, setShowSafeZone] = useState<boolean>(false);
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);

  // Per-effect custom props overrides
  const [overrides, setOverrides] = useState<Record<string, Partial<EffectProps>>>({});

  const filteredEffects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EFFECTS_CATALOG.filter((e) => {
      if (orientationFilter !== 'all' && e.orientation !== orientationFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.enName.toLowerCase().includes(q) ||
        e.code.toLowerCase().includes(q) ||
        e.repo.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [orientationFilter, search]);

  const currentEffect: EffectMeta = useMemo(() => {
    return EFFECTS_CATALOG.find((e) => e.id === selectedId) ?? EFFECTS_CATALOG[0];
  }, [selectedId]);

  const currentProps: EffectProps = useMemo(() => {
    return {
      ...currentEffect.defaultProps,
      ...(overrides[currentEffect.id] ?? {}),
      showSafeZone,
    };
  }, [currentEffect, overrides, showSafeZone]);

  const updateCurrentProp = <K extends keyof EffectProps>(key: K, val: EffectProps[K]) => {
    setOverrides((prev) => ({
      ...prev,
      [currentEffect.id]: {
        ...(prev[currentEffect.id] ?? {}),
        [key]: val,
      },
    }));
  };

  const resetCurrentProps = () => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[currentEffect.id];
      return next;
    });
  };

  const currentIndexInFiltered = filteredEffects.findIndex((e) => e.id === currentEffect.id);
  const goDelta = (delta: number) => {
    const list = filteredEffects.length > 0 ? filteredEffects : EFFECTS_CATALOG;
    const idx = list.findIndex((e) => e.id === currentEffect.id);
    const nextIdx = (idx + delta + list.length) % list.length;
    setSelectedId(list[nextIdx].id);
  };

  const renderCommand = `npx remotion render src/index.ts ${currentEffect.id} out/${currentEffect.id}.mp4`;
  const handleCopyCommand = () => {
    navigator.clipboard?.writeText(renderCommand);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  const isPortrait = currentEffect.orientation === 'portrait';

  return (
    <div className="studio-shell">
      {/* TOP BAR */}
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-badge">V</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>GitHub VibeMotion Top 40 复刻工坊</span>
              <span
                style={{
                  fontSize: 11,
                  padding: '2px 7px',
                  borderRadius: 999,
                  background: 'rgba(99,102,241,0.2)',
                  color: '#a5b4fc',
                  fontWeight: 700,
                }}
              >
                20 横屏 + 20 竖屏
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              全面注入迪士尼 12 原则 + 126–128 BPM 律动引擎 · 源自 iart-ai/motion-skills (3.6k★) · vibe-motion/skills (3.0k★) · apple-motion · motioncool
            </div>
          </div>
        </div>

        {/* Orientation Filter Pills */}
        <div className="pill-group">
          <button
            className={`pill-btn ${orientationFilter === 'all' ? 'active' : ''}`}
            onClick={() => setOrientationFilter('all')}
          >
            <Sparkles size={14} /> 全部 ({EFFECTS_CATALOG.length})
          </button>
          <button
            className={`pill-btn ${orientationFilter === 'landscape' ? 'active' : ''}`}
            onClick={() => {
              setOrientationFilter('landscape');
              if (currentEffect.orientation !== 'landscape') {
                setSelectedId(LANDSCAPE_EFFECTS[0].id);
              }
            }}
          >
            <Monitor size={14} /> 横屏 16:9 ({LANDSCAPE_EFFECTS.length})
          </button>
          <button
            className={`pill-btn ${orientationFilter === 'portrait' ? 'active' : ''}`}
            onClick={() => {
              setOrientationFilter('portrait');
              if (currentEffect.orientation !== 'portrait') {
                setSelectedId(PORTRAIT_EFFECTS[0].id);
              }
            }}
          >
            <Smartphone size={14} /> 竖屏 9:16 ({PORTRAIT_EFFECTS.length})
          </button>
        </div>

        {/* Search + View Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="search-box">
            <Search size={14} color="#64748b" />
            <input
              placeholder="搜索效果 / 仓库 / 标签..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="pill-group">
            <button
              className={`pill-btn ${viewMode === 'stage' ? 'active' : ''}`}
              onClick={() => setViewMode('stage')}
            >
              <Play size={13} /> 舞台精览
            </button>
            <button
              className={`pill-btn ${viewMode === 'gallery' ? 'active' : ''}`}
              onClick={() => setViewMode('gallery')}
            >
              <Grid size={13} /> 40 款画廊
            </button>
          </div>
        </div>
      </header>

      {/* BODY */}
      {viewMode === 'stage' ? (
        <div className="workspace-grid">
          {/* LEFT SIDEBAR LIST */}
          <aside className="sidebar">
            <div
              style={{
                padding: '12px 14px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: 12,
                color: '#94a3b8',
              }}
            >
              <span>动效目录</span>
              <span style={{ fontFamily: 'monospace', color: '#cbd5e1' }}>
                共 {filteredEffects.length} 款
              </span>
            </div>
            <div className="sidebar-list">
              {filteredEffects.map((item) => {
                const active = item.id === currentEffect.id;
                return (
                  <button
                    key={item.id}
                    className={`effect-item ${active ? 'active' : ''}`}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                        <span
                          style={{
                            fontSize: 11,
                            fontFamily: 'monospace',
                            fontWeight: 800,
                            padding: '2px 6px',
                            borderRadius: 5,
                            background:
                              item.orientation === 'landscape'
                                ? 'rgba(56, 189, 248, 0.16)'
                                : 'rgba(244, 63, 94, 0.18)',
                            color: item.orientation === 'landscape' ? '#38bdf8' : '#fb7185',
                          }}
                        >
                          {item.code}
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>{item.name}</span>
                      </div>
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: '50%',
                          background: item.defaultProps.accent,
                          flexShrink: 0,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 6,
                        fontSize: 11,
                        color: '#64748b',
                      }}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 180 }}>
                        {item.repo}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: '#fbbf24' }}>
                        <Star size={10} fill="#fbbf24" /> {item.stars.toLocaleString()}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* CENTER LIVE STAGE */}
          <main className="stage-pane">
            <div className="stage-viewport">
              <div
                className="player-frame"
                style={
                  isPortrait
                    ? {
                        height: 'min(76vh, 720px)',
                        aspectRatio: '9 / 16',
                      }
                    : {
                        width: 'min(92%, 960px)',
                        aspectRatio: '16 / 9',
                      }
                }
              >
                <Player
                  key={currentEffect.id}
                  component={currentEffect.component}
                  inputProps={currentProps}
                  durationInFrames={currentEffect.durationInFrames}
                  compositionWidth={currentEffect.width}
                  compositionHeight={currentEffect.height}
                  fps={currentEffect.fps}
                  playbackRate={playbackRate}
                  controls
                  autoPlay
                  loop
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>

            {/* Bottom Stage Control Bar */}
            <div className="stage-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button className="btn-secondary" onClick={() => goDelta(-1)}>
                  <ChevronLeft size={14} /> 上一款
                </button>
                <button className="btn-secondary" onClick={() => goDelta(1)}>
                  下一款 <ChevronRight size={14} />
                </button>
                <span style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace' }}>
                  {currentIndexInFiltered >= 0 ? `${currentIndexInFiltered + 1} / ${filteredEffects.length}` : currentEffect.code}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="pill-group">
                  {[0.5, 1, 1.5].map((r) => (
                    <button
                      key={r}
                      className={`pill-btn ${playbackRate === r ? 'active' : ''}`}
                      style={{ padding: '4px 9px', fontSize: 12 }}
                      onClick={() => setPlaybackRate(r)}
                    >
                      {r}×
                    </button>
                  ))}
                </div>
                <button
                  className={`btn-secondary ${showSafeZone ? 'active' : ''}`}
                  onClick={() => setShowSafeZone((v) => !v)}
                >
                  <Shield size={13} /> {isPortrait ? '剪映/抖音安全区' : '16:9 安全框'}
                </button>
              </div>
            </div>
          </main>

          {/* RIGHT INSPECTOR PANEL */}
          <aside className="inspector">
            {/* GitHub Source Card */}
            <div className="card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: 'monospace',
                    fontWeight: 800,
                    color: isPortrait ? '#fb7185' : '#38bdf8',
                  }}
                >
                  {currentEffect.code} · {isPortrait ? '9:16 竖屏 (1080×1920)' : '16:9 横屏 (1920×1080)'}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#fbbf24', fontWeight: 700 }}>
                  <Star size={12} fill="#fbbf24" /> {currentEffect.stars.toLocaleString()}
                </span>
              </div>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#ffffff', marginTop: 8 }}>
                {currentEffect.name}
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{currentEffect.enName}</div>
              <p style={{ fontSize: 12.5, lineHeight: 1.65, color: '#cbd5e1', margin: '10px 0' }}>
                {currentEffect.summary}
              </p>
              <a
                href={currentEffect.repoUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12,
                  color: '#818cf8',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                GitHub 原仓库：{currentEffect.repo} <ExternalLink size={12} />
              </a>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                {currentEffect.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 11,
                      padding: '3px 8px',
                      borderRadius: 6,
                      background: 'rgba(255,255,255,0.06)',
                      color: '#cbd5e1',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Props Editor */}
            <div className="card-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>实时参数定制</span>
                <button className="btn-secondary" style={{ padding: '4px 8px' }} onClick={resetCurrentProps}>
                  <RotateCcw size={11} /> 重置
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <label className="field-label">主标题 (title)</label>
                  <input
                    className="text-input"
                    value={currentProps.title}
                    onChange={(e) => updateCurrentProp('title', e.target.value)}
                  />
                </div>
                <div>
                  <label className="field-label">副标题 (subtitle)</label>
                  <input
                    className="text-input"
                    value={currentProps.subtitle}
                    onChange={(e) => updateCurrentProp('subtitle', e.target.value)}
                  />
                </div>
                <div>
                  <label className="field-label">主题强调色 (accent)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                    {ACCENT_SWATCHES.map((col) => (
                      <button
                        key={col}
                        onClick={() => updateCurrentProp('accent', col)}
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          background: col,
                          border: currentProps.accent === col ? '2.5px solid #fff' : '1px solid rgba(255,255,255,0.2)',
                          cursor: 'pointer',
                        }}
                      />
                    ))}
                    <input
                      type="color"
                      value={currentProps.accent}
                      onChange={(e) => updateCurrentProp('accent', e.target.value)}
                      style={{ width: 26, height: 24, border: 'none', background: 'transparent', cursor: 'pointer' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Export CLI Card */}
            <div className="card-box">
              <div style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc', marginBottom: 8 }}>
                导出无水印 MP4 命令
              </div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  lineHeight: 1.5,
                  color: '#a5b4fc',
                  background: '#06080f',
                  padding: 10,
                  borderRadius: 8,
                  wordBreak: 'break-all',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {renderCommand}
              </div>
              <button
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}
                onClick={handleCopyCommand}
              >
                {copiedCmd ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
                {copiedCmd ? '已复制渲染命令' : '复制 Remotion 渲染命令'}
              </button>
            </div>
          </aside>
        </div>
      ) : (
        /* GALLERY WALL VIEW (ALL 40 LIVE THUMBNAILS) */
        <div className="gallery-pane">
          {(orientationFilter === 'all' || orientationFilter === 'landscape') && (
            <section style={{ marginBottom: 38 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Monitor size={18} color="#38bdf8" />
                  <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
                    横屏动效合集 · 16:9 (1920×1080)
                  </h2>
                </div>
                <span style={{ fontSize: 12, color: '#94a3b8' }}>点击任意卡片进入 30fps 实时播放与参数编辑</span>
              </div>
              <div className="gallery-grid-landscape">
                {filteredEffects
                  .filter((e) => e.orientation === 'landscape')
                  .map((effect) => (
                    <div
                      key={effect.id}
                      className="gallery-card"
                      onClick={() => {
                        setSelectedId(effect.id);
                        setViewMode('stage');
                      }}
                    >
                      <div style={{ width: '100%', aspectRatio: '16 / 9', background: '#000', overflow: 'hidden' }}>
                        <Thumbnail
                          component={effect.component}
                          inputProps={{ ...effect.defaultProps, ...(overrides[effect.id] ?? {}) }}
                          compositionWidth={effect.width}
                          compositionHeight={effect.height}
                          frameToDisplay={76}
                          durationInFrames={effect.durationInFrames}
                          fps={effect.fps}
                          style={{ width: '100%', height: '100%' }}
                        />
                      </div>
                      <div style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 800, fontSize: 14, color: '#f8fafc' }}>
                            <span style={{ color: '#38bdf8', fontFamily: 'monospace', marginRight: 6 }}>{effect.code}</span>
                            {effect.name}
                          </span>
                          <span style={{ fontSize: 11, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            <Star size={10} fill="#fbbf24" /> {effect.stars.toLocaleString()}
                          </span>
                        </div>
                        <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 4 }}>{effect.repo} · {effect.category}</div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {(orientationFilter === 'all' || orientationFilter === 'portrait') && (
            <section>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Smartphone size={18} color="#fb7185" />
                  <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
                    竖屏动效合集 · 9:16 (1080×1920 剪映/抖音安全区)
                  </h2>
                </div>
                <span style={{ fontSize: 12, color: '#94a3b8' }}>点击任意卡片进入 30fps 实时播放与安全区检查</span>
              </div>
              <div className="gallery-grid-portrait">
                {filteredEffects
                  .filter((e) => e.orientation === 'portrait')
                  .map((effect) => (
                    <div
                      key={effect.id}
                      className="gallery-card"
                      onClick={() => {
                        setSelectedId(effect.id);
                        setViewMode('stage');
                      }}
                    >
                      <div style={{ width: '100%', aspectRatio: '9 / 16', background: '#000', overflow: 'hidden' }}>
                        <Thumbnail
                          component={effect.component}
                          inputProps={{ ...effect.defaultProps, ...(overrides[effect.id] ?? {}) }}
                          compositionWidth={effect.width}
                          compositionHeight={effect.height}
                          frameToDisplay={76}
                          durationInFrames={effect.durationInFrames}
                          fps={effect.fps}
                          style={{ width: '100%', height: '100%' }}
                        />
                      </div>
                      <div style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 800, fontSize: 13.5, color: '#f8fafc' }}>
                            <span style={{ color: '#fb7185', fontFamily: 'monospace', marginRight: 5 }}>{effect.code}</span>
                            {effect.name}
                          </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginTop: 4 }}>
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 145 }}>{effect.repo}</span>
                          <span style={{ color: '#fbbf24' }}>★ {effect.stars.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
