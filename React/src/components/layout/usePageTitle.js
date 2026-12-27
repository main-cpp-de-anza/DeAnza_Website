import { useEffect } from 'react'

const SITE_NAME = 'De Anza Guide'

// Sets the browser tab title for the current page, e.g. "VTA SmartPass | De Anza Guide".
export default function usePageTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${SITE_NAME}` : `${SITE_NAME} | Main.cpp`
  }, [pageTitle])
}
