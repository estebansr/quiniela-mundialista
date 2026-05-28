import { useState } from 'react';
import { FLAGS } from '../data/flags';
import { Flag } from './Flag';

const SCORERS = [
  { id: 'mbappe',   name: 'Kylian Mbappé',      team: 'FRA' },
  { id: 'haaland',  name: 'Erling Haaland',     team: 'NOR' },
  { id: 'kane',     name: 'Harry Kane',         team: 'ENG' },
  { id: 'vinicius', name: 'Vinícius Júnior',    team: 'BRA' },
  { id: 'lautaro',  name: 'Lautaro Martínez',   team: 'ARG' },
  { id: 'lewa',     name: 'Robert Lewandowski', team: 'POL' },
  { id: 'pedri',    name: 'Pedri',              team: 'ESP' },
];

const RANGES = [
  '120-122','123-125','126-128','129-131','132-134','135-137',
  '138-140','141-143','144-146','147-149','150-152','153-155','156+',
];

const RANGE_HEIGHTS = [22, 28, 38, 52, 72, 90, 84, 66, 50, 38, 28, 20, 14];

const CONTENDERS = ['ARG','BRA','FRA','ESP','GER','ENG','NED','POR','MAR','URU','BEL','COL'];

function PredictionCard({ number, title, subtitle, color, bigPoints, children }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 18, padding: 16,
      border: '1px solid rgba(13,31,27,0.06)',
      boxShadow: '0 1px 0 rgba(13,31,27,0.04), 0 8px 18px -14px rgba(13,31,27,0.18)',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10, background: color, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: 12, flexShrink: 0,
          }}>{number}</div>
          <div>
            <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 18, lineHeight: 1 }}>{title}</div>
            <div style={{ fontSize: 12, color: '#7d6f55', marginTop: 4 }}>{subtitle}</div>
          </div>
        </div>
        <div style={{
          padding: '4px 10px', borderRadius: 999, background: color + '22',
          color, fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: 11, letterSpacing: '0.04em',
          whiteSpace: 'nowrap', flexShrink: 0,
        }}>+{bigPoints}</div>
      </div>
      {children}
    </div>
  );
}

