import { useEffect } from 'react'

const SIDEBAR_LINKS = [
  {
    icon:      '⚡',
    label:     'Quick Booking',
    isAction:  true,
    highlight: true,
    badge:     'HOT',
  },
  {
    icon:     '🎁',
    label:    'Current Offers',
    href:     '#packages',
    isAction: false,
  },
  {
    icon:     '🎂',
    label:    'Birthday Packages',
    href:     '#birthday',
    isAction: false,
  },
  {
    icon:     '👑',
    label:    'VIP Upgrade',
    href:     '#packages',
    isAction: false,
  },
  {
    icon:     '📍',
    label:    'Location & Hours',
    href:     '#contact',
    isAction: false,
  },
  {
    icon:     '❓',
    label:    'Help & FAQ',
    href:     '#contact',
    isAction: false,
  },
]

const LIVE_STATS = [
  { label: 'Happy Guests',    value: '12K+' },
  { label: 'Games Available', value: '80+'  },
  { label: 'VR Experiences',  value: '12'   },
]

export default function Sidebar({ isOpen, onClose, onBookNow }) {
  /* Lock body scroll when sidebar is open on mobile */
  useEffect(() => {
    if (isOpen && window.innerWidth < 900) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const handleLinkClick = (href) => {
    onClose()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ── Backdrop (mobile only) ── */}
      <div
        onClick={onClose}
        style={{
          position:       'fixed',
          inset:          0,
          background:     'rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(5px)',
          zIndex:         90,
          opacity:        isOpen ? 1 : 0,
          pointerEvents:  isOpen ? 'all' : 'none',
          transition:     'opacity 0.35s ease',
        }}
      />

      {/* ── Sidebar panel ── */}
      <aside
        style={{
          position:       'fixed',
          top:            0,
          left:           0,
          bottom:         0,
          width:          'var(--sidebar-w)',
          zIndex:         91,
          display:        'flex',
          flexDirection:  'column',
          background:     'rgba(4, 7, 26, 0.98)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          borderRight:    '1px solid rgba(79, 195, 247, 0.09)',
          transform:      isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition:     'transform 0.38s cubic-bezier(0.4, 0, 0.2, 1)',
          overflowY:      'auto',
          overflowX:      'hidden',
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            padding:      '26px 22px 20px',
            borderBottom: '1px solid rgba(79, 195, 247, 0.07)',
            display:      'flex',
            alignItems:   'center',
            justifyContent: 'space-between',
            flexShrink:   0,
          }}
        >
          <div>
            <div
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.55rem',
                color:         'var(--neon-blue)',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginBottom:  5,
              }}
            >
              ◈ Control Panel
            </div>
            <div
              style={{
                fontFamily:    'var(--font-display)',
                fontWeight:    900,
                fontSize:      '1.05rem',
                letterSpacing: '0.04em',
                color:         '#ffffff',
              }}
            >
              COSMO CITY
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            style={{
              width:          34,
              height:         34,
              borderRadius:   9,
              background:     'rgba(255, 255, 255, 0.04)',
              border:         '1px solid rgba(255, 255, 255, 0.08)',
              color:          'rgba(255, 255, 255, 0.42)',
              cursor:         'pointer',
              fontSize:       '1rem',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              transition:     'var(--tr)',
              flexShrink:     0,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color           = 'rgba(255,255,255,0.85)'
              e.currentTarget.style.borderColor     = 'rgba(255,255,255,0.20)'
              e.currentTarget.style.background      = 'rgba(255,255,255,0.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color           = 'rgba(255,255,255,0.42)'
              e.currentTarget.style.borderColor     = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.background      = 'rgba(255,255,255,0.04)'
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Navigation items ── */}
        <div style={{ padding: '14px 12px', flex: 1 }}>
          <div
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.52rem',
              color:         'rgba(255, 255, 255, 0.25)',
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              padding:       '8px 12px',
              marginBottom:  6,
            }}
          >
            Navigation
          </div>

          {SIDEBAR_LINKS.map((item, i) => {
            if (item.isAction) {
              return (
                <button
                  key={i}
                  onClick={() => { onBookNow(); onClose() }}
                  style={{
                    width:       '100%',
                    display:     'flex',
                    alignItems:  'center',
                    gap:         12,
                    padding:     '11px 14px',
                    borderRadius: 10,
                    border:      'none',
                    borderLeft:  '2px solid var(--neon-blue)',
                    background:  'linear-gradient(135deg, rgba(79,195,247,0.12), rgba(192,132,252,0.07))',
                    color:       'var(--neon-blue)',
                    cursor:      'pointer',
                    transition:  'var(--tr)',
                    fontFamily:  'var(--font-body)',
                    fontSize:    '0.95rem',
                    fontWeight:  600,
                    textAlign:   'left',
                    marginBottom: 2,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(79,195,247,0.16)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(79,195,247,0.12), rgba(192,132,252,0.07))'
                  }}
                >
                  <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span
                      style={{
                        fontFamily:    'var(--font-mono)',
                        fontSize:      '0.52rem',
                        fontWeight:    700,
                        letterSpacing: '0.08em',
                        background:    'var(--neon-blue)',
                        color:         '#000',
                        padding:       '2px 7px',
                        borderRadius:  4,
                        flexShrink:    0,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            }

            return (
              <button
                key={i}
                onClick={() => handleLinkClick(item.href)}
                style={{
                  width:        '100%',
                  display:      'flex',
                  alignItems:   'center',
                  gap:          12,
                  padding:      '11px 14px',
                  borderRadius: 10,
                  border:       'none',
                  borderLeft:   '2px solid transparent',
                  background:   'transparent',
                  color:        'rgba(226, 232, 240, 0.62)',
                  cursor:       'pointer',
                  transition:   'var(--tr)',
                  fontFamily:   'var(--font-body)',
                  fontSize:     '0.95rem',
                  fontWeight:   500,
                  textAlign:    'left',
                  marginBottom: 2,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background    = 'rgba(79,195,247,0.06)'
                  e.currentTarget.style.color         = '#ffffff'
                  e.currentTarget.style.borderColor   = 'rgba(79,195,247,0.35)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background    = 'transparent'
                  e.currentTarget.style.color         = 'rgba(226,232,240,0.62)'
                  e.currentTarget.style.borderColor   = 'transparent'
                }}
              >
                <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* ── Live stats panel ── */}
        <div
          style={{
            margin:       '0 12px 14px',
            padding:      '16px',
            background:   'rgba(79, 195, 247, 0.03)',
            border:       '1px solid rgba(79, 195, 247, 0.08)',
            borderRadius: 13,
            flexShrink:   0,
          }}
        >
          <div
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.52rem',
              color:         'var(--neon-purple)',
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              marginBottom:  13,
            }}
          >
            ◈ Live Stats
          </div>

          {LIVE_STATS.map((s, i) => (
            <div
              key={i}
              style={{
                display:        'flex',
                justifyContent: 'space-between',
                alignItems:     'center',
                marginBottom:   i < LIVE_STATS.length - 1 ? 10 : 0,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize:   '0.80rem',
                  color:      'rgba(255, 255, 255, 0.40)',
                }}
              >
                {s.label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize:   '0.88rem',
                  fontWeight: 700,
                  color:      'var(--neon-blue)',
                }}
              >
                {s.value}
              </span>
            </div>
          ))}
        </div>

        {/* ── Status indicator ── */}
        <div
          style={{
            padding:     '12px 24px 26px',
            display:     'flex',
            alignItems:  'center',
            gap:         9,
            flexShrink:  0,
          }}
        >
          <span
            style={{
              width:        8,
              height:       8,
              borderRadius: '50%',
              background:   'var(--neon-green)',
              boxShadow:    '0 0 8px var(--neon-green)',
              display:      'block',
              flexShrink:   0,
              animation:    'glowPulse 2.4s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.58rem',
              color:         'rgba(255, 255, 255, 0.28)',
              letterSpacing: '0.10em',
              textTransform: 'uppercase',
            }}
          >
            Open · Cairo · GMT+2
          </span>
        </div>
      </aside>
    </>
  )
}