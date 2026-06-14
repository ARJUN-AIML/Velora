import { useEffect, useRef } from 'react'

const NODE_COUNT = 38
const MAX_DIST = 160

function rand(min, max) { return Math.random() * (max - min) + min }

export default function NeuralBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf

    // Respect prefers-reduced-motion — freeze nodes if user opted out of motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: rand(0, canvas.width || window.innerWidth),
      y: rand(0, canvas.height || window.innerHeight),
      vx: reducedMotion ? 0 : rand(-0.25, 0.25),
      vy: reducedMotion ? 0 : rand(-0.25, 0.25),
      r: rand(1.5, 3.5),
      pulse: rand(0, Math.PI * 2),
    }))

    const draw = () => {
      const W = canvas.width
      const H = canvas.height
      ctx.clearRect(0, 0, W, H)

      nodes.forEach(n => {
        if (!reducedMotion) {
          n.x += n.vx
          n.y += n.vy
          n.pulse += 0.018
          if (n.x < 0 || n.x > W) n.vx *= -1
          if (n.y < 0 || n.y > H) n.vy *= -1
        }
      })

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < MAX_DIST) {
            const a = (1 - d / MAX_DIST) * 0.18
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(99,102,241,${a})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      nodes.forEach(n => {
        const glow = reducedMotion ? 0.6 : (Math.sin(n.pulse) * 0.4 + 0.6)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(139,92,246,${glow * 0.7})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 2.8, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(99,102,241,${glow * 0.15})`
        ctx.lineWidth = 0.8
        ctx.stroke()
      })

      // If reduced-motion: draw once, stop loop
      if (!reducedMotion) {
        raf = requestAnimationFrame(draw)
      }
    }

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      if (reducedMotion) draw()
    }
    resize()
    window.addEventListener('resize', resize)

    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.55,
      }}
    />
  )
}
