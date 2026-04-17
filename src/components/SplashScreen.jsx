import { useEffect, useRef, useState } from 'react'

export default function SplashScreen({ onComplete }) {
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState('initial') // initial → visible → exit

  /* ── Canvas particle field ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animFrame

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    /* Build particles */
    const particles = Array.from({ length: 220 }, () => ({
      x:     Math.random() * window.innerWidth,
      y:     Math.random() * window.innerHeight,
      r:     Math.random() * 1.8 + 0.3,
      vx:    (Math.random() - 0.5) * 0.28,
      vy:    (Math.random() - 0.5) * 0.22,
      op:    Math.random() * 0.72 + 0.18,
      color: Math.random() > 0.62
        ? '#4fc3f7'
        : Math.random() > 0.45
          ? '#c084fc'
          : '#e2e8f0',
      pulse: Math.random() * Math.PI * 2,
    }))

    let t = 0
    const draw = () => {
      const { width: W, height: H } = canvas

      /* Trailing fade */
      ctx.fillStyle = 'rgba(3, 4, 13, 0.14)'
      ctx.fillRect(0, 0, W, H)

      /* Central nebula glow */
      const g1 = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 320)
      g1.addColorStop(0, `rgba(79,195,247,${0.055 + Math.sin(t) * 0.018})`)
      g1.addColorStop(0.5, `rgba(192,132,252,${0.035 + Math.sin(t + 1.2) * 0.012})`)
      g1.addColorStop(1, 'transparent')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, W, H)

      /* Secondary offset glow */
      const g2 = ctx.createRadialGradient(W * 0.68, H * 0.38, 0, W * 0.68, H * 0.38, 200)
      g2.addColorStop(0, `rgba(192,132,252,${0.04 + Math.sin(t * 0.7) * 0.015})`)
      g2.addColorStop(1, 'transparent')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, W, H)

      /* Particles */
      particles.forEach(p => {
        p.pulse += 0.038
        p.x += p.vx
        p.y += p.vy

        if (p.x < -4) p.x = W + 4
        if (p.x > W + 4) p.x = -4
        if (p.y < -4) p.y = H + 4
        if (p.y > H + 4) p.y = -4

        const radius = p.r * (0.82 + 0.18 * Math.sin(p.pulse))
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.op * (0.52 + 0.48 * Math.sin(p.pulse))
        ctx.fill()

        /* Inner bright core for larger particles */
        if (p.r > 1.3) {
          ctx.shadowBlur = 6
          ctx.shadowColor = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, radius * 0.38, 0, Math.PI * 2)
          ctx.globalAlpha = 0.85
          ctx.fill()
          ctx.shadowBlur = 0
        }
        ctx.globalAlpha = 1
      })

      t += 0.018
      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  /* ── Phase timing ── */
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('visible'), 80)
    const t2 = setTimeout(() => setPhase('exit'), 2900)
    const t3 = setTimeout(onComplete, 3550)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  const isVisible = phase === 'visible'
  const isExit    = phase === 'exit'

  return (
    <div
      style={{
        position:       'fixed',
        inset:          0,
        zIndex:         9999,
        background:     '#03040d',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        flexDirection:  'column',
        transition:     'opacity 0.65s ease, transform 0.65s ease',
        opacity:        isExit ? 0 : 1,
        transform:      isExit ? 'scale(1.04)' : 'scale(1)',
        pointerEvents:  isExit ? 'none' : 'all',
      }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', userSelect: 'none' }}>

        {/* Logo ring */}
        <div
          style={{
            width:          80,
            height:         80,
            borderRadius:   '50%',
            background:     'rgba(79, 195, 247, 0.08)',
            border:         '1px solid rgba(79, 195, 247, 0.28)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            fontSize:       '2.1rem',
            margin:         '0 auto 30px',
            boxShadow:      '0 0 44px rgba(79, 195, 247, 0.20)',
            opacity:        isVisible ? 1 : 0,
            transform:      isVisible ? 'scale(1)' : 'scale(0.6)',
            transition:     'opacity 0.7s ease, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          🌌
        </div>

        {/* Main title */}
        <div
          style={{
            fontFamily:  'Orbitron, monospace',
            fontWeight:  900,
            fontSize:    'clamp(2.2rem, 8vw, 4rem)',
            letterSpacing: '0.10em',
            background:  'linear-gradient(135deg, #fff 0%, #4fc3f7 40%, #c084fc 80%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 10,
            opacity:     isVisible ? 1 : 0,
            transform:   isVisible ? 'translateY(0)' : 'translateY(32px)',
            transition:  'opacity 0.75s ease 0.15s, transform 0.75s ease 0.15s',
          }}
        >
          COSMO CITY
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily:    'Space Mono, monospace',
            fontSize:      '0.65rem',
            letterSpacing: '0.30em',
            textTransform: 'uppercase',
            color:         'rgba(255, 255, 255, 0.32)',
            marginBottom:  48,
            opacity:       isVisible ? 1 : 0,
            transform:     isVisible ? 'translateY(0)' : 'translateY(18px)',
            transition:    'opacity 0.65s ease 0.35s, transform 0.65s ease 0.35s',
          }}
        >
          Cairo's Premier Gaming Destination
        </div>

        {/* Progress bar */}
        <div
          style={{
            width:        200,
            height:       2,
            background:   'rgba(255, 255, 255, 0.07)',
            borderRadius: 2,
            overflow:     'hidden',
            margin:       '0 auto',
            opacity:      isVisible ? 1 : 0,
            transition:   'opacity 0.5s ease 0.5s',
          }}
        >
          <div
            style={{
              height:     '100%',
              background: 'linear-gradient(90deg, #4fc3f7, #c084fc)',
              borderRadius: 2,
              boxShadow:  '0 0 8px rgba(79, 195, 247, 0.65)',
              width:      isVisible ? '100%' : '0%',
              transition: 'width 2.3s ease 0.5s',
            }}
          />
        </div>
      </div>
    </div>
  )
}