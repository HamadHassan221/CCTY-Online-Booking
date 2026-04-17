import { useState, useCallback } from 'react'

const INITIAL_STATE = {
  step: 0,
  bookingType: null,
  selectedPackage: null,
  selectedAddOns: [],
  selectedDate: 'Today',
  selectedSlot: null,
  showUpsell: false,
  pendingPackage: null,
}

export function useBookingFlow() {
  const [state, setState] = useState(INITIAL_STATE)

  const updateState = useCallback((patch) => {
    setState(prev => ({ ...prev, ...patch }))
  }, [])

  // Open booking modal fresh
  const startBooking = useCallback(() => {
    setState({ ...INITIAL_STATE, step: 1 })
  }, [])

  // Step 1 → Step 2
  const selectType = useCallback((type) => {
    updateState({ bookingType: type, step: 2 })
  }, [updateState])

  // Step 2 → upsell check or Step 4
  const selectPackage = useCallback((pkg) => {
    if (pkg.upsellTo) {
      updateState({
        pendingPackage: pkg,
        showUpsell: true,
      })
    } else {
      updateState({
        selectedPackage: pkg,
        pendingPackage: null,
        showUpsell: false,
        step: 4,
      })
    }
  }, [updateState])

  // Accept upsell → Step 4
  const acceptUpsell = useCallback((upgradedPkg) => {
    updateState({
      selectedPackage: upgradedPkg,
      pendingPackage: null,
      showUpsell: false,
      step: 4,
    })
  }, [updateState])

  // Decline upsell → Step 4 with original
  const declineUpsell = useCallback(() => {
    setState(prev => ({
      ...prev,
      selectedPackage: prev.pendingPackage,
      pendingPackage: null,
      showUpsell: false,
      step: 4,
    }))
  }, [])

  // Toggle add-on on/off
  const toggleAddOn = useCallback((addOn) => {
    setState(prev => {
      const exists = prev.selectedAddOns.find(a => a.id === addOn.id)
      return {
        ...prev,
        selectedAddOns: exists
          ? prev.selectedAddOns.filter(a => a.id !== addOn.id)
          : [...prev.selectedAddOns, addOn],
      }
    })
  }, [])

  // Select a date tab
  const selectDate = useCallback((date) => {
    updateState({ selectedDate: date, selectedSlot: null })
  }, [updateState])

  // Select a time slot → Step 6
  const selectSlot = useCallback((slot) => {
    updateState({ selectedSlot: slot, step: 6 })
  }, [updateState])

  // Jump to any step manually
  const goToStep = useCallback((step) => {
    updateState({ step })
  }, [updateState])

  // Full reset
  const reset = useCallback(() => {
    setState(INITIAL_STATE)
  }, [])

  // Derived totals
  const addOnsTotal = state.selectedAddOns.reduce((sum, a) => sum + a.price, 0)
  const totalPrice = (state.selectedPackage?.price ?? 0) + addOnsTotal

  return {
    // State
    step: state.step,
    bookingType: state.bookingType,
    selectedPackage: state.selectedPackage,
    selectedAddOns: state.selectedAddOns,
    selectedDate: state.selectedDate,
    selectedSlot: state.selectedSlot,
    showUpsell: state.showUpsell,
    pendingPackage: state.pendingPackage,

    // Derived
    addOnsTotal,
    totalPrice,

    // Actions
    startBooking,
    selectType,
    selectPackage,
    acceptUpsell,
    declineUpsell,
    toggleAddOn,
    selectDate,
    selectSlot,
    goToStep,
    reset,
  }
}