import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CampusMapPage from './CampusMapPage'

test('renders h1, h2, and interactive campus map', () => {
  render(<CampusMapPage />)
  expect(screen.getByRole('heading', { level: 1, name: 'Campus Map' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: 'Find a Place' })).toBeInTheDocument()
  expect(screen.getByRole('group', { name: 'Interactive De Anza College campus map' })).toBeInTheDocument()
})

test('all directory groups are expanded by default on desktop without spotlighting all buildings', () => {
  render(<CampusMapPage />)

  expect(screen.getByRole('button', { name: /Student Resources/i })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: /Classroom Quads & Buildings/i })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: /Parking & VTA Transit/i })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: /Athletics & Fields/i })).toHaveAttribute('aria-expanded', 'true')

  expect(screen.getByRole('link', { name: 'Open Registration & Student Services in Google Maps' })).toHaveAttribute(
    'href',
    'https://maps.app.goo.gl/ohuxoV8d51iN2Y3z5',
  )
  expect(screen.getByRole('link', { name: 'Open Tennis Court in Google Maps' })).toHaveAttribute(
    'href',
    'https://maps.app.goo.gl/DhHkRStSGSjnJjvm6',
  )

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const hinsonNode = within(map).getByRole('button', { name: /Hinson Campus Center:/i })
  const libraryNode = within(map).getByRole('button', { name: /De Anza College Library:/i })
  const atcNode = within(map).getByRole('button', { name: /Advanced Technology Center:/i })

  expect(hinsonNode).toHaveClass('campus-svg-node-selected')
  expect(libraryNode).not.toHaveClass('campus-svg-node-spotlight')
  expect(atcNode).not.toHaveClass('campus-svg-node-spotlight')
  expect(atcNode).not.toHaveClass('campus-svg-node-dimmed')
})

test('toggling a group hides and reveals its Google Maps links with target=_blank', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const athleticsToggle = screen.getByRole('button', { name: /Athletics & Fields/i })
  expect(screen.getByRole('link', { name: 'Open Tennis Court in Google Maps' })).toBeInTheDocument()

  await user.click(athleticsToggle)
  expect(screen.queryByRole('link', { name: 'Open Tennis Court in Google Maps' })).not.toBeInTheDocument()

  await user.click(athleticsToggle)
  const tennisLink = screen.getByRole('link', { name: 'Open Tennis Court in Google Maps' })
  expect(tennisLink).toHaveAttribute('href', 'https://maps.app.goo.gl/DhHkRStSGSjnJjvm6')
  expect(tennisLink).toHaveTextContent('Maps')

  for (const link of screen.getAllByRole('link')) {
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  }
})

test('clicking a building on the SVG map selects it, pins its popover with a Maps link, and expands its category', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const sQuadNode = within(map).getByRole('button', { name: /S Quad Building:/i })
  await user.hover(sQuadNode)
  await user.click(sQuadNode)
  await user.unhover(sQuadNode)

  expect(sQuadNode).toHaveAttribute('aria-pressed', 'true')
  expect(sQuadNode).toHaveClass('campus-svg-node-selected')
  expect(screen.getByRole('button', { name: /Classroom Quads & Buildings/i })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.queryByRole('link', { name: 'Google Maps' })).not.toBeInTheDocument()

  const popoverLink = within(map).getByRole('link', { name: 'Open S Quad Building in Google Maps (map popover)' })
  expect(popoverLink).toHaveAttribute('target', '_blank')
  expect(popoverLink).toHaveAttribute('rel', 'noreferrer')

  await user.click(within(map).getByRole('button', { name: 'Close building details' }))
  expect(within(map).queryByRole('link', { name: /map popover/i })).not.toBeInTheDocument()
})

test('searching a room code filters across all categories', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const directory = screen.getByRole('region', { name: 'Find a Place' })
  const searchInput = screen.getByLabelText('Search buildings, room codes, or services')
  await user.type(searchInput, 'AT204')
  expect(within(directory).getByRole('button', { name: /Advanced Technology Center/i })).toBeInTheDocument()
  expect(within(directory).queryByRole('button', { name: /Hinson Campus Center/i })).not.toBeInTheDocument()

  await user.clear(searchInput)
  await user.type(searchInput, 'S34')
  expect(within(directory).getByRole('button', { name: /S Quad Building/i })).toBeInTheDocument()
})

