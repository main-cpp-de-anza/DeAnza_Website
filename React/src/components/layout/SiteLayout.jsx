import { useRef } from 'react'
import ChatbotWidget from '../chatbot/ChatbotWidget'
import { useScrollAfterNavigation } from './sectionScrolling'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import './SiteLayout.css'

// Frame shared by every page: skip button, header, page content, floating chatbot, footer.
export default function SiteLayout({ children }) {
  const mainRef = useRef(null)
  useScrollAfterNavigation()

  return (
    <div className="site-layout">
      {/* A button, not href="#main-content": HashRouter owns the URL hash. */}
      <button type="button" className="skip-to-content" onClick={() => mainRef.current.focus()}>
        Skip to content
      </button>
      <SiteHeader />
      <main id="main-content" ref={mainRef} tabIndex={-1}>{children}</main>
      <ChatbotWidget />
      <SiteFooter />
    </div>
  )
}
