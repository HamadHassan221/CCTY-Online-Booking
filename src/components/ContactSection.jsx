const CONTACT_INFO = [
  {
    icon:  '📍',
    label: 'Address',
    value: 'Mall of Arabia, 6th October City',
    sub:   '2nd Floor, Entertainment Wing · Cairo, Egypt',
  },
  {
    icon:  '🕐',
    label: 'Hours',
    value: 'Daily: 11:00 AM – 12:00 AM',
    sub:   'Fridays & Saturdays until 1:00 AM',
  },
  {
    icon:  '📞',
    label: 'Reservations',
    value: '+20 100 123 4567',
    sub:   'WhatsApp bookings available',
  },
  {
    icon:  '✉️',
    label: 'Email',
    value: 'hello@cosmocity.eg',
    sub:   'Usually replies within 2 hours',
  },
]

const SOCIAL_LINKS = [
  { icon: '📘', label: 'Facebook',  hoverColor: 'rgba(66,103,178,0.40)'  },
  { icon: '📸', label: 'Instagram', hoverColor: 'rgba(225,48,108,0.40)'  },
  { icon: '🎵', label: 'TikTok',   hoverColor: 'rgba(105,201,208,0.40)' },
]

export default function ContactSection() {
  return (
    <section id="contact">
      <div className="container">

        {/* Section heading */}
        <div className="section-head">
          <div className="section-label">◈ Find Us</div>
          <h2 className="section-title">Location & Hours</h2>
          <p className="section-sub">
            Come visit us in person or reach out to plan your booking.
            We're always happy to help you design the perfect experience.
          </p>
        </div>

        {/* Two-column grid */}
        <div
          style={{
            display:             'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:                 36,
            maxWidth:            1000,
            margin:              '0 auto',
          }}
        >
          {/* Left — contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {CONTACT_INFO.map((item, i) => (
              <div
                key={i}
                style={{
                  display:        'flex',
                  gap:            14,
                  padding:        '18px 22px',
                  background:     'rgba(8, 12, 36, 0.65)',
                  backdropFilter: 'blur(14px)',
                  border:         '1px solid rgba(255,255,255,0.06)',
                  borderRadius:   13,
                  transition:     'border-color 0.28s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(79,195,247,0.18)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                }}
              >
                {/* Icon box */}
                <div
                  style={{
                    width:          42,
                    height:         42,
                    borderRadius:   10,
                    background:     'rgba(79, 195, 247, 0.07)',
                    border:         '1px solid rgba(79, 195, 247, 0.12)',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    fontSize:       '1.10rem',
                    flexShrink:     0,
                  }}
                >
                  {item.icon}
                </div>

                {/* Text */}
                <div>
                  <div
                    style={{
                      fontFamily:    'var(--font-mono)',
                      fontSize:      '0.56rem',
                      color:         'rgba(255,255,255,0.28)',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      marginBottom:  5,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily:   'var(--font-body)',
                      fontSize:     '0.93rem',
                      color:        'rgba(255,255,255,0.82)',
                      fontWeight:   600,
                      marginBottom: 3,
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize:   '0.78rem',
                      color:      'rgba(255,255,255,0.30)',
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right — map + social */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Map placeholder */}
            <div
              style={{
                flex:           1,
                borderRadius:   15,
                background:     'rgba(8, 12, 36, 0.72)',
                border:         '1px solid rgba(79, 195, 247, 0.10)',
                minHeight:      268,
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                flexDirection:  'column',
                gap:            12,
                position:       'relative',
                overflow:       'hidden',
              }}
            >
              {/* Grid lines */}
              <div
                style={{
                  position: 'absolute',
                  inset:    0,
                  backgroundImage: `
                    linear-gradient(rgba(79,195,247,0.04) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(79,195,247,0.04) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Glow dot */}
              <div
                style={{
                  position:     'absolute',
                  width:        120,
                  height:       120,
                  borderRadius: '50%',
                  background:   'radial-gradient(circle, rgba(79,195,247,0.12) 0%, transparent 70%)',
                  filter:       'blur(20px)',
                }}
              />

              {/* Content */}
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '2.8rem', marginBottom: 10 }}>📍</div>
                <div
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      '0.72rem',
                    fontWeight:    700,
                    color:         'var(--neon-blue)',
                    letterSpacing: '0.10em',
                    textTransform: 'uppercase',
                    marginBottom:  5,
                  }}
                >
                  Mall of Arabia
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize:   '0.80rem',
                    color:      'rgba(255,255,255,0.30)',
                  }}
                >
                  6th October City, Cairo
                </div>
              </div>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 12 }}>
              {SOCIAL_LINKS.map(s => (
<a key={s.label} href="#" style={{
                    flex:           1,
                    padding:        '14px 12px',
                    background:     'rgba(8, 12, 36, 0.65)',
                    border:         '1px solid rgba(255,255,255,0.06)',
                    borderRadius:   12,
                    textAlign:      'center',
                    textDecoration: 'none',
                    transition:     'all 0.28s ease',
                    display:        'flex',
                    flexDirection:  'column',
                    alignItems:     'center',
                    gap:            6,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = s.hoverColor
                    e.currentTarget.style.background  = s.hoverColor.replace('0.40', '0.05')
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.background  = 'rgba(8, 12, 36, 0.65)'
                  }}
                >
                  <span style={{ fontSize: '1.35rem' }}>{s.icon}</span>
                  <span
                    style={{
                      fontFamily:    'var(--font-display)',
                      fontSize:      '0.55rem',
                      fontWeight:    600,
                      color:         'rgba(255,255,255,0.35)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {s.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          #contact .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}