test('category filter chips spotlight buildings and open the matching directory group', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const filters = screen.getByRole('group', { name: 'Filter map by category' })
  const classroomsChip = within(filters).getByRole('button', { name: 'Classrooms (8)' })
  await user.click(classroomsChip)

  expect(classroomsChip).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: /Classroom Quads & Buildings/i })).toHaveAttribute('aria-expanded', 'true')

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const libraryNode = within(map).getByRole('button', { name: /De Anza College Library:/i })
  expect(libraryNode).not.toHaveClass('campus-svg-node-spotlight')
  expect(libraryNode).not.toHaveClass('campus-svg-node-dimmed')

  const atcNode = within(map).getByRole('button', { name: /Advanced Technology Center:/i })
  const sQuadNode = within(map).getByRole('button', { name: /S Quad Building:/i })
  expect(atcNode).toHaveClass('campus-svg-node-selected')
  expect(sQuadNode).toHaveClass('campus-svg-node-spotlight')
  expect(sQuadNode).not.toHaveClass('campus-svg-node-dimmed')
})

test('hovering a sidebar row turns its building dark green without showing the popover', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const directory = screen.getByRole('region', { name: 'Find a Place' })
  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })

  const libraryRowBtn = within(directory).getByRole('button', { name: /De Anza College Library/i })
  const libraryNode = within(map).getByRole('button', { name: /De Anza College Library:/i })

  expect(within(map).queryByRole('link', { name: /map popover/i })).not.toBeInTheDocument()

  await user.hover(libraryRowBtn)
  expect(libraryNode).toHaveClass('campus-svg-node-list-hovered')
  expect(within(map).queryByRole('link', { name: /map popover/i })).not.toBeInTheDocument()

  await user.unhover(libraryRowBtn)
  expect(libraryNode).not.toHaveClass('campus-svg-node-list-hovered')
})

test('hovering a building on the map shows the top pin popover with Maps link and hides on unhover', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const libraryNode = within(map).getByRole('button', { name: /De Anza College Library:/i })

  expect(within(map).queryByRole('link', { name: /map popover/i })).not.toBeInTheDocument()

  await user.hover(libraryNode)
  expect(libraryNode).toHaveClass('campus-svg-node-hovered')
  expect(within(map).getByRole('link', { name: 'Open De Anza College Library in Google Maps (map popover)' })).toBeInTheDocument()

  await user.unhover(libraryNode)
  expect(libraryNode).not.toHaveClass('campus-svg-node-hovered')
  expect(within(map).queryByRole('link', { name: /map popover/i })).not.toBeInTheDocument()
})

test('opening a sidebar category selects its first building in dark green and spotlights expanded groups in light green', () => {
  render(<CampusMapPage />)

  // Collapse Parking & Athletics and toggle Classrooms off then on to test partial-group spotlighting.
  fireEvent.click(screen.getByRole('button', { name: /Parking & VTA Transit/i }))
  fireEvent.click(screen.getByRole('button', { name: /Athletics & Fields/i }))
  fireEvent.click(screen.getByRole('button', { name: /Classroom Quads & Buildings/i }))
  fireEvent.click(screen.getByRole('button', { name: /Classroom Quads & Buildings/i }))

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const atcNode = within(map).getByRole('button', { name: /Advanced Technology Center:/i })
  const sQuadNode = within(map).getByRole('button', { name: /S Quad Building:/i })
  const libraryNode = within(map).getByRole('button', { name: /De Anza College Library:/i })
  const flintNode = within(map).getByRole('button', { name: /Flint Center Parking Structure:/i })

  expect(atcNode).toHaveClass('campus-svg-node-selected')
  expect(sQuadNode).toHaveClass('campus-svg-node-spotlight')
  expect(libraryNode).toHaveClass('campus-svg-node-spotlight')
  expect(flintNode).not.toHaveClass('campus-svg-node-spotlight')
  expect(flintNode).not.toHaveClass('campus-svg-node-dimmed')

  fireEvent.click(screen.getByRole('button', { name: /Student Resources/i }))
  expect(libraryNode).not.toHaveClass('campus-svg-node-spotlight')
})

test('zoom controls update the SVG viewBox without breaking building selection', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const initialViewBox = map.getAttribute('viewBox')
  const zoomOutBtn = screen.getByRole('button', { name: 'Zoom out' })
  const fitMapBtn = screen.getByRole('button', { name: 'Fit full map' })

  expect(zoomOutBtn).toBeDisabled()
  expect(fitMapBtn).toBeDisabled()

  await user.click(screen.getByRole('button', { name: 'Zoom in' }))
  expect(map.getAttribute('viewBox')).not.toBe(initialViewBox)
  expect(zoomOutBtn).toBeEnabled()
  expect(fitMapBtn).toBeEnabled()

  await user.click(fitMapBtn)
  expect(map.getAttribute('viewBox')).toBe(initialViewBox)
  expect(zoomOutBtn).toBeDisabled()
  expect(fitMapBtn).toBeDisabled()

  const sQuadNode = within(map).getByRole('button', { name: /S Quad Building:/i })
  await user.click(sQuadNode)
  expect(sQuadNode).toHaveAttribute('aria-pressed', 'true')
})

