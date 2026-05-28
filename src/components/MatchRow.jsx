import { FLAGS } from '../data/flags';
import { Flag } from './Flag';
import { StatusBadge } from './StatusBadge';
import { HStepper } from './HStepper';

function TeamColumn({ code, value, onChange, color, disabled }) {
  const f = FLAGS[code] || { name: code };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, minWidth: 0 }}>
      <Flag code={code} size={40} radius={5} style={{ boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1), 0 2px 6px -2px rgba(0,0,0,0.2)' }} />
      <div style={{ textAlign: 'center', minWidth: 0, width: '100%' }}>
        <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 13, color: '#0D1F1B', lineHeight: 1.1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#7d6f55', letterSpacing: '0.12em', marginTop: 2 }}>{code}</div>
      </div>
      <HStepper value={value} onChange={onChange} color={color} disabled={disabled} />
    </div>
  );
}

export function MatchRow({ match, score, onScore, onSave }) {
  const dirty = !score.saved && (score.mh !== null && score.ma !== null);
  const locked = match.status === 'live' || match.status === 'final';

  return (
    <div style={{
      background: '#fff', borderRadius: 18, padding: 14,
      boxShadow: '0 1px 0 rgba(13,31,27,0.06), 0 4px 16px -8px rgba(13,31,27,0.12)',
      border: dirty ? '2px solid #F2B233' : '1px solid rgba(13,31,27,0.06)',
    }}>
      {/* Meta row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#7d6f55' }}>
          <span style={{ background: '#0D1F1B', color: '#F2B233', padding: '2px 6px', borderRadius: 4, fontWeight: 700, letterSpacing: '0.05em' }}>GRUPO {match.group}</span>
          <span>{match.time}</span>
          <span style={{ opacity: 0.6 }}>·</span>
          <span style={{ opacity: 0.7 }}>{match.stadium}</span>
        </div>
        <StatusBadge status={match.status} />
      </div>

      {/* Teams + steppers grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 6, alignItems: 'center' }}>
        <TeamColumn code={match.home} value={score.mh} onChange={v => !locked && onScore(match.id, 'mh', v)} color="#0E5435" disabled={locked} />
        <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 18, color: '#7d6f55', letterSpacing: '0.04em', padding: '0 4px' }}>VS</div>
        <TeamColumn code={match.away} value={score.ma} onChange={v => !locked && onScore(match.id, 'ma', v)} color="#E63946" disabled={locked} />
      </div>

      {/* Save row */}
      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
        {locked ? (
          <div style={{ flex: 1, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#7d6f55' }}>
            Resultado real: <strong style={{ color: '#0D1F1B' }}>{match.mh}–{match.ma}</strong>
          </div>
        ) : (
          <div style={{ flex: 1, fontSize: 11, color: dirty ? '#B7791F' : '#7d6f55' }}>
            {score.saved ? '✓ Guardado · puedes editar hasta el inicio' : dirty ? 'Cambios sin guardar' : 'Ingresa tu pronóstico'}
          </div>
        )}
        <button
          onClick={() => !locked && onSave(match.id)}
          disabled={locked || !dirty}
          style={{
            background: locked ? '#e5dcc7' : dirty ? '#0E5435' : '#cdb89a',
            color: locked ? '#7d6f55' : '#F5EFE0',
            border: 'none', borderRadius: 999, padding: '8px 16px',
            fontFamily: 'DM Sans', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em',
            cursor: locked || !dirty ? 'default' : 'pointer',
          }}
        >
          {locked ? 'CERRADO' : score.saved ? 'GUARDADO' : 'GUARDAR'}
        </button>
      </div>
    </div>
  );
}
