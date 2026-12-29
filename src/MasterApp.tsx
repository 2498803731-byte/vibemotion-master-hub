import React, { useState } from 'react';
import { Box, Clapperboard, Crown, ExternalLink, Flame, Sparkles } from 'lucide-react';
import { App as Top40App } from './suites/top40/preview/App';
import { PreviewApp as Hub43App } from './suites/hub43/preview/PreviewApp';
import { PreviewApp as AiReal12App } from './suites/aireal12/preview/PreviewApp';
import { PreviewApp as Esther13App } from './suites/esther13/preview/PreviewApp';
import { PreviewApp as Kae14App } from './suites/kae14/preview/PreviewApp';

type SuiteKey = 'kae14' | 'esther13' | 'top40' | 'hub43' | 'aireal12';

function getInitialSuite(): SuiteKey {
  if (typeof window !== 'undefined') {
    const q = new URLSearchParams(window.location.search).get('suite');
    if (q === 'kae14' || q === 'top40' || q === 'hub43' || q === 'aireal12' || q === 'esther13') {
      return q;
    }
  }
  return 'kae14';
}

export const MasterApp: React.FC = () => {
  const [suite, setSuite] = useState<SuiteKey>(getInitialSuite);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden', background: '#07090f' }}>
      {/* Unified Master Top Switcher Bar */}
      <nav
        style={{
          height: 46,
          flexShrink: 0,
          background: 'linear-gradient(90deg, #090d18 0%, #11162b 50%, #090d18 100%)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          gap: 10,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span
            style={{
              fontWeight: 900,
              fontSize: 13.5,
              letterSpacing: '0.02em',
              background: 'linear-gradient(90deg, #D3B464, #38bdf8, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VIBEMOTION MASTER HUB
          </span>
          <span style={{ fontSize: 11, color: '#94a3b8', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: 99 }}>
            全量 122+ 动效 & 22 套 3D
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
          <button
            onClick={() => setSuite('kae14')}
            style={{
              border: suite === 'kae14' ? '1px solid #E6BD83' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'kae14' ? 'rgba(139, 30, 40, 0.42)' : 'rgba(255,255,255,0.03)',
              color: suite === 'kae14' ? '#FAF5EE' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 11px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Flame size={13} color={suite === 'kae14' ? '#E6BD83' : '#64748b'} />
            KAE AI剪辑新库 (14)
          </button>
          <button
            onClick={() => setSuite('esther13')}
            style={{
              border: suite === 'esther13' ? '1px solid #D3B464' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'esther13' ? 'rgba(211, 180, 100, 0.22)' : 'rgba(255,255,255,0.03)',
              color: suite === 'esther13' ? '#FEF3C7' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 11px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Crown size={13} color={suite === 'esther13' ? '#D3B464' : '#64748b'} />
            港风礼仪高定库 (13)
          </button>

          <button
            onClick={() => setSuite('top40')}
            style={{
              border: suite === 'top40' ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'top40' ? 'rgba(99, 102, 241, 0.24)' : 'rgba(255,255,255,0.03)',
              color: suite === 'top40' ? '#ffffff' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 11px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Sparkles size={13} color={suite === 'top40' ? '#a5b4fc' : '#64748b'} />
            Top 40 律动库 (40)
          </button>

          <button
            onClick={() => setSuite('hub43')}
            style={{
              border: suite === 'hub43' ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'hub43' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.03)',
              color: suite === 'hub43' ? '#ffffff' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 11px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Box size={13} color={suite === 'hub43' ? '#34d399' : '#64748b'} />
            全量 MG+3D 库 (43)
          </button>

          <button
            onClick={() => setSuite('aireal12')}
            style={{
              border: suite === 'aireal12' ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'aireal12' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255,255,255,0.03)',
              color: suite === 'aireal12' ? '#ffffff' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 11px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Clapperboard size={13} color={suite === 'aireal12' ? '#fbbf24' : '#64748b'} />
            双版复刻库 (12)
          </button>

          <a
            href="./all_mg_templates_hub.html"
            style={{
              border: '1px solid rgba(54, 117, 136, 0.65)',
              background: 'rgba(54, 117, 136, 0.22)',
              color: '#BAE6FD',
              borderRadius: 8,
              padding: '5px 11px',
              fontSize: 12,
              fontWeight: 700,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <ExternalLink size={12} />
            all_mg_templates_hub.html
          </a>
        </div>
      </nav>

      {/* Active Suite Stage */}
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', position: 'relative' }}>
        {suite === 'kae14' && <Kae14App />}
        {suite === 'esther13' && <Esther13App />}
        {suite === 'top40' && <Top40App />}
        {suite === 'hub43' && <Hub43App />}
        {suite === 'aireal12' && <AiReal12App />}
      </div>
    </div>
  );
};
