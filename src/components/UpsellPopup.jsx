import { useEffect } from 'react'
import { allPackages } from '../data/packages.js'

export default function UpsellPopup({ pendingPackage, onAccept, onDecline }) {
  /* Find the upgrade target */
  const upgradePkg = allPackages.find(p => p.id === pendingPackage?.upsellTo)
  const priceDiff  = upgradePkg ? upgradePkg.price - pendingPackage.price : 0

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  if (!pendingPackage || !upgradePkg) return null

  return (
    <div className="modal-overlay" style={{ zIndex: 300 }}>

      {/* Backdrop */}
      <div
        className="modal-backdrop"
        onClick={onDecline}
      />

      {/* Modal */}
      <div
        style={{
          position:       'relative',
          zIndex:         1,
          width:          '100%',
          maxWidth:       530,
          background:     'rgba(6, 10, 30, 0.98)',
          border:         '1px solid rgba(79, 195, 247, 0.20)',
          borderRadius:   24,
          padding:        '40px',
          boxShadow:      `
            0 0 80px rgba(79,195,247,0.10),
            0 0 180px rgba(192,132,252,0.06),
            0 28px 80px rgba(0,0,0,0.58)
          `,
          animation:      'popIn 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        }}
      >
        {/* Top glow line */}
        <div
          style={{
            position:   'absolute',
            top:        -1,
            left:       '8%',
            right:      '8%',
            height:     1,
            background: 'linear-gradient(90deg, transparent, rgba(79,195,247,0.65), rgba(192,132,252,0.65), transparent)',
          }}
        />

        {/* Icon */}
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div
            style={{
              display:        'inline-flex',
              alignItems:     'center',
              justifyContent: 'center',
              width:          66,
              height:         66,
              borderRadius:   '50%',
              background:     'rgba(79, 195, 247, 0.09)',
              border:         '1px solid rgba(79, 195, 247, 0.28)',
              fontSize:       '1.85rem',
              marginBottom:   16,
              boxShadow:      '0 0 30px rgba(79,195,247,0.18)',
            }}
          >
            🚀
          </div>
          <div
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.62rem',
              color:         'var(--neon-blue)',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
            }}
          >
            Smart Upgrade Available
          </div>
        </div>

        {/* Heading */}
        <h2
          style={{
            fontFamily:    'var(--font-display)',
            fontWeight:    900,
            fontSize:      '1.35rem',
            color:         '#ffffff',
            textAlign:     'center',
            marginBottom:  14,
            lineHeight:    1.28,
            letterSpacing: '0.03em',
          }}
        >
          Upgrade to {upgradePkg.name}?
        </h2>

        {/* Message */}
        <p
          style={{
            fontFamily:   'var(--font-body)',
            fontSize:     '0.96rem',
            color:        'rgba(226, 232, 240, 0.65)',
            textAlign:    'center',
            lineHeight:   1.75,
            marginBottom: 26,
          }}
        >
          {pendingPackage.upsellMsg}
        </p>

        {/* Price comparison */}
        <div
          style={{
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            gap:            18,
            marginBottom:   28,
            padding:        '20px',
            background:     'rgba(79, 195, 247, 0.04)',
            border:         '1px solid rgba(79, 195, 247, 0.08)',
            borderRadius:   14,
          }}
        >
          {/* Current price */}
          <div style={{ textAlign: 'center' }}>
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
              Current
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize:   '1.35rem',
                fontWeight: 700,
                color:      'rgba(255,255,255,0.42)',
              }}
            >
              {pendingPackage.price.toLocaleString()}
              <span style={{ fontSize: '0.75rem', marginLeft: 3 }}>EGP</span>
            </div>
          </div>

          {/* Arrow */}
          <div
            style={{
              width:          38,
              height:         38,
              borderRadius:   '50%',
              background:     'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              color:          '#ffffff',
              fontWeight:     700,
              fontSize:       '1rem',
              boxShadow:      '0 0 18px rgba(79,195,247,0.28)',
              flexShrink:     0,
            }}
          >
            →
          </div>

          {/* Upgrade price */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.56rem',
                color:         'var(--neon-blue)',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                marginBottom:  5,
              }}
            >
              Upgrade
            </div>
            <div
              style={{
                fontFamily:  'var(--font-display)',
                fontSize:    '1.55rem',
                fontWeight:  900,
                color:       'var(--neon-blue)',
                textShadow:  '0 0 18px rgba(79,195,247,0.48)',
              }}
            >
              {upgradePkg.price.toLocaleString()}
              <span style={{ fontSize: '0.82rem', marginLeft: 3 }}>EGP</span>
            </div>
            <div
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.56rem',
                color:         'var(--neon-green)',
                marginTop:     4,
                letterSpacing: '0.08em',
              }}
            >
              +{priceDiff.toLocaleString()} EGP only
            </div>
          </div>
        </div>

        {/* What you gain */}
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.56rem',
              color:         'rgba(255,255,255,0.28)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom:  11,
            }}
          >
            What you gain
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {upgradePkg.perks.slice(0, 4).map((perk, i) => (
              <div
                key={i}
                style={{
                  padding:      '5px 13px',
                  background:   'rgba(125, 255, 179, 0.055)',
                  border:       '1px solid rgba(125, 255, 179, 0.16)',
                  borderRadius: 50,
                  fontFamily:   'var(--font-body)',
                  fontSize:     '0.80rem',
                  color:        'var(--neon-green)',
                }}
              >
                ✓ {perk}
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            className="btn-neon"
            onClick={() => onAccept(upgradePkg)}
            style={{ flex: 2, justifyContent: 'center', fontSize: '0.72rem' }}
          >
            ⚡ Upgrade Now
          </button>

          <button
            onClick={onDecline}
            style={{
              flex:          1,
              padding:       '13px 18px',
              background:    'transparent',
              border:        '1px solid rgba(255,255,255,0.10)',
              borderRadius:  50,
              color:         'rgba(255,255,255,0.38)',
              fontFamily:    'var(--font-display)',
              fontSize:      '0.65rem',
              fontWeight:    600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor:        'pointer',
              transition:    'var(--tr)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color       = 'rgba(255,255,255,0.72)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.26)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color       = 'rgba(255,255,255,0.38)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
            }}
          >
            Keep Selection
          </button>
        </div>

        {/* Reassurance line */}
        <p
          style={{
            textAlign:     'center',
            marginTop:     16,
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.58rem',
            color:         'rgba(255,255,255,0.20)',
            letterSpacing: '0.06em',
          }}
        >
          No pressure — both options include full Cosmo City access
        </p>
      </div>
    </div>
  )
}