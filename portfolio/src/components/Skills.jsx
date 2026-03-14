import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'
import { SKILLS } from '../data'
import SectionHeader from './SectionHeader'

function SkillBar({ name, pct, delay, animate }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        marginBottom: '6px', fontSize: '13px',
        fontFamily: "'Share Tech Mono', monospace",
      }}>
        <span style={{ color: 'var(--text)' }}>{name}</span>
        <span style={{ color: 'var(--cyan)', fontSize: '11px' }}>{pct}%</span>
      </div>
      <div style={{ height: '3px', background: 'rgba(0,245,255,0.1)', borderRadius: '1px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          background: 'linear-gradient(90deg, var(--cyan), var(--purple))',
          borderRadius: '1px',
          width: `${pct}%`,
          transform: animate ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: `transform 1s ease ${delay}s`,
        }} />
      </div>
    </div>
  )
}

function SkillCard({ category, icon, items, isVisible, cardIndex }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: cardIndex * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--glass)',
        border: `1px solid ${hovered ? 'var(--border2)' : 'var(--border)'}`,
        padding: '28px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: hovered ? '0 0 30px rgba(0,245,255,0.08)' : 'none',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: 'linear-gradient(90deg, var(--cyan), var(--purple))',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '13px', fontWeight: 700,
        color: 'var(--cyan)', marginBottom: '20px',
        letterSpacing: '2px',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <span style={{
          width: '20px', height: '20px',
          border: '1px solid var(--cyan)', borderRadius: '2px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px',
        }}>
          {icon}
        </span>
        {category}
      </div>

      {items.map((item, i) => (
        <SkillBar
          key={item.name}
          name={item.name}
          pct={item.pct}
          delay={i * 0.1}
          animate={isVisible}
        />
      ))}
    </motion.div>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="skills"
      style={{
        position: 'relative', zIndex: 1,
        padding: '80px 40px',
        background: 'rgba(10,22,40,0.5)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Capabilities" title="Tech" accent="Stack" />

        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
          }}
        >
          {SKILLS.map((cat, i) => (
            <SkillCard
              key={cat.category}
              {...cat}
              isVisible={isVisible}
              cardIndex={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
