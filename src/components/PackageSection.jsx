import { useState } from 'react'
import { packages } from '../data/packages.js'
import PackageCard from './PackageCard.jsx'

const CATEGORY_META = {
  regular: {
    label: 'Regular Packages',
    icon:  '🎮',
    desc:  'The perfect entry into the Cosmo City universe',
    color: '#4fc3f7',
  },
  gold: {
    label: 'Gold Packages',
    icon:  '⭐',
    desc:  'Elevated comfort, priority access — a genuine cut above',
    color: '#f7c948',
  },
  vip: {
    label: 'VIP Packages',
    icon:  '👑',
    desc:  'Exclusive, private — designed for those who demand the very best',
    color: '#c084fc',
  },
}

export default function PackageSection({ onSelectPackage }) {
  const [openCategory, setOpenCategory] = useState('regular')

  const toggle = (key) => {
    setOpenCategory(prev => (prev === key ? null : key))
  }

  return (
    <section id="packages" style={{ position: 'relative', overflow: 'hidden' }}>

      {/* Background accent */}
      <div
        style={{
          position:     'absolute',
          top:          '15%',
          right:        '-12%',
          width:        520,
          height:       520,
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(192,132,252,0.045) 0%, transparent 70%)',
          filter:       'blur(60px)',
          pointerEvents:'none',
        }}
      />

      <div className="container">

        {/* Section heading */}
        <div className="section-head">
          <div className="section-label">◈ Choose Your Experience</div>
          <h2 className="section-title">Experience Packages</h2>
          <p className="section-sub">
            Every package is engineered to deliver maximum value. Choose your
            tier and we'll guide you toward the perfect experience.
          </p>
        </div>

        {/* Accordion */}
        <div
          style={{
            display:       'flex',
            flexDirection: 'column',
            gap:           14,
            maxWidth:      1080,
            margin:        '0 auto',
          }}
        >
          {Object.entries(packages).map(([key, cat]) => {
            const meta   = CATEGORY_META[key]
            const isOpen = openCategory === key

            return (
              <div
                key={key}
                style={{
                  background:     'rgba(8, 12, 35, 0.72)',
                  backdropFilter: 'blur(20px)',
                  border:         `1px solid ${isOpen ? `${meta.color}28` : 'rgba(255,255,255,0.06)'}`,
                  borderRadius:   16,
                  overflow:       'hidden',
                  transition:     'border-color 0.4s ease, box-shadow 0.4s ease',
                  boxShadow:      isOpen ? `0 0 44px ${meta.color}09` : 'none',
                }}
              >
                {/* ── Accordion header ── */}
                <button
                  onClick={() => toggle(key)}
                  style={{
                    width:           '100%',
                    padding:         '22px 28px',
                    background:      'transparent',
                    border:          'none',
                    display:         'flex',
                    alignItems:      'center',
                    gap:             14,
                    cursor:          'pointer',
                    textAlign:       'left',
                    transition:      'background 0.25s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.018)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent'
                  }}
                >
                  {/* Category icon */}
                  <div
                    style={{
                      width:          46,
                      height:         46,
                      borderRadius:   12,
                      background:     `${meta.color}14`,
                      border:         `1px solid ${meta.color}28`,
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'center',
                      fontSize:       '1.35rem',
                      flexShrink:     0,
                      transition:     'background 0.3s ease',
                    }}
                  >
                    {meta.icon}
                  </div>

                  {/* Label + desc */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily:    'var(--font-display)',
                        fontWeight:    700,
                        fontSize:      '0.90rem',
                        letterSpacing: '0.05em',
                        color:         isOpen ? meta.color : 'rgba(255,255,255,0.85)',
                        transition:    'color 0.3s ease',
                        marginBottom:  4,
                      }}
                    >
                      {meta.label}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize:   '0.82rem',
                        color:      'rgba(255,255,255,0.32)',
                        whiteSpace: 'nowrap',
                        overflow:   'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {meta.desc}
                    </div>
                  </div>

                  {/* Price range */}
                  <div
                    style={{
                      fontFamily:    'var(--font-display)',
                      fontSize:      '0.72rem',
                      color:         meta.color,
                      opacity:       0.80,
                      marginRight:   12,
                      whiteSpace:    'nowrap',
                      flexShrink:    0,
                    }}
                  >
                    {cat.items[0].price.toLocaleString()}
                    {' – '}
                    {cat.items[cat.items.length - 1].price.toLocaleString()} EGP
                  </div>

                  {/* Chevron */}
                  <div
                    style={{
                      width:          30,
                      height:         30,
                      borderRadius:   8,
                      border:         `1px solid ${isOpen ? `${meta.color}45` : 'rgba(255,255,255,0.10)'}`,
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'center',
                      color:          isOpen ? meta.color : 'rgba(255,255,255,0.35)',
                      fontSize:       '0.85rem',
                      transition:     'all 0.35s ease',
                      transform:      isOpen ? 'rotate(180deg)' : 'none',
                      flexShrink:     0,
                    }}
                  >
                    ↓
                  </div>
                </button>

                {/* ── Accordion body ── */}
                <div
                  style={{
                    maxHeight:  isOpen ? '900px' : '0',
                    overflow:   'hidden',
                    transition: 'max-height 0.52s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <div
                    style={{
                      padding: '4px 28px 28px',
                      display: 'flex',
                      gap:     18,
                      flexWrap:'wrap',
                    }}
                  >
                    {cat.items.map((pkg, i) => (
                      <PackageCard
                        key={pkg.id}
                        pkg={pkg}
                        categoryColor={meta.color}
                        onSelect={onSelectPackage}
                        delay={i * 80}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom value note */}
        <div
          style={{
            textAlign:  'center',
            marginTop:  44,
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.60rem',
            color:      'rgba(255,255,255,0.22)',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          ◈ All packages include full Cosmo City access · No hidden fees
        </div>
      </div>
    </section>
  )
}