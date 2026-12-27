import { ArrowUpRight } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import mainCppLogo from '../../assets/deanza-logo.png'
import { CHATBOT_FULL_SITE_URL, CLUB_CONTACT_LINKS } from '../../config/externalLinks'
import { NAVIGATION_ITEMS, ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import { sectionLink } from './sectionScrolling'
import './SiteFooter.css'

const CLUB_DESCRIPTION =
  'Helping people through our ideas and projects, while students can experience practical coding and build a portfolio.'

// Link that opens a new tab, marked with a small arrow.
function ExternalFooterLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}

export default function SiteFooter() {
  // The chatbot link sits between the guide pages and "About Us".
  const guideItems = NAVIGATION_ITEMS.filter((item) => item.path !== ROUTE_PATHS.about)
  const aboutItem = NAVIGATION_ITEMS.find((item) => item.path === ROUTE_PATHS.about)

  return (
    <footer className="site-footer" aria-label="Site footer">
      <svg className="site-footer-hill" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120H1440V34C1200 92 960 84 700 52C450 22 220 24 0 70Z" fill="var(--mint)" />
        <path
          d="M0 54C220 8 450 6 700 36C960 68 1200 76 1440 18"
          fill="none"
          stroke="var(--hill-stroke)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="footer-grid">
        <div className="footer-col">
          <div className="footer-club">
            <img src={mainCppLogo} alt="" width="40" height="40" />
            <h2 className="footer-heading">Main.cpp</h2>
          </div>
          <p>{CLUB_DESCRIPTION}</p>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Quick Links</h2>
          <ul>
            {guideItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path}>{item.label}</NavLink>
              </li>
            ))}
            <li>
              <ExternalFooterLink href={CHATBOT_FULL_SITE_URL}>De Anza Chatbot</ExternalFooterLink>
            </li>
            <li>
              <NavLink to={aboutItem.path}>{aboutItem.label}</NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Connect</h2>
          <ul>
            <li>
              <ExternalFooterLink href={CLUB_CONTACT_LINKS.instagram}>Instagram</ExternalFooterLink>
            </li>
            <li>
              <ExternalFooterLink href={CLUB_CONTACT_LINKS.discord}>Discord</ExternalFooterLink>
            </li>
            <li>
              <ExternalFooterLink href={CLUB_CONTACT_LINKS.emailCompose}>Email</ExternalFooterLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-signoff">Main.cpp - De Anza College</p>
        <dl className="footer-credits">
          <dt>Idea Initiated by</dt>
          <dd>
            Esther <span className="footer-role-note">(President)</span> &amp; Lydia{' '}
            <span className="footer-role-note">(Vice-President)</span>
          </dd>
          <dt>Original Layout Designed by</dt>
          <dd>
            Esther, Lydia, Nichelle, Tristan, Phong, and{' '}
            <Link
              className="footer-credit-link"
              to={sectionLink(ROUTE_PATHS.about, SECTION_IDS.about.contributors)}
            >
              others
            </Link>
          </dd>
          <dt>Web Developed &amp; UI Refined</dt>
          <dd>Phong</dd>
        </dl>
      </div>
    </footer>
  )
}
