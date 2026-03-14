import { useEffect, useRef, useState } from 'react'
import { LOADING_LINES, PERSONAL } from '../data'

export default function LoadingScreen({ onComplete }) {
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [showName, setShowName] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const [fading, setFading] = useState(false)
  const indexRef = useRef(0)

  useEffect(() => {
    const timer = setTimeout(() => addLine(), 600)
    return () => clearTimeout(timer)
  }, [])

  function addLine() {
    const i = indexRef.current
    if (i >= LOADING_LINES.length) {
      setTimeout(() => {
        setShowName(true)
        setTimeout(() => setShowTags(true), 300)
        setTimeout(() => {
          setFading(true)
          setTimeout(onComplete, 800)
        }, 1400)
      }, 300)
      return
    }
    indexRef.current = i + 1
    setLines(prev => [...prev, LOADING_LINES[i]])
    setProgress(((i + 1) / LOADING_LINES.length) * 100)
    setTimeout(addLine, i === LOADING_LINES.length - 1 ? 300 : 380)
  }

  const tags = ['Full Stack MERN', 'Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'Python Developer']

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg)',
        zIndex: 9000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.8s ease',
      }}
    >
      {/* Terminal */}
      <div style={{
        width: 'min(700px, 90vw)',
        background: '#030d1a',
        border: '1px solid var(--border2)',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 0 60px rgba(0,245,255,0.15)',
      }}>
        {/* Header */}
        <div style={{
          background: '#0a1628',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          borderBottom: '1px solid var(--border)',
        }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56', display: 'inline-block' }} />
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f', display: 'inline-block' }} />
          <span style={{ marginLeft: 'auto', fontFamily: "'Share Tech Mono', monospace", fontSize: '12px', color: 'var(--text2)' }}>
            ~/portfolio/init.sh
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', minHeight: '280px', fontFamily: "'Share Tech Mono', monospace", fontSize: '13px' }}>
          {lines.map((line, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginBottom: '6px',
                animation: 'none',
              }}
            >
              <span style={{ color: 'var(--green)', flexShrink: 0 }}>$</span>
              <span style={{ color: line.color }}>{line.text}</span>
            </div>
          ))}
          {lines.length < LOADING_LINES.length && (
            <span className="animate-blink" style={{
              display: 'inline-block',
              width: '8px',
              height: '14px',
              background: 'var(--cyan)',
              marginLeft: '2px',
              verticalAlign: 'middle',
            }} />
          )}
        </div>

        {/* Progress */}
        <div style={{ height: '3px', background: 'rgba(0,245,255,0.1)' }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--cyan), var(--purple))',
            width: `${progress}%`,
            transition: 'width 0.3s ease',
          }} />
        </div>
      </div>

      {/* Name */}
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 'clamp(28px, 5vw, 56px)',
        fontWeight: 900,
        textAlign: 'center',
        marginTop: '32px',
        opacity: showName ? 1 : 0,
        transform: showName ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.8s ease',
      }}>
        <span style={{ color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan), 0 0 60px rgba(0,245,255,0.5)' }}>
          {PERSONAL.firstName}
        </span>{' '}
        <span style={{ color: 'var(--text)' }}>{PERSONAL.lastName}</span>
      </div>

      {/* Tags */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        justifyContent: 'center',
        marginTop: '16px',
        opacity: showTags ? 1 : 0,
        transform: showTags ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.8s ease',
      }}>
        {tags.map(tag => (
          <span key={tag} style={{
            padding: '4px 12px',
            border: '1px solid var(--border)',
            borderRadius: '2px',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '11px',
            color: 'var(--text2)',
          }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
