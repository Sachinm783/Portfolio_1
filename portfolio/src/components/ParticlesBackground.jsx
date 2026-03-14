import { useEffect, useRef } from 'react'
import { initParticles } from '../utils/particles'

export default function ParticlesBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const cleanup = initParticles(canvasRef.current)
    return cleanup
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
