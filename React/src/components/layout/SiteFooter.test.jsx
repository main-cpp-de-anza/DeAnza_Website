import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import { sectionLink } from './sectionScrolling'
import SiteFooter from './SiteFooter'

test('renders club signoff, contributor credits, and link to project contributors', () => {
  render(
    <MemoryRouter>
      <SiteFooter />
    </MemoryRouter>,
  )

  expect(screen.getByText('Main.cpp - De Anza College')).toBeInTheDocument()
  const initiatedBy = screen.getByText('Idea Initiated by')
  expect(initiatedBy).toBeInTheDocument()
  expect(initiatedBy.nextElementSibling).toHaveTextContent('Esther (President) & Lydia (Vice-President)')
  expect(screen.getByText('Original Layout Designed by')).toBeInTheDocument()
  expect(screen.getByText('Web Developed & UI Refined')).toBeInTheDocument()
  expect(screen.getByText('Phong')).toBeInTheDocument()

  const othersLink = screen.getByRole('link', { name: 'others' })
  expect(othersLink).toHaveAttribute('href', sectionLink(ROUTE_PATHS.about, SECTION_IDS.about.contributors))
})
