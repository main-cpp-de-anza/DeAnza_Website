import { AlertCircle, Compass, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import AskChatbotPanel from '../../components/chatbot/AskChatbotPanel'
import { sectionLink } from '../../components/layout/sectionScrolling'
import Figure from '../../components/ui/Figure'
import GuideNote from '../../components/ui/GuideNote'
import PageIntro from '../../components/ui/PageIntro'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import canvasLoginImage from './images/canvas-login.png'
import canvasHelpMenuImage from './images/canvas-help-menu.png'
import canvasSampleCourseImage from './images/canvas-sample-course.png'
import canvasCalendarImage from './images/canvas-calendar.png'
import deanzaSyllabiImage from './images/deanza-syllabi.png'
import studentServicesSource from './images/student-services-source.png'
import zoomControlsImage from './images/zoom-controls.png'
import './StudentResourcesPage.css'

const SECTIONS = SECTION_IDS.studentResources

const CANVAS_CONTACTS = [
  {
    title: 'Your Instructor',
    detail: 'Missing file, broken link, or assignment question. Use the contact method in your course syllabus.',
  },
  {
    title: 'Online Education Office',
    detail: 'Login issues or a missing online class after noon on day 1. Mon-Thu 8:30am-5pm, Fri 8:30am-4pm.',
    meta: '408.864.8969 - onlineeducation@deanza.edu',
    href: 'https://www.deanza.edu/online-ed/help.html',
    linkLabel: 'Canvas Help & FAQ',
  },
  {
    title: '24/7 Canvas Chat',
    detail: 'After-hours technical help inside the Canvas Help menu. Note: they cannot fix MyPortal login issues.',
  },
]

const ONLINE_GUIDE_LINKS = [
  {
    label: 'Online Education Orientation',
    hint: 'De Anza Canvas readiness course',
    href: 'https://deanza.instructure.com/courses/1106',
  },
  {
    label: 'Canvas Student Guide',
    hint: 'Step-by-step Canvas manuals',
    href: 'https://deanza.instructure.com/courses/272',
  },
  {
    label: 'Online Learning Tips Video',
    hint: 'Quick study habits video',
    href: 'https://www.youtube.com/watch?v=CY5VqlD3eeM',
  },
  {
    label: 'De Anza Student Toolkit',
    hint: 'Tech, study & campus tools',
    href: 'https://www.deanza.edu/students/',
  },
]

const ACADEMIC_TECH_GROUPS = [
  {
    title: 'Free Tutoring & Skills',
    items: [
      { label: 'Student Success Center (in-person & online)', href: 'https://www.deanza.edu/studentsuccess/' },
      { label: 'Math Performance Success (MPS)', href: 'https://www.deanza.edu/mps/' },
      { label: 'English Performance Success (EPS)', href: 'https://www.deanza.edu/languagearts/eps-counselors/' },
    ],
  },
  {
    title: 'Library & Study Spaces',
    items: [
      { label: 'De Anza Library (reserves, printing, study rooms)', href: 'https://www.deanza.edu/library/' },
    ],
    internalLink: { label: 'Find it on the Campus Map', to: ROUTE_PATHS.campusMap },
  },
  {
    title: 'Counseling & Careers',
    items: [
      { label: 'Find Your Counselor', href: 'https://www.deanza.edu/our-counselors/' },
      { label: 'Transfer Center', href: 'https://www.deanza.edu/transfercenter/' },
      { label: 'Career Center', href: 'https://www.deanza.edu/career-center/' },
      { label: 'Office of Outreach (new & future students)', href: 'https://www.deanza.edu/outreach/' },
    ],
    internalLink: { label: 'Open our Transferring guide', to: ROUTE_PATHS.transferring },
  },
  {
    title: 'Free Tech & Zoom Spots',
    items: [
      { label: 'Borrow a Laptop or Wi-Fi Hotspot', href: 'https://www.deanza.edu/students/computers.html' },
      { label: 'Campus Zoom Spaces (outlets & Wi-Fi)', href: 'https://www.deanza.edu/students/zoom-spaces.html' },
      { label: 'Student Tech Support', href: 'https://www.deanza.edu/students/tech-support.html' },
    ],
  },
]

const CAMPUS_SUPPORT_GROUPS = [
  {
    title: 'Paying for College',
    items: [
      { label: 'Apply for Financial Aid', href: 'https://www.deanza.edu/financialaid/apply/' },
      { label: 'De Anza College Promise (free tuition/fees)', href: 'https://www.deanza.edu/promise/' },
      { label: 'Free & Low-Cost Textbooks', href: 'https://www.deanza.edu/save-on-books/' },
    ],
  },
  {
    title: 'Food & Basic Needs',
    items: [
      { label: "Roary's Market Food Pantry (Baldwin Winery)", href: 'https://www.deanza.edu/resources/hub/roarys-market/' },
      { label: 'Resource Hub (snacks, hygiene & referrals)', href: 'https://www.deanza.edu/resources/hub/' },
      { label: 'Basic Needs Resources', href: 'https://www.deanza.edu/resources/' },
    ],
    internalLink: { label: 'Get your VTA SmartPass', to: ROUTE_PATHS.vtaCard },
  },
  {
    title: 'Health & Mental Health',
    items: [
      { label: 'Mental Health & Wellness Center (RSS 258, free)', href: 'https://www.deanza.edu/mhwc/' },
      { label: 'UWill (free 24/7 online support)', href: 'https://www.deanza.edu/resources/uwill.html' },
      { label: 'Student Health Services (Campus Center lower level)', href: 'https://www.deanza.edu/healthservices/' },
    ],
  },
  {
    title: 'Support Centers',
    items: [
      { label: 'EOPS/CARE (Campus Center 140)', href: 'https://www.deanza.edu/eops/' },
      { label: 'Disability Support Services (DSS)', href: 'https://www.deanza.edu/dsps/dss/' },
      { label: 'Pride Center (Library 158)', href: 'https://www.deanza.edu/pride-center/' },
      { label: 'Veterans Resource Center (SEM 3)', href: 'https://www.deanza.edu/veterans/' },
      { label: 'Undocumented Student Resources', href: 'https://www.deanza.edu/students/undocumented/' },
      { label: 'Parenting Support', href: 'https://www.deanza.edu/resources/parents.html' },
    ],
  },
]

const CHATBOT_QUESTIONS = [
  'My class is missing from Canvas on the first day. What should I do?',
  'Where can I borrow a laptop or find a quiet Zoom spot on campus?',
  "How do I use Roary's Market Food Pantry or UWill mental health support?",
]

export default function StudentResourcesPage() {
  return (
    <article className="page-container guide-page student-resources-page">
      <PageIntro path={ROUTE_PATHS.studentResources} title="Student Resources" brushedWords="Resources">
        Canvas, online classes, free tutoring, tech loans, and campus support in one place.
      </PageIntro>

      <section id={SECTIONS.canvas} className="guide-section">
        <h2>Canvas &amp; Getting Started</h2>
        <p>
          <a href="https://deanza.instructure.com/" target="_blank" rel="noreferrer">
            Log into Canvas
          </a>{' '}
          with your MyPortal login. Classes appear up to 4 days early or by <strong>noon on day 1</strong> (hybrid
          classes may unlock after your first in-person meeting).
        </p>

        <TimelineList>
          <TimelineItem number={1}>
            <h3>Log into Canvas</h3>
            <Figure
              src={canvasLoginImage}
              alt="De Anza Campus Single Sign-On form with Campuswide ID, Password, and Submit button"
              caption="Sign in at deanza.instructure.com with your MyPortal username and password."
              focusClassName="student-resources-focus-canvas-login"
            />
          </TimelineItem>
          <TimelineItem number={2}>
            <h3>Open Help (?) and Resource Library</h3>
            <Figure
              src={canvasHelpMenuImage}
              alt="Canvas left navigation Help menu highlighting Canvas Resource Library for Students"
              caption="Click Help (?) in the left bar, then select Canvas Resource Library for Students."
              focusClassName="student-resources-focus-canvas-help"
            />
          </TimelineItem>
          <TimelineItem number={3}>
            <h3>Try the Sample Canvas Course</h3>
            <Figure
              src={canvasSampleCourseImage}
              alt="Sample Canvas Course for Students enrollment page with the Enroll in Course button"
              caption="Enroll for free to practice submitting assignments before day 1."
              focusClassName="student-resources-focus-canvas-sample"
            />
          </TimelineItem>
        </TimelineList>

        <p>
          New to De Anza? Complete the{' '}
          <a href="https://deanza.instructure.com/courses/1583" target="_blank" rel="noreferrer">
            New Student Orientation
          </a>{' '}
          in Canvas for{' '}
          <Link to={sectionLink(ROUTE_PATHS.registration, SECTION_IDS.registration.priorityRegistration)}>
            Priority Registration
          </Link>
          .
        </p>

        <h3>Stuck? Pick who to message</h3>
        <ul className="student-resources-contact-rows">
          {CANVAS_CONTACTS.map(({ title, detail, meta, href, linkLabel }) => (
            <li key={title} className="student-resources-contact-row">
              <strong>{title}</strong>
              <div className="student-resources-contact-detail">
                <span>{detail}</span>
                {meta && <span className="student-resources-contact-meta">{meta}</span>}
                {href && (
                  <a href={href} target="_blank" rel="noreferrer">
                    {linkLabel}
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <GuideNote
          icon={AlertCircle}
          title="Campus computer says Access Denied?"
          action={{ label: 'System Status Check', href: 'https://www.deanza.edu/online-ed/status.html' }}
        >
          Click <strong>Account &gt; Log Out</strong>, then completely quit the browser.
        </GuideNote>
      </section>

      <section id={SECTIONS.onlineClasses} className="guide-section">
        <h2>Online Classes, Zoom &amp; Study Tips</h2>
        <p>
          Online classes follow the same start/end dates, drop/add deadlines, fees, and workload as in-person classes.
        </p>

        <div className="student-resources-visual-cards">
          <div className="student-resources-visual-card">
            <Figure
              src={zoomControlsImage}
              alt="Zoom Join Meeting screen showing the Meeting ID input and Join button"
              caption="Join via your invite link or enter the 9-digit Meeting ID on Zoom."
            />
            <h3>Zoom in 30 seconds</h3>
            <ul className="student-resources-visual-bullets">
              <li>
                Click <strong>Join via computer</strong> in your invite and test audio (or dial in with the Meeting ID
                plus 2-digit participant ID).
              </li>
              <li>
                Use bottom-left controls to Mute, open Participants to Raise Hand, or switch Speaker/Gallery view.
              </li>
            </ul>
          </div>

          <div className="student-resources-visual-card">
            <Figure
              src={canvasCalendarImage}
              alt="Canvas Calendar month view showing the left Calendar navigation icon and Week/Month/Agenda switcher"
              caption="Canvas Calendar pulls assignment due dates from all your classes."
            />
            <h3>Stay organized weekly</h3>
            <ul className="student-resources-visual-bullets">
              <li>
                Track every deadline in one view with the{' '}
                <a
                  href="https://guides.instructure.com/m/4212/l/54669-how-do-i-use-the-calendar"
                  target="_blank"
                  rel="noreferrer"
                >
                  Canvas Calendar
                </a>
                .
              </li>
              <li>Join class discussions and message your instructor early whenever something is unclear.</li>
            </ul>
          </div>

          <div className="student-resources-visual-card">
            <Figure
              src={deanzaSyllabiImage}
              alt="De Anza Syllabus Repository page with Year, Quarter, and Department filters"
              caption="Look up course syllabi by term and department at deanza.edu/syl/."
            />
            <h3>Check your course syllabus</h3>
            <ul className="student-resources-visual-bullets">
              <li>
                Preview grading weights, textbooks, and Zoom office hours on{' '}
                <a href="https://www.deanza.edu/syl/" target="_blank" rel="noreferrer">
                  Explore Course Syllabi
                </a>{' '}
                before day 1.
              </li>
            </ul>
          </div>
        </div>

        <h3>More online guides</h3>
        <ul className="student-resources-hint-links">
          {ONLINE_GUIDE_LINKS.map(({ label, hint, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer">
                <span>
                  <strong>{label}</strong>
                  <small>{hint}</small>
                </span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id={SECTIONS.academicTech} className="guide-section">
        <h2>Academic &amp; Tech Support</h2>
        <p>Most De Anza student services offer help both in person and on Zoom.</p>

        <Figure
          src={studentServicesSource}
          alt="De Anza Guide to Student Services Quick Guide showing Academic Support, Basic Needs, Health, Aid, and Tech Resources"
          caption="Official De Anza Guide to Student Services (deanza.edu/services/)"
        />

        <div className="student-resources-group-grid">
          {ACADEMIC_TECH_GROUPS.map(({ title, items, internalLink }) => (
            <div key={title} className="student-resources-mini-card">
              <h3>{title}</h3>
              <ul className="student-resources-card-links">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
                {internalLink && (
                  <li>
                    <Link to={internalLink.to}>{internalLink.label}</Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id={SECTIONS.campusSupport} className="guide-section">
        <h2>Basic Needs, Aid &amp; Health</h2>
        <p>Free and low-cost support for tuition, textbooks, groceries, transit, and health.</p>

        <div className="student-resources-group-grid">
          {CAMPUS_SUPPORT_GROUPS.map(({ title, items, internalLink }) => (
            <div key={title} className="student-resources-mini-card">
              <h3>{title}</h3>
              <ul className="student-resources-card-links">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
                {internalLink && (
                  <li>
                    <Link to={internalLink.to}>{internalLink.label}</Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <GuideNote
          icon={Compass}
          title="Need another office?"
          action={{ label: 'Full Services Directory', href: 'https://www.deanza.edu/services/' }}
        >
          Check De Anza&apos;s full Student Services directory for current office hours, Zoom drop-in links, and
          campus room numbers.
        </GuideNote>
      </section>

      <AskChatbotPanel title="Questions about student resources?" questions={CHATBOT_QUESTIONS}>
        Ask our chatbot about Canvas access, tutoring hours, loaner laptops, or campus support offices.
      </AskChatbotPanel>
    </article>
  )
}
