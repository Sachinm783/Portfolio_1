export default function SectionHeader({ label, title, accent }) {
  return (
    <div style={{ marginBottom: '60px', textAlign: 'center' }}>
      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '12px',
        color: 'var(--cyan)',
        letterSpacing: '4px',
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '16px',
      }}>
        <span style={{
          height: '1px', width: '60px', display: 'inline-block',
          background: 'linear-gradient(90deg, transparent, var(--cyan))',
          marginRight: '12px',
        }} />
        {label}
        <span style={{
          height: '1px', width: '60px', display: 'inline-block',
          background: 'linear-gradient(270deg, transparent, var(--cyan))',
          marginLeft: '12px',
        }} />
      </div>
      <h2 style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 'clamp(28px, 4vw, 42px)',
        fontWeight: 700,
        color: 'var(--text)',
      }}>
        {title}{' '}
        <span style={{ color: 'var(--cyan)' }}>{accent}</span>
      </h2>
    </div>
  )
}
