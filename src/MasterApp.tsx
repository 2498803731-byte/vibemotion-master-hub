import React, { useState } from 'react';
import { Box, Clapperboard, Sparkles } from 'lucide-react';
import { App as Top40App } from './suites/top40/preview/App';
import { PreviewApp as Hub43App } from './suites/hub43/preview/PreviewApp';
import { PreviewApp as AiReal12App } from './suites/aireal12/preview/PreviewApp';

type SuiteKey = 'top40' | 'hub43' | 'aireal12';

export const MasterApp: React.FC = () => {
  const [suite, setSuite] = useState<SuiteKey>('top40');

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
          padding: '0 18px',
          gap: 12,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontWeight: 900,
              fontSize: 14,
              letterSpacing: '0.02em',
              background: 'linear-gradient(90deg, #38bdf8, #a78bfa, #f472b6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            VIBEMOTION MASTER HUB
          </span>
          <span style={{ fontSize: 11, color: '#94a3b8', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: 99 }}>
            全量 95+ 动效 & 15 套 3D
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={() => setSuite('top40')}
            style={{
              border: suite === 'top40' ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'top40' ? 'rgba(99, 102, 241, 0.24)' : 'rgba(255,255,255,0.03)',
              color: suite === 'top40' ? '#ffffff' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 12px',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Sparkles size={13} color={suite === 'top40' ? '#a5b4fc' : '#64748b'} />
            GitHub Top 40 律动库 (40)
          </button>

          <button
            onClick={() => setSuite('hub43')}
            style={{
              border: suite === 'hub43' ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'hub43' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.03)',
              color: suite === 'hub43' ? '#ffffff' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 12px',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Box size={13} color={suite === 'hub43' ? '#34d399' : '#64748b'} />
            全量 MG + Blender 3D 库 (43)
          </button>

          <button
            onClick={() => setSuite('aireal12')}
            style={{
              border: suite === 'aireal12' ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
              background: suite === 'aireal12' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255,255,255,0.03)',
              color: suite === 'aireal12' ? '#ffffff' : '#94a3b8',
              borderRadius: 8,
              padding: '5px 12px',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Clapperboard size={13} color={suite === 'aireal12' ? '#fbbf24' : '#64748b'} />
            VHS/相机/抽屉/三连 双版库 (12)
          </button>
        </div>
      </nav>

      {/* Active Suite Stage */}
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', position: 'relative' }}>
        {suite === 'top40' && <Top40App />}
        {suite === 'hub43' && <Hub43App />}
        {suite === 'aireal12' && <AiReal12App />}
      </div>
    </div>
  );
};
