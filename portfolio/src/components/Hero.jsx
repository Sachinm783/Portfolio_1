import { motion } from 'framer-motion'
import { PERSONAL } from '../data'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 40px 60px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: '900px', width: '100%', textAlign: 'center' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            border: '1px solid var(--border2)',
            borderRadius: '20px',
            background: 'var(--glass)',
            marginBottom: '24px',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '12px',
            color: 'var(--cyan)',
          }}
        >
          <span className="animate-pulse-dot" style={{
            width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'inline-block',
          }} />
          {PERSONAL.status}
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 'clamp(36px, 7vw, 80px)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: '8px',
          }}
        >
          <span style={{
            display: 'block',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: 'clamp(14px, 2vw, 20px)',
            color: 'var(--text2)',
            marginBottom: '8px',
            letterSpacing: '3px',
          }}>
            // Hello, World! I am
          </span>
          <span style={{
            color: 'var(--cyan)',
            textShadow: '0 0 40px var(--cyan), 0 0 80px rgba(0,245,255,0.3)',
          }}>
            {PERSONAL.name}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: 'clamp(16px, 2.5vw, 22px)',
            color: 'var(--text2)',
            marginBottom: '16px',
            fontWeight: 500,
            letterSpacing: '1px',
          }}
        >
          {PERSONAL.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            fontSize: 'clamp(14px, 2vw, 18px)',
            color: 'var(--text2)',
            maxWidth: '600px',
            margin: '0 auto 36px',
            opacity: 0.8,
            fontWeight: 300,
          }}
        >
          {PERSONAL.tagline}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="#projects"
            className="btn-clip"
            style={{
              padding: '12px 32px',
              background: 'transparent',
              border: '1px solid var(--cyan)',
              color: 'var(--cyan)',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '15px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--cyan)'
              e.target.style.color = 'var(--bg)'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent'
              e.target.style.color = 'var(--cyan)'
            }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="btn-clip"
            style={{
              padding: '12px 32px',
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text2)',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '15px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.target.style.borderColor = 'var(--purple)'
              e.target.style.color = 'var(--purple)'
            }}
            onMouseLeave={e => {
              e.target.style.borderColor = 'var(--border)'
              e.target.style.color = 'var(--text2)'
            }}
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        color: 'var(--text2)',
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '11px',
        letterSpacing: '2px',
      }}>
        <span>SCROLL</span>
        <div className="animate-scroll" style={{
          width: '1px',
          height: '50px',
          background: 'linear-gradient(180deg, var(--cyan), transparent)',
        }} />
      </div>
    </section>
  )
}
