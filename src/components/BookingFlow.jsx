import { useState } from 'react'
import { packages, allPackages } from '../data/packages.js'
import PackageCard from './PackageCard.jsx'
import AddOns from './AddOns.jsx'

/* Time slots with availability */
const TIME_SLOTS = [
  { time: '11:00 AM', available: true  },
  { time: '12:30 PM', available: true  },
  { time: '2:00 PM',  available: false },
  { time: '3:30 PM',  available: true  },
  { time: '5:00 PM',  available: true  },
  { time: '6:30 PM',  available: true  },
  { time: '8:00 PM',  available: false },
]

const DATE_TABS = ['Today', 'Tomorrow', 'Sat 19', 'Sun 20', 'Mon 21']

const BOOKING_TYPES = [
  {
    id:   'individual',
    icon: '👤',
    name: 'Individual',
    sub:  'Solo or personal visit',
  },
  {
    id:   'group',
    icon: '👥',
    name: 'Group',
    sub:  'Coming with friends or family',
  },
  {
    id:   'birthday',
    icon: '🎂',
    name: 'Birthday',
    sub:  'Celebrate a special day',
  },
]

/* Step progress config */
const STEPS = [
  { n: 1, label: 'Type'     },
  { n: 2, label: 'Package'  },
  { n: 4, label: 'Add-Ons'  },
  { n: 5, label: 'Schedule' },
  { n: 6, label: 'Checkout' },
]

