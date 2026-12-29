import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  Laptop,
  ListChecks,
  Mail,
  Menu,
  Search,
  Shield,
  ShieldCheck,
  Target,
  Users,
  Video,
  X,
} from 'lucide-react'
import deanzaLogo from '../../assets/deanza-logo.png'
import { NAVIGATION_ITEMS, ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import { sectionLink } from './sectionScrolling'
import ThemeMenu from './ThemeMenu'
import './SiteHeader.css'

const SECTION_ICONS = {
  [SECTION_IDS.registration.priorityRegistration]: Clock,
  [SECTION_IDS.registration.pickingAProfessor]: Users,
  [SECTION_IDS.registration.registrationSteps]: ListChecks,
  [SECTION_IDS.registration.geRequirements]: GraduationCap,
  [SECTION_IDS.transferring.assist]: Search,
  [SECTION_IDS.transferring.transferAdmissionGuarantee]: ShieldCheck,
  [SECTION_IDS.transferring.honorsProgram]: Award,
  [SECTION_IDS.studentResources.canvas]: Laptop,
  [SECTION_IDS.studentResources.onlineClasses]: Video,
  [SECTION_IDS.studentResources.academicTech]: BookOpen,
  [SECTION_IDS.studentResources.campusSupport]: HeartHandshake,
  [SECTION_IDS.studentJobs.overview]: Briefcase,
  [SECTION_IDS.studentJobs.sscCdc]: BookOpen,
  [SECTION_IDS.studentJobs.villages]: Compass,
  [SECTION_IDS.studentJobs.oclPolice]: Shield,
  [SECTION_IDS.studentJobs.handshake]: FileText,
  [SECTION_IDS.about.ourGoal]: Target,
  [SECTION_IDS.about.activities]: Code2,
  [SECTION_IDS.about.contactInformation]: Mail,
  [SECTION_IDS.about.contributors]: Users,
}

// Menu items and their section links come from src/config/siteNavigation.js.

const SCROLLED_HEADER_THRESHOLD_PX = 8

// Short waits, so passing the mouse over the menu does not flash the lists and
// a small slip off a list does not close it.
const HOVER_OPEN_DELAY_MS = 100
const HOVER_CLOSE_DELAY_MS = 200

// isPinned: opened with a click, so it stays when the mouse leaves.
const CLOSED_DROPDOWN = { path: null, isPinned: false }

function sectionListId(prefix, path) {
  return `${prefix}-sections${path.replaceAll('/', '-')}`
}

// True when keyboard focus moved out of the element that listens for blur.
function hasFocusLeft(event) {
  return Boolean(event.relatedTarget) && !event.currentTarget.contains(event.relatedTarget)
}

// Links to the sections of one page.
function SectionLinks({ item, id, className, onNavigate }) {
  return (
    <ul id={id} className={className}>
      {item.sections.map((section) => {
        const Icon = SECTION_ICONS[section.id] || FileText
        return (
          <li key={section.id}>
            <Link className="nav-section-link" to={sectionLink(item.path, section.id)} onClick={onNavigate}>
              <span className="nav-section-icon" aria-hidden="true">
                <Icon size={15} />
              </span>
              <span className="nav-section-label">{section.label}</span>
              <ChevronRight className="nav-section-arrow" size={14} aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [desktopDropdown, setDesktopDropdown] = useState(CLOSED_DROPDOWN)
  const [openMobileSectionLists, setOpenMobileSectionLists] = useState({})

  const headerRef = useRef(null)
  const menuToggleRef = useRef(null)
  const hoverTimerRef = useRef(null)

  const closeDesktopDropdown = useCallback(() => {
    clearTimeout(hoverTimerRef.current)
    setDesktopDropdown(CLOSED_DROPDOWN)
  }, [])

  const closeMenus = useCallback(() => {
    closeDesktopDropdown()
    setIsMobileMenuOpen(false)
  }, [closeDesktopDropdown])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLLED_HEADER_THRESHOLD_PX)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => () => clearTimeout(hoverTimerRef.current), [])

  // Close open menus on a click outside the header or on Escape.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!headerRef.current.contains(event.target)) closeMenus()
    }
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      // Keep the keyboard user's place: back to the button that opened the menu.
      if (headerRef.current.contains(document.activeElement)) {
        const openButton = isMobileMenuOpen
          ? menuToggleRef.current
          : headerRef.current.querySelector('.nav-chevron-btn.is-open')
        openButton?.focus()
      }
      closeMenus()
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeMenus, isMobileMenuOpen])

  // The page behind the open mobile menu does not scroll. Growing the window
  // to the desktop menu closes it, so the page can never stay locked.
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined
    const handleResize = () => {
      if (getComputedStyle(menuToggleRef.current).display === 'none') setIsMobileMenuOpen(false)
    }
    document.documentElement.classList.add('has-open-mobile-menu')
    window.addEventListener('resize', handleResize)
    return () => {
      document.documentElement.classList.remove('has-open-mobile-menu')
      window.removeEventListener('resize', handleResize)
    }
  }, [isMobileMenuOpen])

  const handleHeaderBlur = (event) => {
    if (hasFocusLeft(event)) closeMenus()
  }

  const handleItemBlur = (event) => {
    if (hasFocusLeft(event)) closeDesktopDropdown()
  }

  const handleItemPointerEnter = (event, path) => {
    if (event.pointerType === 'touch') return
    clearTimeout(hoverTimerRef.current)
    if (desktopDropdown.path === path) return
    hoverTimerRef.current = setTimeout(
      () => setDesktopDropdown({ path, isPinned: false }),
      HOVER_OPEN_DELAY_MS,
    )
  }

  const handleItemPointerLeave = (event) => {
    if (event.pointerType === 'touch') return
    clearTimeout(hoverTimerRef.current)
    hoverTimerRef.current = setTimeout(
      () => setDesktopDropdown((current) => (current.isPinned ? current : CLOSED_DROPDOWN)),
      HOVER_CLOSE_DELAY_MS,
    )
  }

  // A click on the arrow of a list that hover opened keeps it open.
  const handleChevronClick = (path) => {
    clearTimeout(hoverTimerRef.current)
    setDesktopDropdown((current) =>
      current.path === path && current.isPinned ? CLOSED_DROPDOWN : { path, isPinned: true },
    )
  }

  const toggleMobileSectionList = (pagePath) => {
    setOpenMobileSectionLists((previous) => ({ ...previous, [pagePath]: !previous[pagePath] }))
  }

  return (
    <header
      ref={headerRef}
      className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}
      onBlur={handleHeaderBlur}
    >
      <div className="nav-container">
        <NavLink className="brand" to={ROUTE_PATHS.home} aria-label="De Anza Guide home" onClick={closeMenus}>
          <img src={deanzaLogo} alt="" width="44" height="44" />
          <span className="brand-name">De Anza Guide</span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Main">
          <ul>
            {NAVIGATION_ITEMS.map((item) => {
              const hasDropdown = item.sections.length > 1
              const isDropdownOpen = desktopDropdown.path === item.path
              const listId = sectionListId('desktop', item.path)

              return (
                <li
                  key={item.path}
                  className={`nav-item-wrapper ${item.path === ROUTE_PATHS.about ? 'is-set-apart' : ''}`}
                  onPointerEnter={hasDropdown ? (event) => handleItemPointerEnter(event, item.path) : undefined}
                  onPointerLeave={hasDropdown ? handleItemPointerLeave : undefined}
                  onBlur={handleItemBlur}
                >
                  <NavLink className="nav-page-link" to={item.path} onClick={closeMenus}>
                    {item.label}
                  </NavLink>
                  {hasDropdown && (
                    <button
                      type="button"
                      className={`nav-chevron-btn ${isDropdownOpen ? 'is-open' : ''}`}
                      aria-expanded={isDropdownOpen}
                      aria-controls={listId}
                      aria-label={`Toggle ${item.label} subsections`}
                      onClick={() => handleChevronClick(item.path)}
                    >
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                  )}

                  {hasDropdown && isDropdownOpen && (
                    <SectionLinks item={item} id={listId} className="nav-dropdown-menu" onNavigate={closeMenus} />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <ThemeMenu />

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          {isMobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile"
      >
        <ul>
          {NAVIGATION_ITEMS.map((item) => {
            const hasSectionList = item.sections.length > 1
            const isSectionListOpen = Boolean(openMobileSectionLists[item.path])
            const listId = sectionListId('mobile', item.path)

            return (
              <li key={item.path} className="mobile-nav-item">
                <div className="mobile-nav-header">
                  <NavLink to={item.path} onClick={closeMenus}>
                    <span className="mobile-nav-label">{item.label}</span>
                  </NavLink>
                  {hasSectionList && (
                    <button
                      type="button"
                      className={`mobile-chevron-btn ${isSectionListOpen ? 'is-open' : ''}`}
                      aria-expanded={isSectionListOpen}
                      aria-controls={listId}
                      aria-label={`Toggle ${item.label} subsections`}
                      onClick={() => toggleMobileSectionList(item.path)}
                    >
                      <ChevronDown size={20} aria-hidden="true" />
                    </button>
                  )}
                </div>

                {hasSectionList && isSectionListOpen && (
                  <SectionLinks item={item} id={listId} className="mobile-subsections" onNavigate={closeMenus} />
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
