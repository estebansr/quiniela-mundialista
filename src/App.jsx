import { useState } from 'react';
import { OptionA } from './components/OptionA';
import { Predicciones } from './components/Predicciones';

export default function App() {
  const [tab, setTab] = useState('partidos');

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100dvh', maxWidth: 480, margin: '0 auto',
      background: '#F5EFE0', position: 'relative',
      boxShadow: '0 0 40px rgba(0,0,0,0.18)',
    }}>
      {/* Screen */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {tab === 'partidos'
          ? <OptionA onNavToPredicciones={() => setTab('predicciones')} />
          : <Predicciones />
        }
      </div>

      {/* Bottom tab bar */}
      <nav style={{
        display: 'flex', borderTop: '1px solid rgba(13,31,27,0.1)',
        background: '#fff', flexShrink: 0,
      }}>
        {[
          { id: 'partidos',     label: 'Partidos',     icon: 'M3 6h18M3 12h18M3 18h18' },
          { id: 'predicciones', label: 'Predicciones', icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
        ].map(({ id, label, icon }) => {
          const active = tab === id;
          return (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, padding: '12px 0 10px', border: 'none', background: 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              color: active ? '#0E5435' : '#7d6f55', cursor: 'pointer',
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill={id === 'predicciones' && active ? '#0E5435' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              <span style={{ fontFamily: 'DM Sans', fontWeight: active ? 700 : 500, fontSize: 11, letterSpacing: '0.02em' }}>{label}</span>
              {active && <div style={{ width: 20, height: 2, borderRadius: 2, background: '#0E5435', marginTop: -2 }} />}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
