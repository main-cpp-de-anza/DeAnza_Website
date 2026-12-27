import { useEffect, useState } from 'react'

const MIN_SCROLL_STEP = 8 // px; ignores tiny jitters from touch scrolling
const NEAR_EDGE = 80 // px from the top or bottom of the page

// True while the visitor is scrolling down the page (not near its top or end).
// The chat button uses it to step aside on phones so it never sits on text.
export default function useIsScrollingDown() {
  const [isScrollingDown, setIsScrollingDown] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      const y = window.scrollY
      const pageEnd = document.documentElement.scrollHeight - window.innerHeight
      if (y < NEAR_EDGE || y > pageEnd - NEAR_EDGE) {
        setIsScrollingDown(false)
      } else if (Math.abs(y - lastY) >= MIN_SCROLL_STEP) {
        setIsScrollingDown(y > lastY)
      } else {
        return
      }
      lastY = y
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return isScrollingDown
}
