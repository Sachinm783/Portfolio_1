/**
 * Initialises and runs a canvas-based particle network animation.
 * Returns a cleanup function to cancel the animation loop.
 *
 * @param {HTMLCanvasElement} canvas
 * @returns {() => void} cleanup
 */
export function initParticles(canvas) {
  const ctx = canvas.getContext('2d')
  let W, H, animId
  const particles = []

  function resize() {
    W = canvas.width = window.innerWidth
    H = canvas.height = window.innerHeight
  }

  class Particle {
    constructor() { this.reset() }
    reset() {
      this.x = Math.random() * W
      this.y = Math.random() * H
      this.vx = (Math.random() - 0.5) * 0.3
      this.vy = (Math.random() - 0.5) * 0.3
      this.r = Math.random() * 1.5 + 0.5
      this.alpha = Math.random() * 0.5 + 0.1
      this.color = Math.random() > 0.5 ? '0,245,255' : '191,0,255'
    }
    update() {
      this.x += this.vx
      this.y += this.vy
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset()
    }
    draw() {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`
      ctx.fill()
    }
  }

  function connect() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y)
        if (d < 120) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(0,245,255,${0.06 * (1 - d / 120)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H)
    particles.forEach(p => { p.update(); p.draw() })
    connect()
    animId = requestAnimationFrame(loop)
  }

  resize()
  window.addEventListener('resize', resize)
  for (let i = 0; i < 80; i++) particles.push(new Particle())
  loop()

  return () => {
    cancelAnimationFrame(animId)
    window.removeEventListener('resize', resize)
  }
}
