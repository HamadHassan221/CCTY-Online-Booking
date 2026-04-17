import { useState, useCallback } from 'react'

import './styles/global.css'
import './styles/animations.css'

import SplashScreen       from './components/SplashScreen.jsx'
import Navbar             from './components/Navbar.jsx'
import Sidebar            from './components/Sidebar.jsx'
import Hero               from './components/Hero.jsx'
import PackageSection     from './components/PackageSection.jsx'
import ExperiencesSection from './components/ExperiencesSection.jsx'
import BirthdaySection    from './components/BirthdaySection.jsx'
import ContactSection     from './components/ContactSection.jsx'
import BookingFlow        from './components/BookingFlow.jsx'
import UpsellPopup        from './components/UpsellPopup.jsx'

import { useBookingFlow } from './hooks/useBookingFlow.js'

export default function App() {
  const [splashDone,     setSplashDone]     = useState(false)
  const [sidebarOpen,    setSidebarOpen]    = useState(false)
  const [bookingOpen,    setBookingOpen]    = useState(false)

  const booking = useBookingFlow()

  /* ── Open booking modal ── */
  const openBooking = useCallback(() => {
    booking.startBooking()
    setBookingOpen(true)
  }, [booking])

  /* ── Close booking modal ── */
  const closeBooking = useCallback(() => {
    setBookingOpen(false)
  }, [])

  /* ── Called when user clicks a package card ── */
  const handleSelectPackage = useCallback((pkg) => {
    /* Normalize birthday packages (they don't have upsellTo) */
    const normalized = {
      upsellTo:  null,
      upsellMsg: null,
      ...pkg,
    }
    booking.selectPackage(normalized)

    /* If no upsell, open booking modal at step 4 */
    if (!normalized.upsellTo) {
      setBookingOpen(true)
    }
    /* If upsell exists, UpsellPopup renders via booking.showUpsell */
  }, [booking])

  /* ── Upsell: user accepts upgrade ── */
  const handleAcceptUpsell = useCallback((upgradedPkg) => {
    booking.acceptUpsell(upgradedPkg)
    setBookingOpen(true)
  }, [booking])

  /* ── Upsell: user declines, keeps original ── */
  const handleDeclineUpsell = useCallback(() => {
    booking.declineUpsell()
    setBookingOpen(true)
  }, [booking])

  /* ── Scroll to packages section ── */
  const scrollToPackages = useCallback(() => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  /* ── Toggle sidebar ── */
  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev)
  }, [])

  return (
    <>
      {/* ── Splash screen ── */}
      {!splashDone && (
        <SplashScreen onComplete={() => setSplashDone(true)} />
      )}

      {/* ── Ambient star layer ── */}
      <div className="stars-overlay" />

      {/* ── Global upsell popup ── */}
      {booking.showUpsell && booking.pendingPackage && (
        <UpsellPopup
          pendingPackage={booking.pendingPackage}
          onAccept={handleAcceptUpsell}
          onDecline={handleDeclineUpsell}
        />
      )}

      {/* ── Booking modal ── */}
      {bookingOpen && !booking.showUpsell && (
        <div
          className="modal-overlay"
          style={{ alignItems: 'flex-end', zIndex: 150 }}
        >
          {/* Backdrop */}
          <div
            className="modal-backdrop"
            onClick={closeBooking}
          />

          {/* Modal panel */}
          <div
            style={{
              position:       'relative',
              zIndex:         1,
              width:          '100%',
              maxWidth:       760,
              maxHeight:      '90vh',
              overflowY:      'auto',
              background:     'rgba(5, 9, 28, 0.98)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border:         '1px solid rgba(79, 195, 247, 0.16)',
              borderRadius:   '24px 24px 16px 16px',
              padding:        '34px',
              boxShadow:      `
                0 -16px 80px rgba(0,0,0,0.50),
                0 0 100px rgba(79,195,247,0.05)
              `,
              animation:      'slideUpModal 0.42s cubic-bezier(0.34,1.56,0.64,1) both',
            }}
          >
            {/* Top glow */}
            <div
              style={{
                position:   'absolute',
                top:        -1,
                left:       '8%',
                right:      '8%',
                height:     1,
                background: 'linear-gradient(90deg, transparent, rgba(79,195,247,0.58), rgba(192,132,252,0.58), transparent)',
              }}
            />

            {/* Modal header */}
            <div
              style={{
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'space-between',
                marginBottom:   30,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily:    'var(--font-mono)',
                    fontSize:      '0.58rem',
                    color:         'var(--neon-blue)',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    marginBottom:  4,
                  }}
                >
                  ◈ Booking System
                </div>
                <div
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      '1.18rem',
                    fontWeight:    900,
                    color:         '#ffffff',
                    letterSpacing: '0.04em',
                  }}
                >
                  COSMO CITY BOOKING
                </div>
              </div>

              <button
                onClick={closeBooking}
                aria-label="Close booking"
                style={{
                  width:          40,
                  height:         40,
                  borderRadius:   10,
                  background:     'rgba(255,255,255,0.04)',
                  border:         '1px solid rgba(255,255,255,0.08)',
                  color:          'rgba(255,255,255,0.40)',
                  cursor:         'pointer',
                  fontSize:       '1.05rem',
                  display:        'flex',
                  alignItems:     'center',
                  justifyContent: 'center',
                  transition:     'var(--tr)',
                  flexShrink:     0,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color       = 'rgba(255,255,255,0.85)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color       = 'rgba(255,255,255,0.40)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                }}
              >
                ✕
              </button>
            </div>

            {/* Booking flow steps */}
            <BookingFlow
              step={booking.step}
              bookingType={booking.bookingType}
              selectedPackage={booking.selectedPackage}
              selectedAddOns={booking.selectedAddOns}
              selectedDate={booking.selectedDate}
              selectedSlot={booking.selectedSlot}
              totalPrice={booking.totalPrice}
              onSelectType={booking.selectType}
              onSelectPackage={booking.selectPackage}
              onToggleAddOn={booking.toggleAddOn}
              onSelectDate={booking.selectDate}
              onSelectSlot={booking.selectSlot}
              onGoToStep={booking.goToStep}
              onClose={closeBooking}
              onReset={booking.reset}
            />
          </div>
        </div>
      )}

      {/* ── Main app shell ── */}
      <div className="app-shell">

        <Navbar
          onBookNow={openBooking}
          onToggleSidebar={toggleSidebar}
        />

        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onBookNow={openBooking}
        />

        <main className="main-content">

          <Hero
            onBookNow={openBooking}
            onExplore={scrollToPackages}
          />

          <div className="cosmos-divider" />

          <PackageSection
            onSelectPackage={handleSelectPackage}
          />

          <div className="cosmos-divider" />

          <ExperiencesSection
            onBookNow={openBooking}
          />

          <div className="cosmos-divider" />

          <BirthdaySection
            onSelectPackage={handleSelectPackage}
          />

          <div className="cosmos-divider" />

          <ContactSection />

          {/* Site footer */}
          <footer className="site-footer">
            <div>
              <span className="footer-logo-a">COSMO</span>
              <span className="footer-logo-b">CITY</span>
            </div>
            <div className="footer-copy">
              © 2025 Cosmo City · Cairo, Egypt · All rights reserved
            </div>
          </footer>
        </main>
      </div>
    </>
  )
}