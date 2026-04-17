import { addOns } from '../data/packages.js'

export default function AddOns({ selected, onToggle, onNext }) {
  const selectedTotal = selected.reduce((sum, a) => sum + a.price, 0)

  return (
    <div>
      {/* Step label */}
      <div
        style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.62rem',
          color:         'var(--neon-blue)',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          marginBottom:  8,
        }}
      >
        Step 3 of 5 — Add-Ons
      </div>

      {/* Heading */}
      <h2
        style={{
          fontFamily:   'var(--font-display)',
          fontSize:     '1.45rem',
          fontWeight:   900,
          color:        '#ffffff',
          marginBottom: 8,
          letterSpacing:'0.03em',
        }}
      >
        Customize Your Experience
      </h2>
      <p
        style={{
          fontFamily:   'var(--font-body)',
          fontSize:     '0.94rem',
          color:        'rgba(226,232,240,0.50)',
          marginBottom: 28,
          lineHeight:   1.65,
        }}
      >
        Enhance your visit with optional extras. Select any that apply —
        each one is designed to add genuine value.
      </p>

      {/* Add-on grid */}
      <div
        style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap:                 14,
          marginBottom:        24,
        }}
      >
        {addOns.map(addOn => {
          const isSelected = !!selected.find(a => a.id === addOn.id)

          return (
            <button
              key={addOn.id}
              onClick={() => onToggle(addOn)}
              style={{
                background:   isSelected
                  ? 'rgba(79, 195, 247, 0.09)'
                  : 'rgba(8, 12, 36, 0.65)',
                backdropFilter: 'blur(14px)',
                border:       `1px solid ${
                  isSelected
                    ? 'rgba(79, 195, 247, 0.38)'
                    : 'rgba(255, 255, 255, 0.07)'
                }`,
                borderRadius: 14,
                padding:      '20px',
                cursor:       'pointer',
                transition:   'all 0.28s ease',
                textAlign:    'left',
                transform:    isSelected ? 'translateY(-2px)' : 'none',
                boxShadow:    isSelected
                  ? '0 8px 28px rgba(79,195,247,0.12)'
                  : 'none',
              }}
            >
              {/* Icon row + checkbox */}
              <div
                style={{
                  display:        'flex',
                  alignItems:     'flex-start',
                  justifyContent: 'space-between',
                  marginBottom:   10,
                }}
              >
                <span style={{ fontSize: '1.45rem' }}>{addOn.icon}</span>

                {/* Checkbox circle */}
                <div
                  style={{
                    width:          22,
                    height:         22,
                    borderRadius:   '50%',
                    border:         `2px solid ${
                      isSelected
                        ? 'var(--neon-blue)'
                        : 'rgba(255,255,255,0.18)'
                    }`,
                    background:     isSelected ? 'var(--neon-blue)' : 'transparent',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    color:          isSelected ? '#000000' : 'transparent',
                    fontSize:       '0.68rem',
                    fontWeight:     900,
                    transition:     'all 0.25s ease',
                    flexShrink:     0,
                  }}
                >
                  {isSelected ? '✓' : ''}
                </div>
              </div>

              {/* Name */}
              <div
                style={{
                  fontFamily:    'var(--font-display)',
                  fontSize:      '0.82rem',
                  fontWeight:    700,
                  letterSpacing: '0.04em',
                  color:         isSelected
                    ? 'var(--neon-blue)'
                    : 'rgba(255,255,255,0.85)',
                  marginBottom:  5,
                  transition:    'color 0.25s ease',
                }}
              >
                {addOn.name}
              </div>

              {/* Description */}
              <div
                style={{
                  fontFamily:   'var(--font-body)',
                  fontSize:     '0.80rem',
                  color:        'rgba(255,255,255,0.38)',
                  lineHeight:   1.55,
                  marginBottom: 13,
                }}
              >
                {addOn.description}
              </div>

              {/* Price */}
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize:   '0.98rem',
                  fontWeight: 700,
                  color:      isSelected
                    ? 'var(--neon-blue)'
                    : 'rgba(255,255,255,0.52)',
                  transition: 'color 0.25s ease',
                }}
              >
                +{addOn.price.toLocaleString()}
                <span
                  style={{
                    fontSize:   '0.70rem',
                    fontWeight: 400,
                    marginLeft: 3,
                    opacity:    0.7,
                  }}
                >
                  EGP
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Selected summary bar */}
      {selected.length > 0 && (
        <div
          style={{
            padding:        '15px 20px',
            marginBottom:   22,
            background:     'rgba(79, 195, 247, 0.05)',
            border:         '1px solid rgba(79, 195, 247, 0.12)',
            borderRadius:   12,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            gap:            12,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '0.88rem',
              color:      'rgba(255,255,255,0.55)',
            }}
          >
            {selected.length} add-on{selected.length !== 1 ? 's' : ''} selected
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize:   '0.95rem',
              fontWeight: 700,
              color:      'var(--neon-blue)',
            }}
          >
            +{selectedTotal.toLocaleString()} EGP
          </div>
        </div>
      )}

      {/* Continue CTA */}
      <button
        className="btn-neon"
        onClick={onNext}
        style={{ width: '100%', justifyContent: 'center', fontSize: '0.76rem' }}
      >
        {selected.length > 0
          ? `Continue with ${selected.length} Add-On${selected.length !== 1 ? 's' : ''} →`
          : 'Skip Add-Ons →'}
      </button>
    </div>
  )
}