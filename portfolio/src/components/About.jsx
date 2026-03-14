import { motion } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'
import { ABOUT, PERSONAL } from '../data'
import SectionHeader from './SectionHeader'

export default function About() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="about" style={{ position: 'relative', zIndex: 1, padding: '80px 40px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Who I Am" title="About" accent="Me" />

        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '60px',
            alignItems: 'center',
          }}
        >
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative' }}>
              <div
                className="avatar-hex animate-float"
                style={{
                  width: '220px',
                  height: '220px',
                  background: 'var(--glass2)',
                  border: '1px solid var(--border2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Orbitron', monospace",
                  fontSize: '60px',
                  fontWeight: 900,
                  color: 'var(--cyan)',
                  textShadow: '0 0 30px var(--cyan)',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                {PERSONAL.initials}
              </div>
              {/* Ring behind */}
              <div
                className="avatar-hex"
                style={{
                  position: 'absolute',
                  inset: '-8px',
                  background: 'linear-gradient(135deg, var(--cyan), var(--purple))',
                  zIndex: 0,
                  opacity: 0.3,
                }}
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {ABOUT.paragraphs.map((p, i) => (
              <p
                key={i}
                style={{ color: 'var(--text2)', fontSize: '16px', marginBottom: '16px', lineHeight: 1.8 }}
                dangerouslySetInnerHTML={{
                  __html: p
                    .replace(/<cyan>(.*?)<\/cyan>/g, '<strong style="color:var(--cyan)">$1</strong>')
                    .replace(/<purple>(.*?)<\/purple>/g, '<strong style="color:var(--purple)">$1</strong>'),
                }}
              />
            ))}

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '32px' }}>
              {ABOUT.stats.map(s => (
                <div
                  key={s.label}
                  className="stat-clip"
                  style={{
                    background: 'var(--glass)',
                    border: '1px solid var(--border)',
                    padding: '20px',
                    textAlign: 'center',
                  }}
                >
                  <span style={{
                    fontFamily: "'Orbitron', monospace",
                    fontSize: '28px',
                    fontWeight: 700,
                    color: 'var(--cyan)',
                    display: 'block',
                  }}>
                    {s.num}
                  </span>
                  <span style={{
                    fontSize: '12px',
                    color: 'var(--text2)',
                    fontFamily: "'Share Tech Mono', monospace",
                    letterSpacing: '1px',
                  }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
