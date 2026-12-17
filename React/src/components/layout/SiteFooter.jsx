import { NavLink } from 'react-router-dom'
import { CHATBOT_FULL_SITE_URL, CLUB_CONTACT_LINKS } from '../../config/externalLinks'
import { NAVIGATION_ITEMS, ROUTE_PATHS } from '../../config/siteNavigation'
import './SiteFooter.css'

const CLUB_DESCRIPTION =
  'Helping people through our ideas and projects, while students can experience practical coding and build a portfolio.'

export default function SiteFooter() {
  // The chatbot link sits between the guide pages and "About Us".
  const guideItems = NAVIGATION_ITEMS.filter((item) => item.path !== ROUTE_PATHS.about)
  const aboutItem = NAVIGATION_ITEMS.find((item) => item.path === ROUTE_PATHS.about)

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Main.cpp</h4>
          <p>{CLUB_DESCRIPTION}</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {guideItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path}>{item.label}</NavLink>
              </li>
            ))}
            <li>
              <a href={CHATBOT_FULL_SITE_URL} target="_blank" rel="noreferrer">
                De Anza Chatbot
              </a>
            </li>
            <li>
              <NavLink to={aboutItem.path}>{aboutItem.label}</NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>
              <a href={CLUB_CONTACT_LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </li>
            <li>
              <a href={CLUB_CONTACT_LINKS.discord} target="_blank" rel="noreferrer">Discord</a>
            </li>
            <li>
              <a href={CLUB_CONTACT_LINKS.emailCompose} target="_blank" rel="noreferrer">Email Us</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Made with ❤️ by Main.cpp @ De Anza College</p>
      </div>
    </footer>
  )
}
