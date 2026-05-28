export function HStepper({ value, onChange, color, disabled }) {
  const v = value ?? 0;

  const Btn = ({ sign, onClick, isDisabled }) => (
    <button
      disabled={disabled || isDisabled}
      onClick={onClick}
      aria-label={sign === '+' ? 'más' : 'menos'}
      style={{
        width: 30, height: 30, borderRadius: 8, border: 'none',
        background: (disabled || isDisabled) ? '#e5dcc7' : color,
        color: (disabled || isDisabled) ? '#a89977' : '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: (disabled || isDisabled) ? 'default' : 'pointer',
        boxShadow: (disabled || isDisabled) ? 'none' : '0 1px 0 rgba(0,0,0,0.12)',
        flexShrink: 0,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24">
        <path d={sign === '+' ? 'M12 5v14M5 12h14' : 'M5 12h14'} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </button>
  );

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, opacity: disabled ? 0.5 : 1 }}>
      <Btn sign="-" onClick={() => onChange(Math.max(0, v - 1))} isDisabled={v <= 0} />
      <div style={{
        width: 42, height: 42, borderRadius: 10, background: '#fff',
        boxShadow: `inset 0 0 0 2px ${disabled ? '#cdb89a' : color}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 26,
        color: disabled ? '#7d6f55' : color, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
      }}>
        {value === null || value === undefined
          ? <span style={{ color: '#cdb89a', fontSize: 18 }}>·</span>
          : v}
      </div>
      <Btn sign="+" onClick={() => onChange(v + 1)} isDisabled={false} />
    </div>
  );
}
