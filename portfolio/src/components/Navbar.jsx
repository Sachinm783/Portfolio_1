import { useState } from 'react'
import { PERSONAL } from '../data'

const NAV_ITEMS = ['about', 'skills', 'projects', 'experience', 'research', 'contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: '16px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(2,8,16,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
    }}>
      {/* Logo */}
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '20px',
        fontWeight: 700,
        color: 'var(--cyan)',
        textShadow: '0 0 20px var(--cyan)',
        letterSpacing: '2px',
      }}>
        {PERSONAL.initials}_DEV
      </div>

      {/* Desktop Links */}
      <ul style={{ display: 'flex', gap: '28px', listStyle: 'none', margin: 0 }}
        className="desktop-nav">
        {NAV_ITEMS.map(item => (
          <li key={item}>
            <a
              href={`#${item}`}
              style={{
                color: 'var(--text2)',
                textDecoration: 'none',
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '13px',
                letterSpacing: '1px',
                textTransform: 'capitalize',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => { e.target.style.color = 'var(--cyan)' }}
              onMouseLeave={e => { e.target.style.color = 'var(--text2)' }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMenuOpen(o => !o)}
        style={{
          display: 'none',
          background: 'none',
          border: '1px solid var(--border)',
          color: 'var(--cyan)',
          padding: '6px 10px',
          cursor: 'pointer',
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: '14px',
        }}
        className="hamburger"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'rgba(2,8,16,0.97)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 40px',
        }}>
          {NAV_ITEMS.map(item => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                color: 'var(--text2)',
                textDecoration: 'none',
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '14px',
                padding: '10px 0',
                borderBottom: '1px solid var(--border)',
                textTransform: 'capitalize',
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
