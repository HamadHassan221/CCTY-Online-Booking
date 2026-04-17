import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Home',        href: '#home'        },
  { label: 'Packages',    href: '#packages'    },
  { label: 'Birthday',    href: '#birthday'    },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Contact',     href: '#contact'     },
]

export default function Navbar({ onBookNow, onToggleSidebar }) {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [hoveredLink, setHoveredLink] = useState(null)

  /* Detect scroll for background blur */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        style={{
          position:       'fixed',
          top:            0,
          left:           0,
          right:          0,
          height:         'var(--nav-h)',
          zIndex:         100,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '0 32px',
          background:     scrolled
            ? 'rgba(3, 4, 13, 0.94)'
            : 'transparent',
          backdropFilter:         scrolled ? 'blur(22px)' : 'none',
          WebkitBackdropFilter:   scrolled ? 'blur(22px)' : 'none',
          borderBottom:   scrolled
            ? '1px solid rgba(79, 195, 247, 0.10)'
            : 'none',
          transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        }}
      >
        {/* Left — sidebar toggle + logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>

          {/* Hamburger / sidebar toggle */}
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            style={{
              background: 'none',
              border:     'none',
              cursor:     'pointer',
              padding:    8,
              borderRadius: 8,
              display:    'flex',
              flexDirection: 'column',
              gap:        5,
              transition: 'var(--tr)',
            }}
          >
            {[24, 18, 24].map((w, i) => (
              <span
                key={i}
                style={{
                  display:      'block',
                  width:        w,
                  height:       2,
                  background:   'var(--neon-blue)',
                  borderRadius: 2,
                  boxShadow:    '0 0 6px var(--neon-blue)',
                  transition:   'var(--tr)',
                }}
              />
            ))}
          </button>

          {/* Logo */}
          <div
            style={{ display: 'flex', alignItems: 'baseline', gap: 2, cursor: 'pointer' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span
              style={{
                fontFamily:  'var(--font-display)',
                fontWeight:  900,
                fontSize:    '1.25rem',
                letterSpacing: '0.04em',
                background:  'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip: 'text',
              }}
            >
              COSMO
            </span>
            <span
              style={{
                fontFamily:    'var(--font-display)',
                fontWeight:    400,
                fontSize:      '1.25rem',
                color:         'rgba(255, 255, 255, 0.28)',
                letterSpacing: '0.10em',
              }}
            >
              CITY
            </span>
          </div>
        </div>

        {/* Center — desktop nav links */}
        <div
          className="desktop-nav"
          style={{ display: 'flex', alignItems: 'center', gap: 2 }}
        >
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              onMouseEnter={() => setHoveredLink(link.label)}
              onMouseLeave={() => setHoveredLink(null)}
              style={{
                background:    'none',
                border:        'none',
                cursor:        'pointer',
                fontFamily:    'var(--font-display)',
                fontSize:      '0.60rem',
                fontWeight:    600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: hoveredLink === link.label
                  ? 'var(--neon-blue)'
                  : 'rgba(226, 232, 240, 0.65)',
                padding:       '8px 14px',
                borderRadius:  8,
                transition:    'color 0.25s ease',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right — Book Now CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="btn-neon desktop-nav"
            onClick={onBookNow}
            style={{ padding: '10px 22px', fontSize: '0.62rem' }}
          >
            ✦ Book Now
          </button>

          {/* Mobile menu toggle */}
          <button
            className="mobile-nav"
            onClick={() => setMobileOpen(p => !p)}
            aria-label="Toggle mobile menu"
            style={{
              background:  'none',
              border:      '1px solid rgba(255,255,255,0.12)',
              color:       'var(--neon-silver)',
              width:       38,
              height:      38,
              borderRadius: 9,
              cursor:      'pointer',
              fontSize:    '1rem',
              display:     'none',
              alignItems:  'center',
              justifyContent: 'center',
              transition:  'var(--tr)',
            }}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          style={{
            position:       'fixed',
            top:            'var(--nav-h)',
            left:           0,
            right:          0,
            zIndex:         99,
            background:     'rgba(3, 4, 13, 0.98)',
            backdropFilter: 'blur(24px)',
            borderBottom:   '1px solid rgba(79, 195, 247, 0.10)',
            padding:        '20px 32px 36px',
            display:        'flex',
            flexDirection:  'column',
            gap:            4,
            animation:      'fadeInUp 0.3s ease both',
          }}
        >
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              style={{
                background:    'none',
                border:        'none',
                borderBottom:  '1px solid rgba(255,255,255,0.05)',
                cursor:        'pointer',
                fontFamily:    'var(--font-display)',
                fontSize:      '0.85rem',
                fontWeight:    600,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color:         'var(--neon-silver)',
                textAlign:     'left',
                padding:       '14px 0',
                transition:    'color 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--neon-blue)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--neon-silver)' }}
            >
              {link.label}
            </button>
          ))}
          <button
            className="btn-neon"
            onClick={() => { setMobileOpen(false); onBookNow() }}
            style={{ marginTop: 16, fontSize: '0.75rem' }}
          >
            ✦ Book Now
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav  { display: flex !important; }
        }
      `}</style>
    </>
  )
}