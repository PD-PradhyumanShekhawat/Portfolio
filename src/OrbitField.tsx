import { useEffect, useRef } from 'react'

export function OrbitField({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame = 0
    let raf = 0
    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.6 + 0.15,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        ctx.fillStyle = `rgba(239, 230, 214, ${s.a})`
        ctx.beginPath()
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      const cx = width * 0.72
      const cy = height * 0.42
      const t = frame / 180

      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `${accent}${i === 0 ? '66' : '33'}`
        ctx.lineWidth = i === 0 ? 1.2 : 0.7
        ctx.beginPath()
        ctx.ellipse(cx, cy, 70 + i * 38, 28 + i * 16, -0.45 + i * 0.18, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.fillStyle = accent
      ctx.beginPath()
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2)
      ctx.fill()

      for (let i = 0; i < 3; i++) {
        const rx = 70 + i * 38
        const ry = 28 + i * 16
        const rot = -0.45 + i * 0.18
        const a = t * (0.6 + i * 0.25) + i
        const x = cx + Math.cos(a) * rx * Math.cos(rot) - Math.sin(a) * ry * Math.sin(rot)
        const y = cy + Math.cos(a) * rx * Math.sin(rot) + Math.sin(a) * ry * Math.cos(rot)
        ctx.fillStyle = '#efe6d6'
        ctx.beginPath()
        ctx.arc(x, y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }

      frame += 1
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [accent])

  return <canvas ref={ref} className="orbit-field" aria-hidden="true" />
}
