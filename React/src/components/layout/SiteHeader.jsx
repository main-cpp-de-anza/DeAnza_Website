import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import deanzaLogo from '../../assets/deanza-logo.png'
import { NAVIGATION_ITEMS, ROUTE_PATHS } from '../../config/siteNavigation'
import './SiteHeader.css'

// Menu items and their section links come from src/config/siteNavigation.js.

const SCROLLED_HEADER_THRESHOLD_PX = 20
// Time for a newly opened page to render before scrolling to one of its sections.
const SCROLL_AFTER_NAVIGATION_DELAY_MS = 150

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDesktopDropdownPath, setOpenDesktopDropdownPath] = useState(null)
  const [openMobileSectionLists, setOpenMobileSectionLists] = useState({})

  const location = useLocation()
  const navigate = useNavigate()
  const headerNavRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLLED_HEADER_THRESHOLD_PX)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the desktop dropdown when the user clicks anywhere outside the header.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerNavRef.current && !headerNavRef.current.contains(event.target)) {
        setOpenDesktopDropdownPath(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const goToSection = (pagePath, sectionId) => {
    setIsMobileMenuOpen(false)
    setOpenDesktopDropdownPath(null)

    if (location.pathname === pagePath) {
      scrollToSection(sectionId)
    } else {
      navigate(pagePath)
      setTimeout(() => scrollToSection(sectionId), SCROLL_AFTER_NAVIGATION_DELAY_MS)
    }
  }

  const toggleMobileSectionList = (pagePath) => {
    setOpenMobileSectionLists((previous) => ({ ...previous, [pagePath]: !previous[pagePath] }))
  }

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <nav className="site-nav" ref={headerNavRef}>
        <div className="nav-container">
          <NavLink className="brand" to={ROUTE_PATHS.home} aria-label="De Anza home">
            <img src={deanzaLogo} alt="De Anza College" />
          </NavLink>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAVIGATION_ITEMS.map((item) => {
              const hasSections = item.sections.length > 0
              const isDropdownOpen = openDesktopDropdownPath === item.path

              return (
                <div key={item.path} className="nav-item-wrapper">
                  <div className="nav-item-header">
                    <NavLink to={item.path} onClick={() => setOpenDesktopDropdownPath(null)}>
                      {item.label}
                    </NavLink>
                    {hasSections && (
                      <button
                        type="button"
                        className={`nav-chevron-btn ${isDropdownOpen ? 'is-open' : ''}`}
                        aria-expanded={isDropdownOpen}
                        aria-label={`Toggle ${item.label} subsections`}
                        onClick={(event) => {
                          event.preventDefault()
                          event.stopPropagation()
                          setOpenDesktopDropdownPath(isDropdownOpen ? null : item.path)
                        }}
                      >
                        <ChevronDown size={16} />
                      </button>
                    )}
                  </div>

                  {hasSections && isDropdownOpen && (
                    <div className="nav-dropdown-menu" role="menu">
                      {item.sections.map((section) => (
                        <button
                          key={section.id}
                          type="button"
                          className="nav-dropdown-item"
                          onClick={() => goToSection(item.path, section.id)}
                        >
                          {section.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <button
            className="menu-toggle"
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <nav
            id="mobile-menu"
            className={`mobile-nav ${isMobileMenuOpen ? 'is-open' : ''}`}
            aria-label="Mobile navigation"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const hasSections = item.sections.length > 0
              const isSectionListOpen = Boolean(openMobileSectionLists[item.path])

              return (
                <div key={item.path} className="mobile-nav-item">
                  <div className="mobile-nav-header">
                    <NavLink to={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                      {item.label}
                    </NavLink>
                    {hasSections && (
                      <button
                        type="button"
                        className={`mobile-chevron-btn ${isSectionListOpen ? 'is-open' : ''}`}
                        aria-label={`Toggle ${item.label} subsections`}
                        onClick={() => toggleMobileSectionList(item.path)}
                      >
                        <ChevronDown size={20} />
                      </button>
                    )}
                  </div>

                  {hasSections && isSectionListOpen && (
                    <div className="mobile-subsections">
                      {item.sections.map((section) => (
                        <button
                          key={section.id}
                          type="button"
                          className="mobile-subsection-item"
                          onClick={() => goToSection(item.path, section.id)}
                        >
                          {section.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
      </nav>
    </header>
  )
}