test('mobile viewport starts zoomed in closer around the selected building', () => {
  const originalMatchMedia = window.matchMedia
  window.matchMedia = (query) => ({
    matches: query === '(max-width: 48em)',
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })

  try {
    render(<CampusMapPage />)
    const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
    const [, , vbW] = map.getAttribute('viewBox').split(' ').map(Number)

    expect(vbW).toBeLessThan(450)
    expect(vbW).toBeGreaterThan(350)
    expect(screen.getByRole('button', { name: 'Zoom out' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Fit full map' })).toBeEnabled()

    // Mobile keeps only Student Resources expanded by default.
    expect(screen.getByRole('button', { name: /Student Resources/i })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: /Classroom Quads & Buildings/i })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: /Parking & VTA Transit/i })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: /Athletics & Fields/i })).toHaveAttribute('aria-expanded', 'false')
  } finally {
    window.matchMedia = originalMatchMedia
  }
})

test('quick-jump strip selects a building on the map', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const quickStrip = screen.getByRole('group', { name: 'Quick jump to places' })
  const libraryQuickBtn = within(quickStrip).getByRole('button', {
    name: /De Anza College Library/i,
  })
  await user.click(libraryQuickBtn)

  expect(libraryQuickBtn).toHaveAttribute('aria-pressed', 'true')
  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  expect(within(map).getByRole('button', { name: /De Anza College Library:/i })).toHaveClass(
    'campus-svg-node-selected',
  )
})

test('Ctrl+wheel zooms the map in and out and plain wheel pans up and down when zoomed in', () => {
  render(<CampusMapPage />)

  const map = screen.getByRole('group', { name: 'Interactive De Anza College campus map' })
  const mapWrap = map.parentElement
  const zoomOutBtn = screen.getByRole('button', { name: 'Zoom out' })

  const parseViewBox = () => map.getAttribute('viewBox').split(' ').map(Number)
  const initialBox = parseViewBox()

  // Plain wheel at minZoom (not pannable) should not prevent default or change viewBox.
  const notPannableAllowed = fireEvent.wheel(mapWrap, { deltaY: 120 })
  expect(notPannableAllowed).toBe(true)
  expect(parseViewBox()).toEqual(initialBox)

  // Ctrl+wheel zooms in.
  fireEvent.wheel(mapWrap, {
    deltaY: -160,
    ctrlKey: true,
    clientX: 250,
    clientY: 250,
  })
  const zoomedInBox = parseViewBox()
  expect(zoomedInBox[2]).toBeLessThan(initialBox[2])
  expect(zoomOutBtn).toBeEnabled()

  // Plain wheel down pans viewBox Y downward.
  fireEvent.wheel(mapWrap, { deltaY: 120 })
  const pannedDownBox = parseViewBox()
  expect(pannedDownBox[1]).toBeGreaterThan(zoomedInBox[1])

  // Plain wheel up pans viewBox Y upward.
  fireEvent.wheel(mapWrap, { deltaY: -120 })
  const pannedUpBox = parseViewBox()
  expect(pannedUpBox[1]).toBeLessThan(pannedDownBox[1])

  // Ctrl+wheel zooms out.
  fireEvent.wheel(mapWrap, {
    deltaY: 160,
    ctrlKey: true,
    clientX: 250,
    clientY: 250,
  })
  const zoomedOutBox = parseViewBox()
  expect(zoomedOutBox[2]).toBeGreaterThan(pannedUpBox[2])
})

test('Places drawer toggle opens and collapses when selecting a location', async () => {
  const user = userEvent.setup()
  render(<CampusMapPage />)

  const toggleBtn = screen.getByRole('button', { name: 'Places' })
  expect(toggleBtn).toHaveAttribute('aria-expanded', 'false')

  await user.click(toggleBtn)
  expect(toggleBtn).toHaveAttribute('aria-expanded', 'true')

  const directory = screen.getByRole('region', { name: 'Find a Place' })
  const libraryRowBtn = within(directory).getByRole('button', {
    name: /De Anza College Library/i,
  })
  await user.click(libraryRowBtn)

  expect(toggleBtn).toHaveAttribute('aria-expanded', 'false')
})
