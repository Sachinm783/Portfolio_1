import { PERSONAL } from '../data'

export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative', zIndex: 1,
        padding: '32px 40px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '16px', color: 'var(--cyan)', opacity: 0.7,
      }}>
        {PERSONAL.initials}_DEV
      </div>

      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '12px', color: 'var(--text2)', textAlign: 'center',
      }}>
        <span style={{ color: 'var(--cyan)' }}>■</span>
        {' '}{PERSONAL.name} © {new Date().getFullYear()}
        {' '}<span style={{ color: 'var(--text2)', opacity: 0.6 }}>// Built with React + Framer Motion</span>
      </div>

      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '11px', color: 'var(--text2)',
      }}>
        MCA • AI & DS
      </div>
    </footer>
  )
}
