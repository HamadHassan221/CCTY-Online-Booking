import { useState } from 'react'

export default function PackageCard({ pkg, categoryColor, onSelect, delay = 0 }) {
  const [hovered, setHovered] = useState(false)

  const isFeatured =
    pkg.tag === 'Most Popular' ||
    pkg.tag === 'Best Value'

  /* Dynamic card elevation */
  const cardStyle = {
    position:       'relative',
    flex:           '1 1 210px',
    minWidth:       210,
    background:     hovered
      ? 'rgba(14, 20, 55, 0.92)'
      : isFeatured
        ? 'rgba(12, 18, 52, 0.82)'
        : 'rgba(8, 12, 36, 0.72)',
    backdropFilter: 'blur(20px)',
    border:         `1px solid ${
      isFeatured
        ? `${categoryColor}38`
        : hovered
          ? 'rgba(255,255,255,0.10)'
          : 'rgba(255,255,255,0.06)'
    }`,
    borderRadius:   16,
    padding:        '28px 22px',
    cursor:         'pointer',
    transition:     'all 0.35s cubic-bezier(0.4,0,0.2,1)',
    transform:      hovered
      ? 'translateY(-6px)'
      : isFeatured
        ? 'translateY(-3px)'
        : 'none',
    boxShadow: hovered
      ? `0 22px 55px rgba(0,0,0,0.42), 0 0 28px ${categoryColor}22`
      : isFeatured
        ? `0 10px 32px rgba(0,0,0,0.30), 0 0 14px ${categoryColor}14`
        : 'none',
    animationDelay: `${delay}ms`,
  }

  const tagStyle = {
    position:      'absolute',
    top:           -12,
    left:          '50%',
    transform:     'translateX(-50%)',
    background:    pkg.tagBg    || 'rgba(79,195,247,0.10)',
    border:        `1px solid ${pkg.tagBorder || 'rgba(79,195,247,0.25)'}`,
    color:         pkg.tagColor || categoryColor,
    borderRadius:  50,
    fontFamily:    'var(--font-mono)',
    fontSize:      '0.58rem',
    fontWeight:    700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    padding:       '4px 14px',
    whiteSpace:    'nowrap',
  }

  const btnBase = {
    width:         '100%',
    padding:       '12px',
    borderRadius:  50,
    fontFamily:    'var(--font-display)',
    fontSize:      '0.66rem',
    fontWeight:    700,
    letterSpacing: '0.10em',
    textTransform: 'uppercase',
    cursor:        'pointer',
    transition:    'all 0.28s ease',
    border:        isFeatured ? 'none' : `1px solid ${categoryColor}45`,
    background:    isFeatured
      ? `linear-gradient(135deg, ${categoryColor}, ${categoryColor}aa)`
      : 'transparent',
    color:         isFeatured ? '#000000' : categoryColor,
    boxShadow:     isFeatured ? `0 0 20px ${categoryColor}38` : 'none',
  }

  return (
    <div
      className="anim-fade-up"
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tag badge */}
      {pkg.tag && (
        <div style={tagStyle}>
          ✦ {pkg.tag}
        </div>
      )}

      {/* Price */}
      <div style={{ marginBottom: 12 }}>
        <span
          style={{
            fontFamily:  'var(--font-display)',
            fontWeight:  900,
            fontSize:    '2rem',
            lineHeight:  1,
            color:       categoryColor,
            textShadow:  `0 0 20px ${categoryColor}55`,
          }}
        >
          {pkg.price.toLocaleString()}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.88rem',
            color:      'rgba(255,255,255,0.35)',
            marginLeft: 5,
          }}
        >
          EGP
        </span>
      </div>

      {/* Name */}
      <h3
        style={{
          fontFamily:    'var(--font-display)',
          fontSize:      '0.84rem',
          fontWeight:    700,
          letterSpacing: '0.07em',
          color:         '#ffffff',
          marginBottom:  8,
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
          lineHeight:   1.65,
          marginBottom: 20,
        }}
      >
        {pkg.description}
      </p>

      {/* Perks list */}
      <ul
        style={{
          listStyle:    'none',
          marginBottom: 22,
        }}
      >
        {pkg.perks.map((perk, i) => (
          <li
            key={i}
            style={{
              display:      'flex',
              alignItems:   'center',
              gap:          9,
              fontFamily:   'var(--font-body)',
              fontSize:     '0.83rem',
              color:        'rgba(226,232,240,0.72)',
              padding:      '5px 0',
              borderBottom: i < pkg.perks.length - 1
                ? '1px solid rgba(255,255,255,0.04)'
                : 'none',
            }}
          >
            <span style={{ color: categoryColor, fontSize: '0.58rem', flexShrink: 0 }}>
              ◆
            </span>
            {perk}
          </li>
        ))}
      </ul>

      {/* CTA button */}
      <button
        style={btnBase}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(pkg)
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = `linear-gradient(135deg, ${categoryColor}, ${categoryColor}cc)`
          e.currentTarget.style.color      = '#000000'
          e.currentTarget.style.boxShadow  = `0 0 28px ${categoryColor}55`
          e.currentTarget.style.transform  = 'scale(1.02)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = isFeatured
            ? `linear-gradient(135deg, ${categoryColor}, ${categoryColor}aa)`
            : 'transparent'
          e.currentTarget.style.color     = isFeatured ? '#000000' : categoryColor
          e.currentTarget.style.boxShadow = isFeatured ? `0 0 20px ${categoryColor}38` : 'none'
          e.currentTarget.style.transform = 'scale(1)'
        }}
      >
        Select Package →
      </button>
    </div>
  )
}