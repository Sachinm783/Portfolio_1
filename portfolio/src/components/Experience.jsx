import { motion } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'
import { EXPERIENCE } from '../data'
import SectionHeader from './SectionHeader'

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="experience"
      style={{
        position: 'relative', zIndex: 1,
        padding: '80px 40px',
        background: 'rgba(10,22,40,0.5)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Journey" title="Work" accent="Experience" />

        <div
          ref={ref}
          style={{
            position: 'relative',
            paddingLeft: '40px',
            maxWidth: '700px',
          }}
        >
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: '1px',
            background: 'linear-gradient(180deg, var(--cyan), var(--purple), transparent)',
          }} />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              style={{ position: 'relative', marginBottom: '48px' }}
            >
              {/* Dot */}
              <div style={{
                position: 'absolute', left: '-44px', top: '4px',
                width: '10px', height: '10px',
                background: 'var(--cyan)', borderRadius: '50%',
                boxShadow: '0 0 15px var(--cyan)',
              }} />

              <div style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '11px', color: 'var(--cyan)',
                letterSpacing: '2px', marginBottom: '8px',
              }}>
                // {exp.date}
              </div>

              <div style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: '18px', fontWeight: 700,
                color: 'var(--text)', marginBottom: '4px',
              }}>
                {exp.role}
              </div>

              <div style={{
                fontSize: '15px', color: 'var(--purple)',
                marginBottom: '12px', fontWeight: 600,
              }}>
                {exp.company}
              </div>

              <div style={{ color: 'var(--text2)', fontSize: '14px', lineHeight: 1.8 }}
                dangerouslySetInnerHTML={{
                  __html: exp.description.replace(
                    `"${exp.highlight}"`,
                    `<strong style="color:var(--cyan)">"${exp.highlight}"</strong>`
                  ),
                }}
              />

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '16px' }}>
                {exp.tech.map(t => (
                  <span key={t} style={{
                    padding: '3px 10px',
                    border: '1px solid var(--border)',
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: '11px', color: 'var(--cyan)',
                    background: 'rgba(0,245,255,0.05)', borderRadius: '2px',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
