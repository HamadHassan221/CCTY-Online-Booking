import { useEffect, useRef } from 'react'

const STATS = [
  { value: '12K+', label: 'Guests Hosted',    color: 'var(--neon-blue)'   },
  { value: '80+',  label: 'Arcade Games',     color: 'var(--neon-purple)' },
  { value: '12',   label: 'VR Experiences',   color: 'var(--neon-blue)'   },
  { value: '4.9★', label: 'Guest Rating',     color: 'var(--neon-gold)'   },
]

export default function Hero({ onBookNow, onExplore }) {
  const canvasRef = useRef(null)

  /* ── Particle canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animFrame

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    /* Particles */
    const particles = Array.from({ length: 110 }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.28 + 0.05,
      angle: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.009,
      op:    Math.random() * 0.65 + 0.18,
      color: Math.random() > 0.65
        ? '#4fc3f7'
        : Math.random() > 0.50
          ? '#c084fc'
          : '#ffffff',
    }))

    let t = 0
    const draw = () => {
      const { width: W, height: H } = canvas
      ctx.clearRect(0, 0, W, H)

      /* Nebula blobs */
      const nb1 = ctx.createRadialGradient(W * 0.28, H * 0.45, 0, W * 0.28, H * 0.45, W * 0.38)
      nb1.addColorStop(0, `rgba(79,195,247,${0.045 + Math.sin(t * 0.55) * 0.018})`)
      nb1.addColorStop(1, 'transparent')
      ctx.fillStyle = nb1
      ctx.fillRect(0, 0, W, H)

      const nb2 = ctx.createRadialGradient(W * 0.72, H * 0.32, 0, W * 0.72, H * 0.32, W * 0.30)
      nb2.addColorStop(0, `rgba(192,132,252,${0.050 + Math.sin(t * 0.42 + 1.1) * 0.016})`)
      nb2.addColorStop(1, 'transparent')
      ctx.fillStyle = nb2
      ctx.fillRect(0, 0, W, H)

      /* Particles */
      particles.forEach(p => {
        p.angle += p.drift
        p.x     += Math.cos(p.angle) * p.speed
        p.y     -= p.speed * 0.28

        if (p.y < -5)      { p.y = H + 5; p.x = Math.random() * W }
        if (p.x < -5)        p.x = W + 5
        if (p.x > W + 5)     p.x = -5

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle  = p.color
        ctx.globalAlpha = p.op * (0.48 + 0.52 * Math.sin(t + p.x * 0.012))
        ctx.fill()
        ctx.globalAlpha = 1
      })

      t += 0.008
      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      id="home"
      style={{
        position:   'relative',
        minHeight:  'calc(100vh - var(--nav-h))',
        display:    'flex',
        alignItems: 'center',
        overflow:   'hidden',
        background: `
          radial-gradient(ellipse at 28% 52%, rgba(79,195,247,0.045) 0%, transparent 62%),
          radial-gradient(ellipse at 72% 28%, rgba(192,132,252,0.055) 0%, transparent 58%),
          var(--bg-deep)
        `,
        padding: '80px 0 60px',
      }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset:    0,
          width:    '100%',
          height:   '100%',
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset:    0,
          backgroundImage: `
            linear-gradient(rgba(79,195,247,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79,195,247,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '62px 62px',
        }}
      />

      {/* Animated scanline */}
      <div
        style={{
          position:   'absolute',
          left:       0,
          right:      0,
          height:     2,
          background: 'linear-gradient(90deg, transparent, rgba(79,195,247,0.14), transparent)',
          animation:  'scanline 9s linear infinite',
          zIndex:     1,
        }}
      />

      {/* ── Hero content ── */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 740 }}>

          {/* Label */}
          <div
            className="anim-fade-up delay-200"
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.66rem',
              color:         'var(--neon-blue)',
              letterSpacing: '0.30em',
              textTransform: 'uppercase',
              marginBottom:  22,
            }}
          >
            ◈ Cairo's Premier Gaming Destination
          </div>

          {/* Title */}
          <h1
            className="anim-fade-up delay-300"
            style={{
              fontFamily:    'var(--font-display)',
              fontWeight:    900,
              fontSize:      'clamp(2.6rem, 7vw, 5.4rem)',
              lineHeight:    1.04,
              marginBottom:  20,
            }}
          >
            <span
              style={{
                display:    'block',
                background: 'linear-gradient(135deg, #ffffff 0%, var(--neon-blue) 42%, var(--neon-purple) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip: 'text',
              }}
            >
              ENTER THE
            </span>
            <span
              style={{
                display:    'block',
                background: 'linear-gradient(135deg, var(--neon-purple) 0%, var(--neon-blue) 55%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip: 'text',
              }}
            >
              COSMOS.
            </span>
          </h1>

          {/* Description */}
          <p
            className="anim-fade-up delay-400"
            style={{
              fontFamily:   'var(--font-body)',
              fontSize:     'clamp(1rem, 2vw, 1.22rem)',
              color:        'rgba(226, 232, 240, 0.60)',
              lineHeight:   1.75,
              maxWidth:     520,
              marginBottom: 44,
            }}
          >
            A luxury arcade experience unlike anything in Egypt. Premium VR,
            immersive gameplay, and exclusive packages designed for those who
            expect more.
          </p>

          {/* CTA buttons */}
          <div
            className="anim-fade-up delay-500"
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
          >
            <button className="btn-neon" onClick={onBookNow} style={{ fontSize: '0.78rem' }}>
              ✦ Book Your Experience
            </button>
            <button className="btn-outline" onClick={onExplore}>
              Explore Packages →
            </button>
          </div>

          {/* Stats strip */}
          <div
            className="anim-fade-up delay-700"
            style={{
              display:    'flex',
              gap:        40,
              flexWrap:   'wrap',
              marginTop:  68,
              paddingTop: 40,
              borderTop:  '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {STATS.map((s, i) => (
              <div key={i}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize:   '1.65rem',
                    color:      s.color,
                    textShadow: `0 0 18px ${s.color}55`,
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily:    'var(--font-body)',
                    fontSize:      '0.80rem',
                    color:         'rgba(255,255,255,0.35)',
                    marginTop:     5,
                    letterSpacing: '0.04em',
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Floating badge ── */}
      <div
        className="anim-fade-in delay-800"
        style={{
          position:  'absolute',
          right:     '6%',
          top:       '50%',
          transform: 'translateY(-50%)',
          animation: 'floatHero 5.5s ease-in-out infinite',
          zIndex:    2,
        }}
      >
        <div
          style={{
            width:          168,
            height:         168,
            borderRadius:   '50%',
            background:     'rgba(8, 12, 40, 0.82)',
            border:         '1px solid rgba(79, 195, 247, 0.22)',
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
            backdropFilter: 'blur(18px)',
            boxShadow:      '0 0 60px rgba(79,195,247,0.10), inset 0 0 40px rgba(79,195,247,0.03)',
          }}
        >
          <span style={{ fontSize: '2.4rem', marginBottom: 8 }}>🎮</span>
          <span
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      '0.60rem',
              color:         'var(--neon-blue)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              textAlign:     'center',
              lineHeight:    1.7,
            }}
          >
            OPEN<br />NOW
          </span>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        style={{
          position:       'absolute',
          bottom:         36,
          left:           '50%',
          transform:      'translateX(-50%)',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          gap:            8,
          animation:      'floatSubtle 2.2s ease-in-out infinite',
          zIndex:         2,
          opacity:        0.55,
        }}
      >
        <span
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.52rem',
            color:         'rgba(255,255,255,0.35)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width:      1,
            height:     38,
            background: 'linear-gradient(to bottom, var(--neon-blue), transparent)',
          }}
        />
      </div>

      {/* Local keyframes */}
      <style>{`
        @keyframes scanline {
          0%   { top: -3%; }
          100% { top: 104%; }
        }
        @keyframes floatHero {
          0%,  100% { transform: translateY(-50%); }
          50%        { transform: translateY(calc(-50% - 16px)); }
        }
        @keyframes floatSubtle {
          0%,  100% { transform: translateX(-50%) translateY(0); }
          50%        { transform: translateX(-50%) translateY(-6px); }
        }
        @media (max-width: 900px) {
          .hero-badge { display: none; }
        }
      `}</style>
    </section>
  )
}