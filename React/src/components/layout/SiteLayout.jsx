import ChatbotWidget from '../chatbot/ChatbotWidget'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import './SiteLayout.css'

// Frame shared by every page: header, page content, floating chatbot, footer.
export default function SiteLayout({ children }) {
  return (
    <div className="site-layout">
      <SiteHeader />
      <main id="main-content">{children}</main>
      <ChatbotWidget />
      <SiteFooter />
    </div>
  )
}
