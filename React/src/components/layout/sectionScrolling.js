import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const READER_INPUT_EVENTS = ['wheel', 'touchmove', 'keydown', 'mousedown']

let stopFollowing = () => {}

// Images above a section push it down when they load, so the scroll would stop
// short. Load them now and scroll again after each one, until the reader does
// something or another jump starts.
function followSectionWhileImagesLoad(section) {
  stopFollowing()
  const following = new AbortController()
  stopFollowing = () => following.abort()

  const imagesAbove = [...document.querySelectorAll('main img')].filter(
    (image) =>
      !image.complete && section.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_PRECEDING,
  )
  const options = { signal: following.signal, passive: true }
  for (const image of imagesAbove) {
    image.addEventListener('load', () => section.scrollIntoView({ behavior: 'smooth', block: 'start' }), options)
    image.loading = 'eager'
  }
  for (const eventName of READER_INPUT_EVENTS) {
    window.addEventListener(eventName, stopFollowing, options)
  }
}

// Scrolls to a section and moves keyboard focus there, so the next Tab
// continues from that section.
export function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (!section) return
  section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  section.tabIndex = -1
  section.focus({ preventScroll: true })
  followSectionWhileImagesLoad(section)
}

// Address of a section, for <Link to>. HashRouter shows it as
// "#/transferring#tag", so the link can be shared or opened in a new tab.
export function sectionLink(pagePath, sectionId) {
  return `${pagePath}#${sectionId}`
}

// Used once, in SiteLayout. After every navigation: go to the section named in
// the URL, or to the top of the page. Back and forward keep the browser's own
// scroll position.
export function useScrollAfterNavigation() {
  const { key, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    stopFollowing()
    if (hash) scrollToSection(hash.slice(1))
    else if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key, hash, navigationType])
}