function ProgressBar({ step }) {
  const activeIndex = STEPS.findIndex(s => s.n === step)

  return (
    <div style={{ marginBottom: 32 }}>
      {/* Dots + lines */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {STEPS.map((s, i) => {
          const isDone   = i < activeIndex
          const isActive = i === activeIndex

          return (
            <div
              key={s.n}
              style={{ display: 'flex', alignItems: 'center', flex: 1 }}
            >
              {/* Dot */}
              <div
                style={{
                  width:          30,
                  height:         30,
                  borderRadius:   '50%',
                  flexShrink:     0,
                  display:        'flex',
                  alignItems:     'center',
                  justifyContent: 'center',
                  fontFamily:     'var(--font-display)',
                  fontSize:       '0.66rem',
                  fontWeight:     700,
                  transition:     'all 0.4s ease',
                  background:     isDone || isActive
                    ? 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))'
                    : 'rgba(255,255,255,0.05)',
                  border:         isDone || isActive
                    ? 'none'
                    : '1px solid rgba(255,255,255,0.10)',
                  color:          isDone || isActive
                    ? '#ffffff'
                    : 'rgba(255,255,255,0.25)',
                  boxShadow:      isActive
                    ? '0 0 16px rgba(79,195,247,0.42)'
                    : 'none',
                }}
              >
                {isDone ? '✓' : i + 1}
              </div>

              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div
                  style={{
                    flex:       1,
                    height:     2,
                    margin:     '0 4px',
                    background: isDone
                      ? 'linear-gradient(90deg, var(--neon-blue), var(--neon-purple))'
                      : 'rgba(255,255,255,0.05)',
                    transition: 'background 0.4s ease',
                  }}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Labels */}
      <div
        style={{
          display:        'flex',
          justifyContent: 'space-between',
          marginTop:      8,
        }}
      >
        {STEPS.map((s, i) => {
          const isActive = i === STEPS.findIndex(x => x.n === step)
          return (
            <div
              key={s.n}
              style={{
                flex:          1,
                textAlign:     'center',
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.52rem',
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color:         isActive
                  ? 'var(--neon-blue)'
                  : 'rgba(255,255,255,0.22)',
                transition:    'color 0.3s ease',
              }}
            >
              {s.label}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function BookingFlow({
  step,
  bookingType,
  selectedPackage,
  selectedAddOns,
  selectedDate,
  selectedSlot,
  totalPrice,
  onSelectType,
  onSelectPackage,
  onToggleAddOn,
  onSelectDate,
  onSelectSlot,
  onGoToStep,
  onClose,
  onReset,
}) {
  const [confirmed, setConfirmed] = useState(false)
  const [bookingRef] = useState(
    () => 'CC-' + Math.random().toString(36).slice(2, 8).toUpperCase()
  )

  /* ── Confirmed screen ── */
  if (confirmed) {
    return (
      <div style={{ textAlign: 'center', padding: '36px 0' }}>
        <div style={{ fontSize: '3.8rem', marginBottom: 22 }}>🎉</div>

        <h2
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      '1.75rem',
            fontWeight:    900,
            color:         'var(--neon-blue)',
            marginBottom:  10,
            letterSpacing: '0.05em',
          }}
        >
          Booking Confirmed!
        </h2>

        <p
          style={{
            fontFamily:   'var(--font-body)',
            fontSize:     '0.96rem',
            color:        'rgba(255,255,255,0.52)',
            marginBottom: 6,
          }}
        >
          Welcome to Cosmo City. Your experience awaits.
        </p>
        <p
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.68rem',
            color:         'rgba(255,255,255,0.28)',
            marginBottom:  38,
            letterSpacing: '0.06em',
          }}
        >
          Confirmation details will be sent to your contact shortly.
        </p>

        {/* Reference number */}
        <div
          style={{
            display:      'inline-block',
            padding:      '20px 44px',
            background:   'rgba(79, 195, 247, 0.05)',
            border:       '1px solid rgba(79, 195, 247, 0.14)',
            borderRadius: 16,
            marginBottom: 38,
          }}
        >
          <div
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.58rem',
              color:         'rgba(255,255,255,0.28)',
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              marginBottom:  9,
            }}
          >
            Booking Reference
          </div>
          <div
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      '1.55rem',
              fontWeight:    900,
              color:         'var(--neon-blue)',
              letterSpacing: '0.16em',
              textShadow:    '0 0 20px rgba(79,195,247,0.38)',
            }}
          >
            {bookingRef}
          </div>
        </div>

        {/* Back button */}
        <div>
          <button
            className="btn-outline"
            onClick={() => { setConfirmed(false); onReset(); onClose() }}
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Progress bar — shown for all steps except confirmation */}
      <ProgressBar step={step} />

      {/* ════════════════════════════════════
          STEP 1 — Booking type
      ════════════════════════════════════ */}
      {step === 1 && (
        <div>
          <h2
            style={{
              fontFamily:   'var(--font-display)',
              fontSize:     '1.45rem',
              fontWeight:   900,
              color:        '#ffffff',
              marginBottom: 8,
            }}
          >
            What's the occasion?
          </h2>
          <p
            style={{
              fontFamily:   'var(--font-body)',
              fontSize:     '0.94rem',
              color:        'rgba(226,232,240,0.50)',
              marginBottom: 30,
            }}
          >
            Help us tailor the perfect experience for you.
          </p>

          <div
            style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap:                 14,
            }}
          >
            {BOOKING_TYPES.map(type => (
              <button
                key={type.id}
                onClick={() => onSelectType(type.id)}
                style={{
                  background:   'rgba(8, 12, 36, 0.72)',
                  backdropFilter: 'blur(14px)',
                  border:       '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  padding:      '28px 20px',
                  cursor:       'pointer',
                  transition:   'all 0.28s ease',
                  textAlign:    'center',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.border    = '1px solid rgba(79,195,247,0.30)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = '0 12px 38px rgba(79,195,247,0.09)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.border    = '1px solid rgba(255,255,255,0.07)'
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>
                  {type.icon}
                </div>
                <div
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      '0.82rem',
                    fontWeight:    700,
                    letterSpacing: '0.05em',
                    color:         '#ffffff',
                    marginBottom:  6,
                  }}
                >
                  {type.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize:   '0.78rem',
                    color:      'rgba(255,255,255,0.35)',
                  }}
                >
                  {type.sub}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════
          STEP 2 — Package selection
      ════════════════════════════════════ */}
      {step === 2 && (
        <div>
          <h2
            style={{
              fontFamily:   'var(--font-display)',
              fontSize:     '1.45rem',
              fontWeight:   900,
              color:        '#ffffff',
              marginBottom: 8,
            }}
          >
            Select Your Package
          </h2>
          <p
            style={{
              fontFamily:   'var(--font-body)',
              fontSize:     '0.94rem',
              color:        'rgba(226,232,240,0.50)',
              marginBottom: 28,
            }}
          >
            Choose from our curated experience tiers. We'll guide you to the
            best fit.
          </p>

          {/* Show Regular packages in booking modal */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {packages.regular.items.map((pkg, i) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                categoryColor={packages.regular.color}
                onSelect={onSelectPackage}
                delay={i * 80}
              />
            ))}
          </div>

          {/* Link to full packages section */}
          <div
            style={{
              marginTop:  22,
              textAlign:  'center',
            }}
          >
            <button
              className="btn-ghost"
              onClick={onClose}
              style={{ fontSize: '0.62rem' }}
            >
              View All Tiers on Page ↗
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════
          STEP 4 — Add-ons
      ════════════════════════════════════ */}
      {step === 4 && (
        <AddOns
          selected={selectedAddOns}
          onToggle={onToggleAddOn}
          onNext={() => onGoToStep(5)}
        />
      )}

      {/* ════════════════════════════════════
          STEP 5 — Date & time slot
      ════════════════════════════════════ */}
      {step === 5 && (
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
            Step 4 of 5 — Schedule
          </div>

          <h2
            style={{
              fontFamily:   'var(--font-display)',
              fontSize:     '1.45rem',
              fontWeight:   900,
              color:        '#ffffff',
              marginBottom: 8,
            }}
          >
            Pick Your Time
          </h2>
          <p
            style={{
              fontFamily:   'var(--font-body)',
              fontSize:     '0.94rem',
              color:        'rgba(226,232,240,0.50)',
              marginBottom: 24,
            }}
          >
            Select a date and available time slot for your experience.
          </p>

          {/* Date tabs */}
          <div
            style={{
              display:    'flex',
              gap:        8,
              marginBottom: 22,
              overflowX:  'auto',
              paddingBottom: 4,
            }}
          >
            {DATE_TABS.map(date => (
              <button
                key={date}
                onClick={() => onSelectDate(date)}
                style={{
                  padding:       '9px 20px',
                  borderRadius:  50,
                  flexShrink:    0,
                  background:    selectedDate === date
                    ? 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))'
                    : 'rgba(255,255,255,0.04)',
                  border:        `1px solid ${
                    selectedDate === date
                      ? 'transparent'
                      : 'rgba(255,255,255,0.08)'
                  }`,
                  color:         selectedDate === date
                    ? '#ffffff'
                    : 'rgba(255,255,255,0.48)',
                  fontFamily:    'var(--font-display)',
                  fontSize:      '0.68rem',
                  fontWeight:    600,
                  letterSpacing: '0.05em',
                  cursor:        'pointer',
                  transition:    'all 0.25s ease',
                  boxShadow:     selectedDate === date
                    ? '0 0 16px rgba(79,195,247,0.28)'
                    : 'none',
                }}
              >
                {date}
              </button>
            ))}
          </div>

          {/* Time slots */}
          <div
            style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(128px, 1fr))',
              gap:                 11,
              marginBottom:        28,
            }}
          >
            {TIME_SLOTS.map(({ time, available }) => {
              const isSelected = selectedSlot === time

              return (
                <button
                  key={time}
                  onClick={() => available && onSelectSlot(time)}
                  disabled={!available}
                  style={{
                    padding:       '15px 12px',
                    borderRadius:  12,
                    background:    isSelected
                      ? 'rgba(79, 195, 247, 0.10)'
                      : available
                        ? 'rgba(8, 12, 36, 0.65)'
                        : 'rgba(255,255,255,0.02)',
                    border:        `1px solid ${
                      isSelected
                        ? 'rgba(79, 195, 247, 0.40)'
                        : available
                          ? 'rgba(255,255,255,0.07)'
                          : 'rgba(255,255,255,0.03)'
                    }`,
                    cursor:        available ? 'pointer' : 'not-allowed',
                    transition:    'all 0.25s ease',
                    opacity:       available ? 1 : 0.35,
                    textAlign:     'center',
                    boxShadow:     isSelected
                      ? '0 4px 20px rgba(79,195,247,0.12)'
                      : 'none',
                    transform:     isSelected ? 'translateY(-2px)' : 'none',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize:   '0.88rem',
                      fontWeight: 700,
                      color:      isSelected
                        ? 'var(--neon-blue)'
                        : 'rgba(255,255,255,0.80)',
                      marginBottom: 4,
                      transition: 'color 0.25s ease',
                    }}
                  >
                    {time}
                  </div>
                  <div
                    style={{
                      fontFamily:    'var(--font-mono)',
                      fontSize:      '0.52rem',
                      letterSpacing: '0.10em',
                      color:         available
                        ? 'rgba(125,255,179,0.55)'
                        : 'rgba(255,100,100,0.50)',
                    }}
                  >
                    {available ? 'AVAILABLE' : 'FULL'}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Continue button */}
          <button
            className="btn-neon"
            onClick={() => selectedSlot && onGoToStep(6)}
            style={{
              width:          '100%',
              justifyContent: 'center',
              opacity:        selectedSlot ? 1 : 0.38,
              cursor:         selectedSlot ? 'pointer' : 'not-allowed',
              fontSize:       '0.76rem',
            }}
          >
            Continue to Checkout →
          </button>
        </div>
      )}

      {/* ════════════════════════════════════
          STEP 6 — Checkout summary
      ════════════════════════════════════ */}
      {step === 6 && (
        <div>
          <h2
            style={{
              fontFamily:   'var(--font-display)',
              fontSize:     '1.45rem',
              fontWeight:   900,
              color:        '#ffffff',
              marginBottom: 24,
            }}
          >
            Order Summary
          </h2>

          {/* Summary card */}
          <div
            style={{
              background:   'rgba(8, 12, 36, 0.82)',
              border:       '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16,
              overflow:     'hidden',
              marginBottom: 22,
            }}
          >
            {/* Base package row */}
            {selectedPackage && (
              <div
                style={{
                  display:        'flex',
                  justifyContent: 'space-between',
                  alignItems:     'center',
                  padding:        '18px 22px',
                  borderBottom:   '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily:    'var(--font-display)',
                      fontSize:      '0.88rem',
                      fontWeight:    700,
                      color:         '#ffffff',
                      marginBottom:  3,
                    }}
                  >
                    {selectedPackage.name}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize:   '0.78rem',
                      color:      'rgba(255,255,255,0.32)',
                    }}
                  >
                    Base Package
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize:   '1.05rem',
                    fontWeight: 700,
                    color:      'var(--neon-blue)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {selectedPackage.price.toLocaleString()} EGP
                </div>
              </div>
            )}

            {/* Add-on rows */}
            {selectedAddOns.map(addOn => (
              <div
                key={addOn.id}
                style={{
                  display:        'flex',
                  justifyContent: 'space-between',
                  alignItems:     'center',
                  padding:        '13px 22px',
                  borderBottom:   '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize:   '0.85rem',
                    color:      'rgba(255,255,255,0.58)',
                    display:    'flex',
                    alignItems: 'center',
                    gap:        8,
                  }}
                >
                  <span>{addOn.icon}</span>
                  {addOn.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize:   '0.88rem',
                    fontWeight: 600,
                    color:      'rgba(255,255,255,0.45)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  +{addOn.price.toLocaleString()} EGP
                </div>
              </div>
            ))}

            {/* Date + slot row */}
            {selectedSlot && (
              <div
                style={{
                  padding:      '13px 22px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize:   '0.85rem',
                    color:      'rgba(255,255,255,0.52)',
                    display:    'flex',
                    alignItems: 'center',
                    gap:        8,
                  }}
                >
                  <span>📅</span>
                  {selectedDate} · {selectedSlot}
                </div>
              </div>
            )}

            {/* Booking type row */}
            {bookingType && (
              <div
                style={{
                  padding:      '13px 22px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <div
                  style={{
                    fontFamily:    'var(--font-body)',
                    fontSize:      '0.85rem',
                    color:         'rgba(255,255,255,0.52)',
                    display:       'flex',
                    alignItems:    'center',
                    gap:           8,
                    textTransform: 'capitalize',
                  }}
                >
                  <span>👤</span>
                  {bookingType} booking
                </div>
              </div>
            )}

            {/* Total row */}
            <div
              style={{
                padding:        '20px 22px',
                background:     'rgba(79, 195, 247, 0.04)',
                display:        'flex',
                justifyContent: 'space-between',
                alignItems:     'center',
              }}
            >
              <div
                style={{
                  fontFamily:    'var(--font-display)',
                  fontSize:      '0.96rem',
                  fontWeight:    700,
                  color:         '#ffffff',
                  letterSpacing: '0.06em',
                }}
              >
                TOTAL
              </div>
              <div
                style={{
                  fontFamily:  'var(--font-display)',
                  fontSize:    '1.60rem',
                  fontWeight:  900,
                  background:  'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor:  'transparent',
                  backgroundClip: 'text',
                }}
              >
                {totalPrice.toLocaleString()} EGP
              </div>
            </div>
          </div>

          {/* Security note */}
          <div
            style={{
              padding:      '15px 18px',
              background:   'rgba(125, 255, 179, 0.04)',
              border:       '1px solid rgba(125, 255, 179, 0.10)',
              borderRadius: 12,
              display:      'flex',
              gap:          12,
              alignItems:   'flex-start',
              marginBottom: 22,
            }}
          >
            <span style={{ fontSize: '1rem', flexShrink: 0 }}>🔒</span>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize:   '0.82rem',
                color:      'rgba(255,255,255,0.45)',
                lineHeight: 1.65,
              }}
            >
              Payment is collected on-site at the venue. Your booking is
              guaranteed by reference number. Free cancellation up to 24 hours
              before your session.
            </div>
          </div>

          {/* Confirm button */}
          <button
            className="btn-neon"
            onClick={() => setConfirmed(true)}
            style={{
              width:          '100%',
              justifyContent: 'center',
              fontSize:       '0.80rem',
              padding:        '15px',
            }}
          >
            ✦ Confirm Booking
          </button>
        </div>
      )}
    </div>
  )
}