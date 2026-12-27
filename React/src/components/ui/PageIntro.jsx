import usePageTitle from '../layout/usePageTitle'
import { scrollToSection } from '../layout/sectionScrolling'
import { NAVIGATION_ITEMS } from '../../config/siteNavigation'
import BrushUnderline from './BrushUnderline'
import PageHills from './PageHills'
import './PageIntro.css'

// Top of every page except Home: the page title (h1), a one-line summary and,
// when the page has 2+ sections in the menu, an "On this page" trail that
// scrolls to them (each section's label and `detail` from siteNavigation.js). `path` is the page's ROUTE_PATHS entry; leave it out for no list.
// `brushedWords` are the last words of the title: they get the brush stroke and the page
// gets the same mint hill top as Home (needs the .guide-page class around it).
// `tabTitle` is only for a page whose browser-tab title differs from its h1.
export default function PageIntro({ path, title, brushedWords, tabTitle = title, children }) {
  usePageTitle(tabTitle)
  const sections = NAVIGATION_ITEMS.find((item) => item.path === path)?.sections ?? []
  const hasBrushedSuffix = Boolean(brushedWords && title.endsWith(brushedWords))

  return (
    <header className={brushedWords ? 'page-intro page-intro-on-hills' : 'page-intro'}>
      {brushedWords && <PageHills className="page-intro-hills" />}
      <h1>
        {hasBrushedSuffix ? (
          <>
            {title.slice(0, -brushedWords.length)}
            <BrushUnderline>{brushedWords}</BrushUnderline>
          </>
        ) : (
          title
        )}
      </h1>
      {children && <p className="page-intro-lead">{children}</p>}

      {sections.length > 1 && (
        <nav className="page-intro-toc" aria-label="On this page">
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <button type="button" onClick={() => scrollToSection(section.id)}>
                  <span className="page-intro-toc-dot" aria-hidden="true" />
                  <span className="page-intro-toc-label">{section.label}</span>{' '}
                  <span className="page-intro-toc-detail">{section.detail}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
