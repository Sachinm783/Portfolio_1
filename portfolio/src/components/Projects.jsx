import { motion } from 'framer-motion'
import { useState } from 'react'
import { PROJECTS } from '../data'
import useScrollAnimation from '../hooks/useScrollAnimation'
import SectionHeader from './SectionHeader'

function ProjectCard({ project, index, isVisible }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--glass)',
        border: `1px solid ${hovered ? 'var(--border2)' : 'var(--border)'}`,
        borderTop: `2px solid ${project.accentColor}`,
        padding: '28px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,245,255,0.1)`
          : 'none',
      }}
    >
      {/* Corner decorators */}
      <div className="corner-tl" style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', opacity: 0.5, borderColor: project.accentColor }} />
      <div className="corner-br" style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', opacity: 0.5, borderColor: project.accentColor }} />

      {/* Hover overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(0,245,255,0.03), rgba(191,0,255,0.03))',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
      }} />

      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '11px', color: 'var(--text2)',
        letterSpacing: '2px', marginBottom: '12px', opacity: 0.6,
      }}>
        {project.category}
      </div>

      <h3 style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: '16px', fontWeight: 700,
        color: 'var(--text)', marginBottom: '12px', lineHeight: 1.4,
      }}>
        {project.title}
      </h3>

      <p style={{ color: 'var(--text2)', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
        {project.description}
      </p>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
        {project.tech.map(t => (
          <span key={t} style={{
            padding: '3px 10px',
            border: '1px solid var(--border)',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '11px', color: 'var(--cyan)',
            background: 'rgba(0,245,255,0.05)',
            borderRadius: '2px',
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {[
          { label: '🔗 GitHub', href: project.github, type: 'github' },
        ].map(btn => (
          <a
            key={btn.type}
            href={btn.href}
            target="_blank"
            rel="noreferrer"
            style={{
              padding: '7px 16px',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '12px', fontWeight: 600,
              letterSpacing: '1px', textTransform: 'uppercase',
              textDecoration: 'none', cursor: 'pointer',
              border: '1px solid var(--border)',
              color: 'var(--text2)', background: 'transparent',
              transition: 'all 0.3s',
              display: 'inline-flex', alignItems: 'center', gap: '6px',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--cyan)'
              e.currentTarget.style.color = 'var(--cyan)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text2)'
            }}
          >
            {btn.label}
          </a>
        ))}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="projects" style={{ position: 'relative', zIndex: 1, padding: '80px 40px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Work" title="Featured" accent="Projects" />

        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
