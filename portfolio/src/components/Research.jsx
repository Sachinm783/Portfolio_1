import { useState } from 'react'
import { motion } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'
import { RESEARCH } from '../data'
import SectionHeader from './SectionHeader'

function ResearchCard({ item, index, isVisible }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--glass)',
        border: `1px solid ${hovered ? 'rgba(191,0,255,0.4)' : 'var(--border)'}`,
        padding: '28px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s',
        boxShadow: hovered ? '0 0 30px rgba(191,0,255,0.1)' : 'none',
      }}
    >
      {/* Top accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: 'linear-gradient(90deg, var(--purple), var(--cyan))',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      <div style={{
        width: '40px', height: '40px',
        border: '1px solid rgba(191,0,255,0.4)',
        borderRadius: '4px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '18px', marginBottom: '16px',
        background: 'rgba(191,0,255,0.08)',
      }}>
        {item.icon}
      </div>

      <h3 style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '14px', fontWeight: 700,
        color: 'var(--text)', marginBottom: '10px', lineHeight: 1.4,
      }}>
        {item.title}
      </h3>

      <p style={{ color: 'var(--text2)', fontSize: '13px', lineHeight: 1.7 }}>
        {item.description}
      </p>
    </motion.div>
  )
}

export default function Research() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="research" style={{ position: 'relative', zIndex: 1, padding: '80px 40px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Academia" title="Research" accent="Work" />

        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {RESEARCH.map((item, i) => (
            <ResearchCard key={item.title} item={item} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
