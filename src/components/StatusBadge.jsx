export function StatusBadge({ status }) {
  const map = {
    pending: { label: 'PENDIENTE', bg: '#0D1F1B', fg: '#F5EFE0', dot: '#F2B233' },
    live:    { label: 'EN JUEGO',  bg: '#E63946', fg: '#fff',    dot: '#fff', pulse: true },
    final:   { label: 'FINAL',     bg: '#0E5435', fg: '#F5EFE0', dot: '#F2B233' },
  };
  const s = map[status] || map.pending;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999,
      background: s.bg, color: s.fg, fontFamily: 'JetBrains Mono, monospace',
      fontSize: 10, fontWeight: 700, letterSpacing: '0.08em'
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%', background: s.dot,
        animation: s.pulse ? 'pulse 1.2s infinite' : 'none'
      }} />
      {s.label}
    </span>
  );
}
