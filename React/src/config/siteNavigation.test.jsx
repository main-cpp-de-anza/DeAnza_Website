// Guards the link between the header menu and the pages: every section listed
// in NAVIGATION_ITEMS must exist as an element id on its page. If this fails,
// a page lost or renamed a section id; use SECTION_IDS instead of a raw string.
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AppRoutes from '../AppRoutes'
import { NAVIGATION_ITEMS } from './siteNavigation'

const sectionLinks = NAVIGATION_ITEMS.flatMap((item) =>
  item.sections.map((section) => [item.path, section.id]),
)

test.each(sectionLinks)('page %s has an element with id "%s"', (path, sectionId) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  expect(document.getElementById(sectionId)).not.toBeNull()
})

test('every navigation path and section id is unique', () => {
  const paths = NAVIGATION_ITEMS.map((item) => item.path)
  const sectionIds = sectionLinks.map(([, id]) => id)
  expect(new Set(paths).size).toBe(paths.length)
  expect(new Set(sectionIds).size).toBe(sectionIds.length)
})
