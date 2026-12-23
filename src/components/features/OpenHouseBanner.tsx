import { useState } from 'react'
import { Link } from 'react-router-dom'

const BANNER_DISMISSED_KEY = 'openHouseBannerDismissed2027'

const OpenHouseBanner = () => {
  const [isDismissed, setIsDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(BANNER_DISMISSED_KEY) === 'true'
    } catch {
      return false
    }
  })

  const handleDismiss = () => {
    setIsDismissed(true)
    try {
      sessionStorage.setItem(BANNER_DISMISSED_KEY, 'true')
    } catch {
      // Dismiss the banner for the current page when session storage is unavailable.
    }
  }

  if (isDismissed) return null

  return (
    <div className="open-house-banner">
      <div className="open-house-banner-content">
        <span className="open-house-banner-label">✨ Open House</span>
        <span className="open-house-banner-divider">|</span>
        <span className="open-house-banner-dates">
          <span className="open-house-date">Sat, Jan 30, 10am–12pm</span>
          <span className="open-house-banner-dot">•</span>
          <span className="open-house-date">Sat, Feb 6, 10am–12pm</span>
        </span>
        <Link to="/#enrollment" className="open-house-banner-cta">
          Learn More
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>
      <button 
        className="open-house-banner-close" 
        onClick={handleDismiss}
        aria-label="Dismiss banner"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>
  )
}

export default OpenHouseBanner
