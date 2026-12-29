import { useRef, useState } from 'react'
import { ChevronRight, List, MapPin, Search, X } from 'lucide-react'
import PageIntro from '../../components/ui/PageIntro'
import { ROUTE_PATHS } from '../../config/siteNavigation'
import CampusSvgMap from './CampusSvgMap'
import {
  CAMPUS_CATEGORIES,
  CAMPUS_LOCATIONS,
  DEFAULT_LOCATION_ID,
  DEFAULT_OPEN_CATEGORIES,
  matchesLocationQuery,
} from './campusLocations'
import './CampusMapPage.css'

const MOBILE_MEDIA_QUERY = '(max-width: 48em)'

function getDefaultOpenCategories() {
  const isMobile =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(MOBILE_MEDIA_QUERY).matches

  return isMobile
    ? new Set(DEFAULT_OPEN_CATEGORIES)
    : new Set(CAMPUS_CATEGORIES.map((category) => category.id))
}

export default function CampusMapPage() {
  const [selectedId, setSelectedId] = useState(DEFAULT_LOCATION_ID)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [mapHoveredId, setMapHoveredId] = useState(null)
  const [listHoveredId, setListHoveredId] = useState(null)
  const [openCategories, setOpenCategories] = useState(getDefaultOpenCategories)
  const [isMobileBrowseOpen, setIsMobileBrowseOpen] = useState(false)
  const [isMobileResultsOpen, setIsMobileResultsOpen] = useState(false)
  const searchInputRef = useRef(null)

  const trimmedQuery = query.trim()
  const isSearching = trimmedQuery.length > 0

  const handleSelectFromMap = (locationId) => {
    setSelectedId(locationId)
    const loc = CAMPUS_LOCATIONS.find((item) => item.id === locationId)
    if (loc) {
      if (activeCategory !== 'all' && loc.categoryId !== activeCategory) {
        setActiveCategory('all')
      }
      setOpenCategories((prev) => {
        if (prev.has(loc.categoryId)) return prev
        const next = new Set(prev)
        next.add(loc.categoryId)
        return next
      })
    }
  }

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId)
    setQuery('')
    if (categoryId !== 'all') {
      setOpenCategories(new Set([categoryId]))
      const first = CAMPUS_LOCATIONS.find((loc) => loc.categoryId === categoryId)
      if (first) {
        setSelectedId(first.id)
      }
    }
  }

  const toggleCategory = (categoryId) => {
    const isOpening = !openCategories.has(categoryId)
    setOpenCategories((prev) => {
      const next = new Set(prev)
      if (isOpening) {
        next.add(categoryId)
      } else {
        next.delete(categoryId)
      }
      return next
    })
    if (isOpening) {
      setActiveCategory(categoryId)
      const first = CAMPUS_LOCATIONS.find((loc) => loc.categoryId === categoryId)
      if (first) {
        setSelectedId(first.id)
      }
    } else if (activeCategory === categoryId) {
      setActiveCategory('all')
    }
  }

  const handleSelectFromList = (locationId) => {
    setSelectedId(locationId)
    setIsMobileBrowseOpen(false)
    setIsMobileResultsOpen(false)
    searchInputRef.current?.blur()
  }

  const searchResults = isSearching
    ? CAMPUS_LOCATIONS.filter((loc) => matchesLocationQuery(loc, trimmedQuery))
    : []

  const highlightedIds = isSearching
    ? new Set(searchResults.map((loc) => loc.id))
    : openCategories.size < CAMPUS_CATEGORIES.length
      ? new Set(
          CAMPUS_LOCATIONS.filter((loc) => openCategories.has(loc.categoryId)).map(
            (loc) => loc.id,
          ),
        )
      : new Set()

  const renderLocationRow = (loc) => {
    const isSelected = loc.id === selectedId
    const isHovered = (loc.id === mapHoveredId || loc.id === listHoveredId) && !isSelected
    const rowClasses = [
      'campus-map-row',
      isSelected ? 'campus-map-row-selected' : '',
      isHovered ? 'campus-map-row-hovered' : '',
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <li
        key={loc.id}
        className={rowClasses}
        onMouseEnter={() => setListHoveredId(loc.id)}
        onMouseLeave={() => setListHoveredId((prev) => (prev === loc.id ? null : prev))}
      >
        <button
          type="button"
          className="campus-map-row-select"
          onClick={() => handleSelectFromList(loc.id)}
          onFocus={() => setListHoveredId(loc.id)}
          onBlur={() => setListHoveredId((prev) => (prev === loc.id ? null : prev))}
          aria-pressed={isSelected}
        >
          <span className="campus-map-badge">{loc.code}</span>
          <span className="campus-map-row-text">
            <strong>{loc.name}</strong>
            <span className="campus-map-row-desc">{loc.description}</span>
          </span>
        </button>
        <a
          className="campus-map-row-link"
          href={loc.mapUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${loc.name} in Google Maps`}
        >
          <MapPin size={13} aria-hidden="true" />
          <span>Maps</span>
        </a>
      </li>
    )
  }

  return (
    <article className="page-container guide-page campus-map-page">
      <PageIntro path={ROUTE_PATHS.campusMap} title="Campus Map" brushedWords="Map">
        Find buildings, room codes, and student services at De Anza College. Click a building on the map or search below.
      </PageIntro>

      <div className="campus-map-layout">
        <CampusSvgMap
          locations={CAMPUS_LOCATIONS}
          categories={CAMPUS_CATEGORIES}
          selectedId={selectedId}
          activeCategory={activeCategory}
          highlightedIds={highlightedIds}
          mapHoveredId={mapHoveredId}
          listHoveredId={listHoveredId}
          onSelectLocation={handleSelectFromMap}
          onSelectCategory={handleSelectCategory}
          onMapHoverLocation={setMapHoveredId}
        />

        <section className="guide-section campus-map-directory" aria-labelledby="campus-map-directory-title">
          <h2 id="campus-map-directory-title">Find a Place</h2>

          <div className="campus-map-search-bar">
            <div className="campus-map-search">
              <Search size={16} aria-hidden="true" className="campus-map-search-icon" />
              <label className="visually-hidden" htmlFor="campus-map-search-input">
                Search buildings, room codes, or services
              </label>
              <input
                ref={searchInputRef}
                id="campus-map-search-input"
                type="search"
                value={query}
                onChange={(event) => {
                  const next = event.target.value
                  setQuery(next)
                  setIsMobileResultsOpen(next.trim().length > 0)
                }}
                onFocus={() => {
                  if (isSearching) {
                    setIsMobileResultsOpen(true)
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    setIsMobileBrowseOpen(false)
                    setIsMobileResultsOpen(false)
                    searchInputRef.current?.blur()
                  }
                }}
                placeholder="Type room code (S34, AT204) or place..."
              />
              {isSearching && (
                <button
                  type="button"
                  className="campus-map-search-clear"
                  onClick={() => {
                    setQuery('')
                    setIsMobileResultsOpen(false)
                  }}
                  aria-label="Clear search"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              className={`campus-map-browse-toggle${isMobileBrowseOpen ? ' is-open' : ''}`}
              aria-expanded={isMobileBrowseOpen}
              aria-controls="campus-map-directory-body"
              onClick={() => {
                if (isSearching) {
                  setQuery('')
                  setIsMobileResultsOpen(false)
                  setIsMobileBrowseOpen(true)
                } else {
                  setIsMobileBrowseOpen((prev) => !prev)
                }
              }}
            >
              <List size={16} aria-hidden="true" />
              <span>Places</span>
            </button>
          </div>

          <div
            id="campus-map-directory-body"
            className={`campus-map-directory-body${
              isMobileBrowseOpen || (isSearching && isMobileResultsOpen) ? ' is-mobile-open' : ''
            }`}
          >
            {isSearching ? (
              searchResults.length > 0 ? (
                <ul className="campus-map-list campus-map-search-results">
                  {searchResults.map(renderLocationRow)}
                </ul>
              ) : (
                <div className="campus-map-empty">
                  <p>No places match &quot;{trimmedQuery}&quot;.</p>
                  <button
                    type="button"
                    className="campus-map-empty-reset"
                    onClick={() => setQuery('')}
                  >
                    Clear search
                  </button>
                </div>
              )
            ) : (
              <div className="campus-map-groups">
                {CAMPUS_CATEGORIES.map((category) => {
                  const items = CAMPUS_LOCATIONS.filter((loc) => loc.categoryId === category.id)
                  const isOpen = openCategories.has(category.id)
                  const panelId = `campus-map-group-${category.id}`

                  return (
                    <div key={category.id} className="campus-map-group">
                      <button
                        type="button"
                        className="campus-map-group-toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleCategory(category.id)}
                      >
                        <span className="campus-map-group-label">{category.label}</span>
                        <span className="campus-map-group-meta">
                          <span>{items.length} places</span>
                          <ChevronRight size={16} aria-hidden="true" className="campus-map-chevron" />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        className={`campus-map-group-panel${isOpen ? ' is-open' : ''}`}
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                      >
                        <div className="campus-map-group-panel-inner">
                          <ul className="campus-map-list">
                            {items.map(renderLocationRow)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </article>
  )
}
