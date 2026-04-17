import { useState } from 'react'
import { experiences } from '../data/packages.js'

export default function ExperiencesSection({ onBookNow }) {
  const [activeId, setActiveId] = useState('arcade')

  const active = experiences.find(e => e.id === activeId)

  return (
    <section id="experiences" style={{ position: 'relative', overflow: 'hidden' }}>

      {/* Background accent */}
      <div
        style={{
          position:     'absolute',
          inset:        0,
          background:   'radial-gradient(ellipse at 78% 50%, rgba(79,195,247,0.035) 0%, transparent 60%)',
          pointerEvents:'none',
        }}
      />

      <div className="container">

        {/* Section heading */}
        <div className="section-head">
          <div className="section-label">◈ What Awaits You</div>
          <h2 className="section-title">The Experiences</h2>
          <p className="section-sub">
            Four distinct worlds under one roof. Each one designed to push
            beyond what you thought was possible.
          </p>
        </div>

        {/* Experience tabs */}
        <div
          style={{
            display:        'flex',
            gap:            8,
            flexWrap:       'wrap',
            justifyContent: 'center',
            marginBottom:   36,
          }}
        >
          {experiences.map(exp => {
            const isActive = activeId === exp.id
            return (
              <button
                key={exp.id}
                onClick={() => setActiveId(exp.id)}
                style={{
                  padding:       '9px 22px',
                  borderRadius:  50,
                  background:    isActive ? `${exp.color}16` : 'transparent',
                  border:        `1px solid ${
                    isActive ? `${exp.color}45` : 'rgba(255,255,255,0.07)'
                  }`,
                  color:         isActive
                    ? exp.color
                    : 'rgba(255,255,255,0.48)',
                  fontFamily:    'var(--font-display)',
                  fontSize:      '0.66rem',
                  fontWeight:    600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor:        'pointer',
                  transition:    'all 0.28s ease',
                  display:       'flex',
                  alignItems:    'center',
                  gap:           8,
                  boxShadow:     isActive
                    ? `0 0 18px ${exp.color}18`
                    : 'none',
                }}
              >
                <span style={{ fontSize: '1rem' }}>{exp.icon}</span>
                {exp.title}
              </button>
            )
          })}
        </div>

        {/* Active experience panel */}
        {active && (
          <div
            key={active.id}
            style={{
              display:        'grid',
              gridTemplateColumns: '1fr 1fr',
              gap:            40,
              background:     'rgba(8, 12, 36, 0.72)',
              backdropFilter: 'blur(20px)',
              border:         `1px solid ${active.color}1e`,
              borderRadius:   22,
              padding:        '44px',
              boxShadow:      `0 0 60px ${active.color}07`,
              maxWidth:       1000,
              margin:         '0 auto',
              animation:      'fadeInUp 0.4s ease both',
            }}
          >
            {/* Left — text content */}
            <div>
              {/* Icon + tag */}
              <div
                style={{
                  display:    'flex',
                  alignItems: 'center',
                  gap:        16,
                  marginBottom: 22,
                }}
              >
                <div
                  style={{
                    width:          68,
                    height:         68,
                    borderRadius:   15,
                    background:     `${active.color}11`,
                    border:         `1px solid ${active.color}28`,
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    fontSize:       '1.95rem',
                    boxShadow:      `0 0 28px ${active.color}12`,
                    flexShrink:     0,
                  }}
                >
                  {active.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily:    'var(--font-mono)',
                      fontSize:      '0.60rem',
                      color:         active.color,
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      marginBottom:  5,
                    }}
                  >
                    {active.tag}
                  </div>
                  <h3
                    style={{
                      fontFamily:    'var(--font-display)',
                      fontSize:      '1.55rem',
                      fontWeight:    900,
                      color:         '#ffffff',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {active.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  fontFamily:   'var(--font-body)',
                  fontSize:     '1.02rem',
                  color:        'rgba(226,232,240,0.62)',
                  lineHeight:   1.76,
                  marginBottom: 28,
                }}
              >
                {active.description}
              </p>

              {/* Stats */}
              <div
                style={{
                  display:      'flex',
                  gap:          16,
                  marginBottom: 30,
                }}
              >
                {active.stats.map(s => (
                  <div
                    key={s.label}
                    style={{
                      padding:      '15px 22px',
                      background:   `${active.color}08`,
                      border:       `1px solid ${active.color}14`,
                      borderRadius: 12,
                      textAlign:    'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily:  'var(--font-display)',
                        fontSize:    '1.45rem',
                        fontWeight:  900,
                        color:       active.color,
                        textShadow:  `0 0 14px ${active.color}38`,
                        lineHeight:  1,
                        marginBottom:5,
                      }}
                    >
                      {s.value}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize:   '0.75rem',
                        color:      'rgba(255,255,255,0.35)',
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button className="btn-neon" onClick={onBookNow}>
                Book This Experience →
              </button>
            </div>

            {/* Right — animated visual */}
            <div
              style={{
                borderRadius: 15,
                background:   `linear-gradient(135deg, ${active.color}08, rgba(8,12,36,0.90))`,
                border:       `1px solid ${active.color}14`,
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
                flexDirection:'column',
                gap:          14,
                minHeight:    260,
                position:     'relative',
                overflow:     'hidden',
              }}
            >
              {/* Animated orbital rings */}
              {[90, 150, 210].map((size, i) => (
                <div
                  key={i}
                  style={{
                    position:     'absolute',
                    width:        size,
                    height:       size,
                    borderRadius: '50%',
                    border:       `1px solid ${active.color}${
                      i === 0 ? '28' : i === 1 ? '18' : '0e'
                    }`,
                    animation:    `${i % 2 === 0 ? 'spinSlow' : 'spinReverse'} ${
                      10 + i * 4
                    }s linear infinite`,
                  }}
                />
              ))}

              {/* Central icon */}
              <span
                style={{
                  fontSize:  '3.6rem',
                  position:  'relative',
                  zIndex:    1,
                  animation: 'float 4.5s ease-in-out infinite',
                }}
              >
                {active.icon}
              </span>

              {/* Tag label */}
              <span
                style={{
                  fontFamily:    'var(--font-display)',
                  fontSize:      '0.65rem',
                  fontWeight:    700,
                  color:         active.color,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  position:      'relative',
                  zIndex:        1,
                  textShadow:    `0 0 14px ${active.color}55`,
                }}
              >
                {active.tag}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Local keyframes */}
      <style>{`
        @keyframes spinSlow    { from { transform: rotate(0deg);   } to { transform: rotate(360deg);  } }
        @keyframes spinReverse { from { transform: rotate(360deg); } to { transform: rotate(0deg);    } }
        @keyframes float       { 0%,100% { transform: translateY(0);    } 50% { transform: translateY(-13px); } }
        @media (max-width: 768px) {
          #experiences .exp-panel { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}