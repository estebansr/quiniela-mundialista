import { useState } from 'react';
import { MATCHES } from '../data/matches';
import { FLAGS } from '../data/flags';
import { MatchRow } from './MatchRow';

function useScores(initial) {
  const [scores, setScores] = useState(() => {
    const map = {};
    initial.forEach(m => { map[m.id] = { mh: m.mh, ma: m.ma, saved: m.status === 'final' || m.status === 'live' }; });
    return map;
  });
  const set = (id, key, val) => setScores(s => ({ ...s, [id]: { ...s[id], [key]: val, saved: false } }));
  const save = (id) => setScores(s => ({ ...s, [id]: { ...s[id], saved: true } }));
  return [scores, set, save];
}

function DayHeader({ day, count }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 2,
      padding: '14px 16px 8px', background: '#F5EFE0',
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 22, color: '#0D1F1B' }}>{day}</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#7d6f55', letterSpacing: '0.1em' }}>{count} PARTIDOS</span>
      </div>
      <div style={{ height: 1, flex: 1, marginLeft: 12, background: 'linear-gradient(90deg, rgba(13,31,27,0.18), transparent)' }} />
    </div>
  );
}

function GlobalCTA({ onNav }) {
  return (
    <div
      onClick={onNav}
      style={{ margin: '0 16px', padding: 16, borderRadius: 18, background: '#0D1F1B', color: '#F5EFE0', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
    >
      <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: '#F2B233', opacity: 0.18 }} />
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.16em', color: '#F2B233', opacity: 0.9 }}>+ BONUS</div>
      <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 22, marginTop: 4, lineHeight: 1.1 }}>Predicciones<br />del torneo</div>
      <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>Goleador · Campeón · Total de goles</div>
      <button style={{
        marginTop: 12, background: '#F2B233', color: '#0D1F1B', border: 'none',
        padding: '10px 18px', borderRadius: 999, fontWeight: 700, fontSize: 12, letterSpacing: '0.04em', fontFamily: 'DM Sans',
        cursor: 'pointer',
      }}>COMPLETAR →</button>
    </div>
  );
}

export function OptionA({ onNavToPredicciones }) {
  const [scores, setScore, saveScore] = useScores(MATCHES);
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Fase grupos', 'Octavos', 'Cuartos', 'Semis', 'Final'];

  const saved = Object.values(scores).filter(s => s.saved).length;
  const pending = MATCHES.length - saved;

  const byDay = {};
  MATCHES.forEach(m => { (byDay[m.date] = byDay[m.date] || []).push(m); });
  const days = Object.keys(byDay);

  return (
    <div style={{
      width: '100%', height: '100%', background: '#F5EFE0', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', fontFamily: 'DM Sans, sans-serif', color: '#0D1F1B',
    }}>
      {/* Header */}
      <div style={{ padding: '20px 20px 14px', background: '#0E5435', color: '#F5EFE0', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.16em', opacity: 0.7 }}>QUINIELA · MUNDIAL 2026</div>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#F2B233', color: '#0E5435', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12 }}>JR</div>
        </div>
        <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 26, marginTop: 6, lineHeight: 1.05 }}>Tus pronósticos</div>
        <div style={{ display: 'flex', gap: 18, marginTop: 12, fontSize: 12 }}>
          <div><strong style={{ fontSize: 18, fontFamily: 'Bricolage Grotesque', fontWeight: 800 }}>{saved}</strong> <span style={{ opacity: 0.75 }}>guardados</span></div>
          <div><strong style={{ fontSize: 18, fontFamily: 'Bricolage Grotesque', fontWeight: 800, color: '#F2B233' }}>{pending}</strong> <span style={{ opacity: 0.75 }}>por jugar</span></div>
        </div>
      </div>

      {/* Tab strip */}
      <div style={{ display: 'flex', gap: 6, padding: '12px 16px 4px', background: '#F5EFE0', flexShrink: 0, borderBottom: '1px solid rgba(13,31,27,0.08)', overflowX: 'auto' }}>
        {tabs.map((t, i) => (
          <div key={t} onClick={() => setActiveTab(i)} style={{
            padding: '7px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: 'pointer',
            background: activeTab === i ? '#0D1F1B' : 'transparent',
            color: activeTab === i ? '#F5EFE0' : '#0D1F1B',
            border: activeTab === i ? 'none' : '1px solid rgba(13,31,27,0.12)',
            whiteSpace: 'nowrap', flexShrink: 0,
          }}>{t}</div>
        ))}
      </div>

      {/* Scrollable list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0 30px' }}>
        {days.map(day => (
          <div key={day}>
            <DayHeader day={day} count={byDay[day].length} />
            <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {byDay[day].map(m => (
                <MatchRow key={m.id} match={m} score={scores[m.id]} onScore={setScore} onSave={saveScore} />
              ))}
            </div>
          </div>
        ))}
        <div style={{ height: 24 }} />
        <GlobalCTA onNav={onNavToPredicciones} />
        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}