function TeamPicker({ teams, value, onChange, highlight }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
      {teams.map(t => {
        const sel = t === value;
        return (
          <button key={t} onClick={() => onChange(t)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '10px 4px', borderRadius: 10,
            background: sel ? highlight : '#F5EFE0',
            border: sel ? `2px solid ${highlight}` : '1.5px solid transparent',
            color: sel ? '#fff' : '#0D1F1B',
            cursor: 'pointer',
            boxShadow: sel ? `0 0 0 4px ${highlight}22` : 'none',
          }}>
            <Flag code={t} size={18} radius={3} />
            <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: 10, letterSpacing: '0.06em' }}>{t}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Predicciones() {
  const [campeon, setCampeon] = useState('ARG');
  const [sub, setSub] = useState('FRA');
  const [goleador, setGoleador] = useState('mbappe');
  const [totalGoles, setTotalGoles] = useState('132-134');
  const [saved, setSaved] = useState(false);

  return (
    <div style={{
      width: '100%', height: '100%', background: '#F5EFE0', overflow: 'hidden',
      fontFamily: 'DM Sans, sans-serif', color: '#0D1F1B', display: 'flex', flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 20px 18px', background: '#0D1F1B', color: '#F5EFE0', flexShrink: 0,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -20, width: 160, height: 160, borderRadius: '50%', background: '#F2B233', opacity: 0.15 }} />
        <div style={{ position: 'absolute', bottom: -30, right: 80, width: 80, height: 80, borderRadius: '50%', background: '#E63946', opacity: 0.15 }} />
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.16em', color: '#F2B233' }}>+ BONUS DEL TORNEO</div>
        <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, marginTop: 6, lineHeight: 1, position: 'relative' }}>Predicciones globales</div>
        <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6, position: 'relative' }}>
          Se cierran al inicio del primer partido. Cada acierto vale puntos extra.
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Campeón + Subcampeón side by side on wider screens, stacked on mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
          <PredictionCard number="01" title="Campeón" subtitle="¿Quién levanta la copa?" color="#F2B233" bigPoints="20 pts">
            <TeamPicker teams={CONTENDERS} value={campeon} onChange={setCampeon} highlight="#F2B233" />
          </PredictionCard>
          <PredictionCard number="02" title="Subcampeón" subtitle="Finalista perdedor" color="#E63946" bigPoints="10 pts">
            <TeamPicker teams={CONTENDERS.filter(c => c !== campeon)} value={sub} onChange={v => { if (v !== campeon) setSub(v); }} highlight="#E63946" />
          </PredictionCard>
        </div>

        {/* Goleador */}
        <PredictionCard number="03" title="Goleador del torneo" subtitle="Bota de oro" color="#0E5435" bigPoints="15 pts">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 8, marginTop: 4 }}>
            {SCORERS.map(s => {
              const sel = goleador === s.id;
              return (
                <button key={s.id} onClick={() => setGoleador(s.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                  borderRadius: 12, border: sel ? '2px solid #0E5435' : '1.5px solid rgba(13,31,27,0.1)',
                  background: '#fff', cursor: 'pointer', textAlign: 'left',
                  boxShadow: sel ? '0 0 0 4px rgba(14,84,53,0.12)' : 'none',
                  position: 'relative',
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#F5EFE0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Flag code={s.team} size={20} radius={3} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: '#0D1F1B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#7d6f55', letterSpacing: '0.1em' }}>{s.team}</div>
                  </div>
                  {sel && (
                    <div style={{ position: 'absolute', top: 8, right: 8, width: 18, height: 18, borderRadius: '50%', background: '#0E5435', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  )}
                </button>
              );
            })}
            <button style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              padding: '10px 12px', borderRadius: 12, border: '1.5px dashed rgba(13,31,27,0.2)',
              background: 'transparent', color: '#7d6f55', cursor: 'pointer', fontSize: 12, fontWeight: 600,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              Buscar otro jugador
            </button>
          </div>
        </PredictionCard>

        {/* Total de goles */}
        <PredictionCard number="04" title="Total de goles del torneo" subtitle="Elige un rango. Solo uno gana." color="#2D6CB7" bigPoints="25 pts">
          <div style={{ marginTop: 4 }}>
            <div style={{ background: '#fff', borderRadius: 14, padding: '22px 14px 8px', border: '1px solid rgba(13,31,27,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 60 }}>
                {RANGES.map((r, i) => {
                  const sel = r === totalGoles;
                  const h = RANGE_HEIGHTS[i] || 20;
                  return (
                    <div key={r} onClick={() => setTotalGoles(r)} style={{
                      flex: 1, height: `${h}%`, borderRadius: '6px 6px 0 0',
                      background: sel ? '#2D6CB7' : '#cfdcec',
                      cursor: 'pointer', position: 'relative', transition: 'all .15s',
                    }}>
                      {sel && (
                        <div style={{
                          position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                          background: '#0D1F1B', color: '#fff', padding: '2px 6px', borderRadius: 4,
                          fontFamily: 'JetBrains Mono', fontSize: 9, whiteSpace: 'nowrap',
                        }}>TU APUESTA</div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontFamily: 'JetBrains Mono', fontSize: 9, color: '#7d6f55' }}>
                <span>120</span><span style={{ opacity: 0.5 }}>{'← menos goles · más goles →'}</span><span>156+</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              {RANGES.map(r => {
                const sel = r === totalGoles;
                return (
                  <button key={r} onClick={() => setTotalGoles(r)} style={{
                    padding: '8px 12px', borderRadius: 10,
                    border: sel ? '2px solid #2D6CB7' : '1.5px solid rgba(13,31,27,0.1)',
                    background: sel ? '#2D6CB7' : '#fff',
                    color: sel ? '#fff' : '#0D1F1B',
                    fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 12,
                    cursor: 'pointer', fontVariantNumeric: 'tabular-nums',
                  }}>{r}</button>
                );
              })}
            </div>
            <div style={{ marginTop: 12, fontSize: 11, color: '#7d6f55', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
              <span>Promedio histórico (últimos 5 mundiales): <strong style={{ color: '#0D1F1B' }}>146 goles</strong></span>
              <span>Tu apuesta: <strong style={{ color: '#2D6CB7' }}>{totalGoles} goles</strong></span>
            </div>
          </div>
        </PredictionCard>

        {/* Summary footer */}
        <div style={{
          padding: 16, borderRadius: 18,
          background: '#0E5435', color: '#F5EFE0',
          display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
        }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '0.12em', opacity: 0.7 }}>RESUMEN</div>
            <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 16, marginTop: 2, lineHeight: 1.3 }}>
              {FLAGS[campeon]?.name} campeón · {SCORERS.find(s => s.id === goleador)?.name.split(' ').slice(-1)[0]} · {totalGoles} goles
            </div>
            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>Puedes editar hasta el 11 de junio, 17:00 hrs</div>
          </div>
          <button
            onClick={() => setSaved(true)}
            style={{
              background: saved ? '#cdb89a' : '#F2B233', color: '#0D1F1B', border: 'none',
              padding: '14px 22px', borderRadius: 14,
              fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 14, letterSpacing: '0.04em',
              cursor: 'pointer', flexShrink: 0,
            }}
          >
            {saved ? '✓ GUARDADO' : 'GUARDAR PREDICCIONES'}
          </button>
        </div>
      </div>
    </div>
  );
}
