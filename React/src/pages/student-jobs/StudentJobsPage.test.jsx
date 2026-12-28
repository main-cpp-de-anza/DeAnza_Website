import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import StudentJobsPage from './StudentJobsPage'

function renderStudentJobsPage() {
  render(
    <MemoryRouter>
      <StudentJobsPage />
    </MemoryRouter>,
  )
}

test('shows the page heading and overview section', () => {
  renderStudentJobsPage()
  expect(screen.getByRole('heading', { level: 1, name: 'Student Jobs' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 2, name: /Overview & Quick Comparison/i })).toBeInTheDocument()
})

test('lists all 10 campus job positions in the comparison table', () => {
  renderStudentJobsPage()
  const table = screen.getByRole('table')
  const expectedPositions = [
    'SSC Peer Tutor',
    'CDC Student Assistant',
    'Villages Student Ambassador',
    'VAST Success Coach',
    'Mascot / Handler',
    'College Life Student Assistant',
    'Flea Market Student Assistant',
    'ICC Student Assistant',
    'Police Student Aide (PSA)',
    'Handshake Job Listings',
  ]
  for (const position of expectedPositions) {
    expect(within(table).getByRole('rowheader', { name: position })).toBeInTheDocument()
  }
})

test('links to official Financial Aid and ISP employment pages in new tabs', () => {
  renderStudentJobsPage()
  const finAidLink = screen.getByRole('link', { name: /Financial Aid Student Jobs/i })
  expect(finAidLink).toHaveAttribute('href', 'https://www.deanza.edu/financialaid/types/studentjobs.html')
  expect(finAidLink).toHaveAttribute('target', '_blank')
  expect(finAidLink).toHaveAttribute('rel', 'noreferrer')

  const ispLink = screen.getByRole('link', { name: /ISP Employment Guide/i })
  expect(ispLink).toHaveAttribute('href', 'https://www.deanza.edu/international/continuing-students/employment.html')
  expect(ispLink).toHaveAttribute('target', '_blank')
  expect(ispLink).toHaveAttribute('rel', 'noreferrer')
})

test('shows the job scam warning note', () => {
  renderStudentJobsPage()
  expect(screen.getByRole('heading', { name: /Protect yourself from job scams/i })).toBeInTheDocument()
})

test('shows SSC tutoring centers and CDC contact information', () => {
  renderStudentJobsPage()
  expect(screen.getByRole('heading', { level: 2, name: /Student Success Center & Child Development Center/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /General Subjects Tutoring Center/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /Math, Science & Technology Resource Center/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /Writing & Reading Center/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /Listening & Speaking Center/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /SSC Become a Tutor/i })).toHaveAttribute(
    'href',
    'https://www.deanza.edu/studentsuccess/tutorinfo/apply.html',
  )
  expect(screen.getByText(/Timothy Harper/i)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'harpertim@deanza.edu' })).toHaveAttribute(
    'href',
    'mailto:harpertim@deanza.edu',
  )
})

test('shows De Anza Villages roles, F-1 distinction, and official links', () => {
  renderStudentJobsPage()
  expect(screen.getByRole('heading', { level: 2, name: /De Anza Villages \(Guided Pathways\)/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Student Ambassador' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /VAST Success Coach/i })).toBeInTheDocument()
  expect(screen.getByText(/F-1 students are not eligible under published requirements/i)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /Guided Pathways Student Employment/i })).toHaveAttribute(
    'href',
    'https://www.deanza.edu/guided-pathways/employment-oppurtunities.html',
  )
  expect(screen.getByRole('link', { name: /Villages Interest Form/i })).toHaveAttribute(
    'href',
    'https://forms.cloud.microsoft/r/f3MuqFK0yk',
  )
})

test('shows OCL positions and Campus Police PSA application details', () => {
  renderStudentJobsPage()
  expect(screen.getByRole('heading', { level: 2, name: /Office of College Life & Campus Police/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Mascot / Handler' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'College Life Student Assistant' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /OCL Job Opportunities/i })).toHaveAttribute(
    'href',
    'https://www.deanza.edu/collegelife/jobs.html',
  )
  expect(screen.getByRole('link', { name: /PSA Application Form \(PDF\)/i })).toHaveAttribute(
    'href',
    'https://police.fhda.edu/_about-us/_downloads/PSA%20Application%20Oct%202026.pdf',
  )
  expect(screen.getByRole('link', { name: 'choyduncan@fhda.edu' })).toHaveAttribute('href', 'mailto:choyduncan@fhda.edu')
  expect(screen.getByRole('link', { name: 'portilloandrew@fhda.edu' })).toHaveAttribute(
    'href',
    'mailto:portilloandrew@fhda.edu',
  )
})

test('shows Handshake steps, Career Center links, and the chatbot panel', () => {
  renderStudentJobsPage()
  expect(screen.getByRole('heading', { level: 2, name: /Handshake & Career Center/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'De Anza Handshake' })).toHaveAttribute(
    'href',
    'https://deanza.joinhandshake.com/login',
  )
  expect(screen.getByRole('link', { name: /De Anza Career Center - Jobs & Internships/i })).toHaveAttribute(
    'href',
    'https://www.deanza.edu/career-center/jobs.html',
  )
  expect(screen.getByRole('heading', { name: 'Questions about campus jobs?' })).toBeInTheDocument()
})

test('renders illustrating figures for sections and steps and opens enlarge dialog', () => {
  renderStudentJobsPage()
  expect(
    screen.getByAltText(/De Anza Become an SSC Tutor page showing two peer tutors working on laptops/i),
  ).toBeInTheDocument()
  expect(screen.getByAltText(/Villages Student Ambassador or Volunteer Interest Form/i)).toBeInTheDocument()
  expect(screen.getByAltText(/OCL Job Opportunities page showing open positions/i)).toBeInTheDocument()
  expect(screen.getByAltText(/First page of the Foothill-De Anza Police Student Aid application PDF/i)).toBeInTheDocument()
  expect(screen.getByAltText(/De Anza Handshake sign-in screen with Login with De Anza MyPortal button/i)).toBeInTheDocument()
  expect(
    screen.getByAltText(/Handshake Jobs page with the Filters panel open and On Campus Student Employment checked/i),
  ).toBeInTheDocument()
  expect(screen.getByAltText(/Handshake job posting page showing the Apply button next to Save/i)).toBeInTheDocument()

  const enlargeButtons = screen.getAllByRole('button', { name: 'Enlarge' })
  expect(enlargeButtons.length).toBeGreaterThanOrEqual(14)
  fireEvent.click(enlargeButtons[0])
  expect(screen.getByRole('button', { name: 'Close enlarged image' })).toBeInTheDocument()
})
