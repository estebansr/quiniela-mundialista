import { FLAGS } from '../data/flags';

export function Flag({ code, size = 28, radius = 4, style = {} }) {
  const f = FLAGS[code] || { bg: '#888' };
  const w = size * 1.5;
  const h = size;
  return (
    <div style={{
      width: w, height: h, borderRadius: radius, background: f.bg,
      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08)', position: 'relative', overflow: 'hidden',
      flexShrink: 0, ...style
    }}>
      {f.circle && !f.diamond && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: h * 0.55, height: h * 0.55, borderRadius: '50%', background: f.circle,
        }} />
      )}
      {f.diamond && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%) rotate(45deg)',
          width: w * 0.55, height: w * 0.55 * (h / w), background: f.diamond,
        }}>
          {f.circle && (
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%) rotate(-45deg)',
              width: h * 0.35, height: h * 0.35, borderRadius: '50%', background: f.circle,
            }} />
          )}
        </div>
      )}
      {f.cross && (
        <>
          <div style={{ position: 'absolute', top: '40%', left: 0, width: '100%', height: '20%', background: f.cross }} />
          <div style={{ position: 'absolute', top: 0, left: '40%', width: '20%', height: '100%', background: f.cross }} />
        </>
      )}
      {f.corner && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '53%', background: f.corner }} />
      )}
      {f.star && code === 'MAR' && (
        <svg viewBox="0 0 100 100" style={{ position: 'absolute', top: '25%', left: '33%', width: '33%', height: '50%' }}>
          <polygon fill="none" stroke={f.star} strokeWidth="6" points="50,5 61,38 95,38 67,58 78,90 50,70 22,90 33,58 5,38 39,38" />
        </svg>
      )}
      {f.sun && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: h * 0.45, height: h * 0.45, borderRadius: '50%', background: '#FCBF49',
          boxShadow: '0 0 0 1px #C99012'
        }} />
      )}
    </div>
  );
}
