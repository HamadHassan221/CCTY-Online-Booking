import { useState } from 'react'
import { birthdayPackages } from '../data/packages.js'

const ADDON_DECORATIONS = [
  { icon: '🎈', label: 'Balloon Arch'    },
  { icon: '✨', label: 'Sparklers'       },
  { icon: '🎊', label: 'Confetti Setup'  },
  { icon: '🖼️', label: 'Custom Banner'  },
]

export default function BirthdaySection({ onSelectPackage }) {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section
      id="birthday"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background accents */}
      <div
        style={{
          position:     'absolute',
          top:          0,
          left:         0,
          right:        0,
          bottom:       0,
          background:   'radial-gradient(ellipse at 50% 0%, rgba(255,107,157,0.04) 0%, transparent 60%)',
          pointerEvents:'none',
        }}
      />
      <div
        style={{
          position:     'absolute',
          top:          '8%',
          left:         '-6%',
          width:        320,
          height:       320,
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(247,201,72,0.04) 0%, transparent 70%)',
          filter:       'blur(44px)',
          pointerEvents:'none',
        }}
      />

      <div className="container">

        {/* Section heading */}
        <div className="section-head">
          <div className="section-label">◈ Celebrate in Style</div>
          <h2 className="section-title">Birthday Packages</h2>
          <p className="section-sub">
            Make it unforgettable. Our birthday experiences are engineered to
            create memories that outlast the night.
          </p>
        </div>

        {/* Birthday package cards */}
        <div
          style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap:                 24,
            maxWidth:            1000,
            margin:              '0 auto 48px',
          }}
        >
          {birthdayPackages.map(pkg => {
            const isHovered  = hoveredId === pkg.id
            const isFeatured = pkg.tag === 'Most Popular'
            const isUltimate = pkg.tag === 'Ultimate'

            const borderColor = isFeatured
              ? 'rgba(247,201,72,0.24)'
              : isUltimate
                ? 'rgba(255,107,157,0.20)'
                : isHovered
                  ? 'rgba(255,255,255,0.10)'
                  : 'rgba(255,255,255,0.07)'

            const boxShadow = isHovered
              ? `0 22px 55px rgba(0,0,0,0.40), 0 0 30px ${pkg.color}16`
              : isFeatured
                ? '0 10px 32px rgba(0,0,0,0.30), 0 0 15px rgba(247,201,72,0.06)'
                : isUltimate
                  ? '0 10px 32px rgba(0,0,0,0.30), 0 0 15px rgba(255,107,157,0.05)'
                  : 'none'

            return (
              <div
                key={pkg.id}
                onMouseEnter={() => setHoveredId(pkg.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  position:       'relative',
                  background:     isHovered
                    ? 'rgba(14, 20, 55, 0.92)'
                    : 'rgba(8, 12, 35, 0.75)',
                  backdropFilter: 'blur(20px)',
                  border:         `1px solid ${borderColor}`,
                  borderRadius:   20,
                  padding:        '32px',
                  cursor:         'pointer',
                  transition:     'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                  transform:      isHovered
                    ? 'translateY(-6px)'
                    : isFeatured || isUltimate
                      ? 'translateY(-2px)'
                      : 'none',
                  boxShadow,
                }}
              >
                {/* Tag badge */}
                {pkg.tag && (
                  <div
                    style={{
                      position:      'absolute',
                      top:           -12,
                      right:         22,
                      background:    isFeatured
                        ? 'rgba(247,201,72,0.12)'
                        : 'rgba(255,107,157,0.10)',
                      border:        `1px solid ${
                        isFeatured
                          ? 'rgba(247,201,72,0.30)'
                          : 'rgba(255,107,157,0.26)'
                      }`,
                      color:         isFeatured ? '#f7c948' : '#ff6b9d',
                      borderRadius:  50,
                      fontFamily:    'var(--font-mono)',
                      fontSize:      '0.58rem',
                      fontWeight:    700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      padding:       '4px 13px',
                      whiteSpace:    'nowrap',
                    }}
                  >
                    ✦ {pkg.tag}
                  </div>
                )}

                {/* Icon + price */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: '1.8rem', marginBottom: 12 }}>🎂</div>
                  <div>
                    <span
                      style={{
                        fontFamily:  'var(--font-display)',
                        fontWeight:  900,
                        fontSize:    '1.95rem',
                        lineHeight:  1,
                        color:       pkg.color,
                        textShadow:  `0 0 20px ${pkg.color}45`,
                      }}
                    >
                      {pkg.price.toLocaleString()}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize:   '0.90rem',
                        color:      'rgba(255,255,255,0.35)',
                        marginLeft: 5,
                      }}
                    >
                      EGP
                    </span>
                  </div>
                </div>

                {/* Name */}
                <h3
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      '0.92rem',
                    fontWeight:    700,
                    letterSpacing: '0.06em',
                    color:         '#ffffff',
                    marginBottom:  10,
                  }}
                >
                  {pkg.name}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily:   'var(--font-body)',
                    fontSize:     '0.83rem',
                    color:        'rgba(226,232,240,0.50)',
                    lineHeight:   1.68,
                    marginBottom: 22,
                  }}
                >
                  {pkg.description}
                </p>

                {/* Perks */}
                <ul style={{ listStyle: 'none', marginBottom: 26 }}>
                  {pkg.perks.map((perk, i) => (
                    <li
                      key={i}
                      style={{
                        display:      'flex',
                        alignItems:   'center',
                        gap:          9,
                        fontFamily:   'var(--font-body)',
                        fontSize:     '0.83rem',
                        color:        'rgba(226,232,240,0.70)',
                        padding:      '5px 0',
                        borderBottom: i < pkg.perks.length - 1
                          ? '1px solid rgba(255,255,255,0.04)'
                          : 'none',
                      }}
                    >
                      <span
                        style={{
                          color:     pkg.color,
                          fontSize:  '0.58rem',
                          flexShrink:0,
                        }}
                      >
                        ◆
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => onSelectPackage(pkg)}
                  style={{
                    width:         '100%',
                    padding:       '13px',
                    borderRadius:  50,
                    fontFamily:    'var(--font-display)',
                    fontSize:      '0.70rem',
                    fontWeight:    700,
                    letterSpacing: '0.10em',
                    textTransform: 'uppercase',
                    cursor:        'pointer',
                    transition:    'all 0.28s ease',
                    background:    isFeatured
                      ? 'linear-gradient(135deg, rgba(247,201,72,0.88), rgba(247,201,72,0.65))'
                      : isUltimate
                        ? 'linear-gradient(135deg, rgba(255,107,157,0.80), rgba(192,132,252,0.60))'
                        : 'transparent',
                    border:        isFeatured || isUltimate
                      ? 'none'
                      : `1px solid ${pkg.color}42`,
                    color:         isFeatured ? '#000000' : '#ffffff',
                    boxShadow:     isFeatured
                      ? '0 0 22px rgba(247,201,72,0.28)'
                      : isUltimate
                        ? '0 0 22px rgba(255,107,157,0.20)'
                        : 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.02)'
                    e.currentTarget.style.boxShadow = `0 0 30px ${pkg.color}40`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = isFeatured
                      ? '0 0 22px rgba(247,201,72,0.28)'
                      : isUltimate
                        ? '0 0 22px rgba(255,107,157,0.20)'
                        : 'none'
                  }}
                >
                  Book This Party →
                </button>
              </div>
            )
          })}
        </div>

        {/* Decoration add-ons teaser */}
        <div
          style={{
            maxWidth:   1000,
            margin:     '0 auto',
            padding:    '28px 32px',
            background: 'rgba(8, 12, 35, 0.60)',
            border:     '1px solid rgba(255,255,255,0.06)',
            borderRadius: 16,
            display:    'flex',
            flexWrap:   'wrap',
            gap:        24,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                fontFamily:    'var(--font-display)',
                fontSize:      '0.88rem',
                fontWeight:    700,
                color:         '#ffffff',
                marginBottom:  5,
              }}
            >
              Optional Decoration Add-Ons
            </div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize:   '0.82rem',
                color:      'rgba(255,255,255,0.38)',
                lineHeight: 1.5,
              }}
            >
              Cosmic balloons, custom banners, themed tableware & more —
              available at checkout.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {ADDON_DECORATIONS.map(item => (
              <div
                key={item.label}
                style={{
                  padding:      '7px 15px',
                  background:   'rgba(255,107,157,0.05)',
                  border:       '1px solid rgba(255,107,157,0.12)',
                  borderRadius: 50,
                  fontFamily:   'var(--font-body)',
                  fontSize:     '0.80rem',
                  color:        'rgba(255,255,255,0.58)',
                  display:      'flex',
                  alignItems:   'center',
                  gap:          6,
                }}
              >
                <span style={{ fontSize: '0.9rem' }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}