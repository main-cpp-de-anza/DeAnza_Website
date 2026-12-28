import { ExternalLink, ShieldAlert } from 'lucide-react'
import AskChatbotPanel from '../../components/chatbot/AskChatbotPanel'
import Figure from '../../components/ui/Figure'
import GuideNote from '../../components/ui/GuideNote'
import PageIntro from '../../components/ui/PageIntro'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import handshakeJobApplyImage from './images/handshake-job-apply.png'
import handshakeLoginImage from './images/handshake-login.png'
import handshakeMyportalCardImage from './images/handshake-myportal-card.png'
import handshakeOnCampusFilterImage from './images/handshake-on-campus-filter.png'
import handshakeSsoInstructionsImage from './images/handshake-sso-instructions.png'
import oclApplicationFormImage from './images/ocl-application-form.png'
import oclM365LoginImage from './images/ocl-m365-login.png'
import oclOfficeContactImage from './images/ocl-office-contact.png'
import oclOpenPositionsImage from './images/ocl-open-positions.png'
import policePsaCareersImage from './images/police-psa-careers.png'
import policePsaFormImage from './images/police-psa-form.png'
import policePsaSubmitImage from './images/police-psa-submit.png'
import sscBecomeTutorImage from './images/ssc-become-tutor.png'
import villagesEmploymentImage from './images/villages-employment.png'
import './StudentJobsPage.css'

const SECTIONS = SECTION_IDS.studentJobs

const CHATBOT_QUESTIONS = [
  'How many hours a week can I work on campus?',
  'Which on-campus jobs can F-1 international students apply for?',
  'How do I apply to become an SSC peer tutor?',
]

const SSC_CENTERS = [
  {
    name: 'General Subjects Tutoring Center (GenSub)',
    subjects: 'Accounting, Economics, and more',
    appUrl: 'https://forms.gle/P3j6Ri9fYDUz28E18',
    recUrl: 'https://forms.gle/SNtUdBX2fiEgesyN8',
    contact: 'Pablo Hernandez - ATC 304 - 408.864.8852',
    email: 'hernandezlopezjuan@fhda.edu',
  },
  {
    name: 'Math, Science & Technology Resource Center (MSTRC)',
    subjects: 'BIO, CHEM, MATH, PHYS, and more',
    appUrl: 'https://forms.gle/cXGCS2DZEcC8KjLH7',
    recUrl: 'https://forms.gle/UZHasKUEmMKAiZDf8',
    contact: 'Instructional Support Coordinators - S43 - 408.864.8681',
    email: 'deanzamsrc@gmail.com',
  },
  {
    name: 'Writing & Reading Center (WRC)',
    subjects: 'ENGL, ESL, EWRT, LART, and more',
    appUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfbBqGeS8TrEYoVvtlXx4LTP6Tig1F8KmoRipQYGXbQaiQN_Q/viewform',
    recUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSe1fE7YrYK3S7LZqMmy_VEjvz7FpkH7Pbo1NvK2qPudv2qvoA/viewform?c=0&w=1',
    contact: 'Victoria Kahler - ATC 309 - 408.864.5753',
    email: 'kahlervictoria@fhda.edu',
  },
  {
    name: 'Listening & Speaking Center (LSC)',
    subjects: 'ESL, World Languages, and more',
    appUrl: 'https://forms.gle/m8pCPL3ws3m3h77Z9',
    recUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScJlmZgsGI1z4HeOBvJ3GE_ITgXHDRULdBxlcZlEs_1b_ZDdw/viewform?usp=sf_link',
    contact: 'Kanako Suda - ATC 313 - 408.864.5385',
    email: 'sudakanako@fhda.edu',
  },
]

const OCL_POSITIONS = [
  {
    title: 'Mascot / Handler',
    status: 'Open',
    isOpen: true,
    summary: 'Represent De Anza as Roary the Mountain Lion or assist as handler at campus events.',
    formUrl: 'https://forms.office.com/r/YkcNp3sPcp?origin=lprLink',
  },
  {
    title: 'ICC Student Assistant',
    status: 'Open - $19.80/hr',
    isOpen: true,
    summary: 'Provide administrative support for Inter Club Council officers and 80+ student clubs.',
    formUrl: 'https://forms.office.com/r/tadkgwhw4N',
    pdfUrl: 'https://www.deanza.edu/collegelife/documents/jobs/ICC-Admin-Asst-I-Job-Announcement-and-Description-2025-12-08.pdf',
  },
  {
    title: 'Flea Market Student Assistant',
    status: 'Open',
    isOpen: true,
    summary: 'Work the first Saturday of each month (5:00am-2:00pm, 8 hrs/month) supporting vendors and shoppers.',
    formUrl: 'https://forms.cloud.microsoft/r/hzH5GcvrXB',
    pdfUrl: 'https://www.deanza.edu/collegelife/documents/jobs/Flea-Market-Assistant-Job-Announcement-and-Description-2024-04-10.pdf',
  },
  {
    title: 'College Life Student Assistant',
    status: 'Closed',
    isOpen: false,
    summary: 'Front-desk, clerical, and graphic design support for OCL and the Flea Market Office.',
    formUrl: 'https://forms.office.com/r/smqg2PqBVW',
    pdfUrl: 'https://www.deanza.edu/collegelife/documents/jobs/College-Life-Student-Assistant-Job-Announcement-and-Description-2024-01-30.pdf',
  },
]

const JOB_COMPARISON_ROWS = [
  { position: 'SSC Peer Tutor', pay: '$21.62', gpa: '3.0', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'CDC Student Assistant', pay: 'Contact CDC', gpa: 'Not confirmed', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'Villages Student Ambassador', pay: '$22.07', gpa: '2.0', f1: 'Not eligible', f1Tone: 'ineligible' },
  { position: 'VAST Success Coach', pay: '$21.62', gpa: '2.0', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'Mascot / Handler', pay: 'Contact OCL', gpa: '2.0', f1: 'Confirm with OCL', f1Tone: 'confirm' },
  { position: 'College Life Student Assistant', pay: 'Contact OCL', gpa: '2.0', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'Flea Market Student Assistant', pay: 'Contact OCL', gpa: '2.0', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'ICC Student Assistant', pay: '$19.80', gpa: '2.0', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'Police Student Aide (PSA)', pay: '$20.71', gpa: '2.0', f1: 'Eligible', f1Tone: 'eligible' },
  { position: 'Handshake Job Listings', pay: 'Varies', gpa: 'Varies', f1: 'Depends on position', f1Tone: 'confirm' },
]

export default function StudentJobsPage() {
  return (
    <article className="page-container guide-page student-jobs-page">
      <PageIntro path={ROUTE_PATHS.studentJobs} title="Student Jobs" brushedWords="Jobs">
        Compare on-campus jobs at De Anza College, check GPA and F-1 eligibility, and follow official application links.
      </PageIntro>

      <section id={SECTIONS.overview} className="guide-section">
        <h2>Overview &amp; Quick Comparison</h2>
        <p>
          De Anza hires students through Federal Work-Study and district-funded roles paying{' '}
          <strong>$18.70-$24.06/hr</strong> depending on the job level, for up to <strong>19 hours/week</strong> across
          all campus jobs.
        </p>

        <div className="student-jobs-table-wrap">
          <table className="student-jobs-table">
            <thead>
              <tr>
                <th scope="col">Position</th>
                <th scope="col">Hourly Pay</th>
                <th scope="col">Min. GPA</th>
                <th scope="col">F-1 Students</th>
              </tr>
            </thead>
            <tbody>
              {JOB_COMPARISON_ROWS.map(({ position, pay, gpa, f1, f1Tone }) => (
                <tr key={position}>
                  <th scope="row" data-label="Position">
                    {position}
                  </th>
                  <td data-label="Hourly Pay" className="student-jobs-num">
                    {pay}
                  </td>
                  <td data-label="Min. GPA" className="student-jobs-num">
                    {gpa}
                  </td>
                  <td data-label="F-1 Students">
                    <span className={`student-jobs-status student-jobs-status-${f1Tone}`}>{f1}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="student-jobs-req-grid">
          <div className="student-jobs-req-card">
            <h3>General Student Employment</h3>
            <ul className="student-jobs-req-list">
              <li>
                <strong>Federal Work-Study:</strong> Apply via FAFSA; work up to 19 hrs/week; enroll in 6+ units and
                maintain Satisfactory Academic Progress.
              </li>
              <li>
                <strong>District-funded jobs:</strong> 6+ units (12+ units for F-1), minimum 2.0 GPA, and fewer than 180
                attempted units combined at De Anza and Foothill.
              </li>
              <li>
                <strong>Before starting:</strong> Complete the Student Employment Packet from your supervisor and meet
                the Financial Aid Student Employment Specialist. Log hours monthly in the MyPortal Payroll app.
              </li>
            </ul>
            <a
              className="student-jobs-req-link"
              href="https://www.deanza.edu/financialaid/types/studentjobs.html"
              target="_blank"
              rel="noreferrer"
            >
              Financial Aid Student Jobs
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="student-jobs-req-card">
            <h3>F-1 International Students</h3>
            <ul className="student-jobs-req-list">
              <li>
                Obtain employment authorization from International Student Programs (ISP) before starting any on-campus
                job.
              </li>
              <li>Maintain 12+ units per quarter and stay within the 19 hrs/week campus limit.</li>
              <li>Attend a quarterly ISP Employment Workshop or meet an ISP immigration adviser.</li>
            </ul>
            <div className="student-jobs-req-links">
              <a
                className="student-jobs-req-link"
                href="https://www.deanza.edu/international/continuing-students/employment.html"
                target="_blank"
                rel="noreferrer"
              >
                ISP Employment Guide
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <a
                className="student-jobs-req-link"
                href="https://www.deanza.edu/international/continuing-students/documents/Employment%20Overview%20for%20F-1%20_updated_May2024.pdf"
                target="_blank"
                rel="noreferrer"
              >
                F-1 Employment Overview (PDF)
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <GuideNote icon={ShieldAlert} title="Protect yourself from job scams">
          De Anza College and legitimate employers never ask you to pay money, buy gift cards, or deposit a check and
          send money back. Check official De Anza pages before applying.
        </GuideNote>

        <p className="student-jobs-updated">
          Last updated: December 12, 2026. Job availability, pay rates, and deadlines may change - verify on the
          official De Anza page before applying.
        </p>
      </section>

      <section id={SECTIONS.sscCdc} className="guide-section">
        <h2>Student Success Center &amp; Child Development Center</h2>

        <div className="student-jobs-role-block">
          <h3>Student Success Center (SSC) - Peer Tutor (Student Assistant II)</h3>
          <ul className="student-jobs-facts" aria-label="SSC Peer Tutor key facts">
            <li>
              <strong>$21.62/hr</strong> starting pay
            </li>
            <li>
              <strong>3.0</strong> min. GPA
            </li>
            <li>
              <strong>8 hrs/week</strong> typical min.
            </li>
            <li>
              <strong>F-1 eligible</strong> with ISP auth
            </li>
          </ul>
          <p>
            The Student Success Center is the largest student employer at De Anza. Peer tutors help students understand
            course material, build study strategies, and gain confidence.
          </p>

          <Figure
            src={sscBecomeTutorImage}
            alt="De Anza Become an SSC Tutor page showing two peer tutors working on laptops"
            caption="Become an SSC Tutor on the Student Success Center website"
          />

          <h4>Tutoring Centers &amp; Direct Links</h4>
          <div className="student-jobs-center-grid">
            {SSC_CENTERS.map(({ name, subjects, appUrl, recUrl, contact, email }) => (
              <div key={name} className="student-jobs-center-card">
                <h5>{name}</h5>
                <p className="student-jobs-center-subjects">{subjects}</p>
                <div className="student-jobs-center-actions">
                  <a href={appUrl} target="_blank" rel="noreferrer">
                    Tutor Application
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a href={recUrl} target="_blank" rel="noreferrer">
                    Faculty Recommendation
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
                <p className="student-jobs-center-contact">
                  {contact} - <a href={`mailto:${email}`}>{email}</a>
                </p>
              </div>
            ))}
          </div>

          <div className="student-jobs-two-col">
            <div className="student-jobs-subpanel">
              <h4>Responsibilities</h4>
              <ul>
                <li>Provide individual and group tutoring in person (Monday-Thursday) or online.</li>
                <li>Help students strengthen study and academic skills.</li>
                <li>Attend ongoing tutor training and team meetings.</li>
                <li>Support a welcoming, inclusive learning space.</li>
              </ul>
            </div>
            <div className="student-jobs-subpanel">
              <h4>Requirements</h4>
              <ul>
                <li>Minimum 3.0 cumulative GPA and grade of B or higher in the subject you tutor.</li>
                <li>Faculty recommendation from a De Anza or Foothill instructor.</li>
                <li>6+ units (De Anza as main campus) and fewer than 180 attempted units.</li>
                <li>
                  Enroll in tutor training during your first quarter: LRNA 96 (GenSub/LSC), LRNA 98 (MSTRC), or LRNA 97
                  (WRC).
                </li>
              </ul>
            </div>
          </div>

          <p className="student-jobs-apply-line">
            <strong>How to apply:</strong> Submit the online application for your preferred center and ask an instructor
            to complete the faculty recommendation form. Apply early, ideally the quarter before you want to start.{' '}
            <a
              className="student-jobs-inline-ext"
              href="https://www.deanza.edu/studentsuccess/tutorinfo/apply.html"
              target="_blank"
              rel="noreferrer"
            >
              SSC Become a Tutor
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </p>
        </div>

        <hr className="student-jobs-divider" />

        <div className="student-jobs-role-block">
          <h3>Child Development Center (CDC) - Student Assistant</h3>
          <ul className="student-jobs-facts" aria-label="CDC Student Assistant key facts">
            <li>
              <strong>Part-time</strong> employment
            </li>
            <li>
              <strong>Childcare</strong> &amp; early education
            </li>
            <li>
              <strong>Pay:</strong> contact CDC
            </li>
            <li>
              <strong>F-1 eligible</strong> (confirm with CDC &amp; ISP)
            </li>
          </ul>
          <p>
            The Child Development Center provides childcare and early childhood education on campus. Student assistants
            support teachers and staff in a hands-on educational setting.
          </p>

          <div className="student-jobs-two-col">
            <div className="student-jobs-subpanel">
              <h4>Typical Responsibilities</h4>
              <ul>
                <li>Assist teachers with daily classroom activities and children&apos;s routines.</li>
                <li>Prepare classroom materials and educational activities.</li>
                <li>Organize classroom supplies and learning spaces.</li>
                <li>Help with special events and administrative tasks.</li>
              </ul>
            </div>
            <div className="student-jobs-subpanel">
              <h4>Potential Requirements</h4>
              <ul>
                <li>Strong communication, patience, and reliability.</li>
                <li>Genuine interest in working with young children.</li>
                <li>Background clearance and health screening, depending on the position.</li>
                <li>International students: confirm eligibility with both CDC and ISP.</li>
              </ul>
            </div>
          </div>

          <div className="student-jobs-contact-box">
            <strong>How to apply &amp; contact:</strong> Contact the CDC director directly or check Handshake for open
            listings.
            <p className="student-jobs-contact-line">
              Director: <strong>Timothy Harper</strong> -{' '}
              <a href="mailto:harpertim@deanza.edu">harpertim@deanza.edu</a> - (408) 864-8846 - South side of De Anza
              campus, near McClellan Road.
            </p>
          </div>
        </div>
      </section>

      <section id={SECTIONS.villages} className="guide-section">
        <h2>De Anza Villages (Guided Pathways)</h2>
        <p>
          De Anza Villages help students connect with peers, explore majors, and access campus resources. Guided
          Pathways offers two paid student roles:
        </p>
        <Figure
          src={villagesEmploymentImage}
          alt="Villages Student Ambassador or Volunteer Interest Form"
          caption="Villages Student Ambassador or Volunteer Interest Form"
        />

        <div className="student-jobs-role-block">
          <h3>Student Ambassador</h3>
          <ul className="student-jobs-facts" aria-label="Villages Student Ambassador key facts">
            <li>
              <strong>$22.07/hr</strong> starting pay
            </li>
            <li>
              <strong>2.0</strong> min. GPA
            </li>
            <li>
              <strong>12 hrs/week</strong> max
            </li>
            <li>
              <strong>F-1:</strong> Not eligible (Federal Work-Study required)
            </li>
          </ul>

          <div className="student-jobs-two-col">
            <div className="student-jobs-subpanel">
              <h4>Responsibilities</h4>
              <ul>
                <li>Welcome students visiting the Villages Centers and introduce campus resources.</li>
                <li>Plan and lead student activities and hangout events.</li>
                <li>Keep centers organized and welcoming.</li>
                <li>Provide administrative support to the Guided Pathways team.</li>
              </ul>
            </div>
            <div className="student-jobs-subpanel">
              <h4>Requirements</h4>
              <ul>
                <li>Minimum 2.0 GPA and enrollment in 6+ units per quarter (except summer).</li>
                <li>
                  <strong>Federal Work-Study eligibility</strong> required.
                </li>
                <li>
                  <strong>International students:</strong> F-1 students are not eligible under published requirements.
                </li>
              </ul>
            </div>
          </div>

          <p className="student-jobs-apply-line">
            <strong>How to apply:</strong> Submit the Villages interest form and meet with the Guided Pathways team.
          </p>
        </div>

        <hr className="student-jobs-divider" />

        <div className="student-jobs-role-block">
          <h3>VAST Success Coach (Village Academic Support Team)</h3>
          <ul className="student-jobs-facts" aria-label="VAST Success Coach key facts">
            <li>
              <strong>$21.62/hr</strong> hourly pay
            </li>
            <li>
              <strong>2.0</strong> min. GPA
            </li>
            <li>
              <strong>9 hrs/week</strong> max
            </li>
            <li>
              <strong>F-1 eligible</strong> with ISP auth
            </li>
          </ul>

          <div className="student-jobs-two-col">
            <div className="student-jobs-subpanel">
              <h4>Responsibilities</h4>
              <ul>
                <li>Provide personalized academic coaching and mentor students by interest area.</li>
                <li>Organize group study sessions and exam reviews.</li>
                <li>Connect students with faculty and campus resources.</li>
                <li>Help run educational and community-building activities.</li>
              </ul>
            </div>
            <div className="student-jobs-subpanel">
              <h4>Requirements</h4>
              <ul>
                <li>Minimum 2.0 GPA and 6+ units per quarter (except summer).</li>
                <li>Satisfactory grades in relevant coursework and completion of required training.</li>
                <li>Federal Work-Study preferred, not mandatory.</li>
                <li>
                  <strong>International students:</strong> F-1 students are eligible with ISP authorization.
                </li>
              </ul>
            </div>
          </div>

          <p className="student-jobs-apply-line">
            <strong>How to apply:</strong> Follow the application instructions on the Guided Pathways Student Employment
            page.
          </p>
        </div>

        <div className="student-jobs-action-row">
          <a
            className="student-jobs-req-link"
            href="https://www.deanza.edu/guided-pathways/employment-oppurtunities.html"
            target="_blank"
            rel="noreferrer"
          >
            Guided Pathways Student Employment
            <ExternalLink size={15} aria-hidden="true" />
          </a>
          <a
            className="student-jobs-req-link"
            href="https://forms.cloud.microsoft/r/f3MuqFK0yk"
            target="_blank"
            rel="noreferrer"
          >
            Villages Interest Form
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id={SECTIONS.oclPolice} className="guide-section">
        <h2>Office of College Life &amp; Campus Police</h2>

        <div className="student-jobs-role-block">
          <h3>Office of College Life (OCL)</h3>
          <p>
            OCL hires student assistants to support campus events, student clubs, the monthly DASG Flea Market, and the
            De Anza mascot program.
          </p>

          <div className="student-jobs-ocl-grid">
            {OCL_POSITIONS.map(({ title, status, isOpen, summary, formUrl, pdfUrl }) => (
              <div key={title} className="student-jobs-ocl-card">
                <div className="student-jobs-ocl-head">
                  <h4>{title}</h4>
                  <span
                    className={`student-jobs-status ${
                      isOpen ? 'student-jobs-status-eligible' : 'student-jobs-status-ineligible'
                    }`}
                  >
                    {status}
                  </span>
                </div>
                <p>{summary}</p>
                <div className="student-jobs-center-actions">
                  <a href={formUrl} target="_blank" rel="noreferrer">
                    Application Form
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  {pdfUrl && (
                    <a href={pdfUrl} target="_blank" rel="noreferrer">
                      Job Description (PDF)
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="student-jobs-subpanel student-jobs-ocl-reqs">
            <h4>OCL Requirements</h4>
            <ul>
              <li>Minimum quarterly and cumulative GPA of 2.0.</li>
              <li>Enrolled in at least 12 units per quarter (Fall, Winter, and Spring).</li>
              <li>Fewer than 180 attempted units at De Anza and Foothill combined.</li>
              <li>Maximum 19 working hours/week across all on-campus jobs, plus strong English communication.</li>
            </ul>
          </div>

          <h4>How to Apply for OCL Roles</h4>
          <TimelineList>
            <TimelineItem number={1}>
              <h3>Check open OCL positions</h3>
              <p>
                Visit the{' '}
                <a href="https://www.deanza.edu/collegelife/jobs.html" target="_blank" rel="noreferrer">
                  OCL Job Opportunities
                </a>{' '}
                page to confirm which roles are open and read the full job descriptions.
              </p>
              <Figure
                src={oclOpenPositionsImage}
                alt="OCL Job Opportunities page showing open positions such as DASG Flea Market Student Assistants - OPEN"
                caption="Look for OPEN status on the OCL Job Opportunities page"
                focusClassName="student-jobs-focus-ocl-open"
              />
            </TimelineItem>
            <TimelineItem number={2}>
              <h3>Log in to Microsoft 365</h3>
              <p>
                Sign in with your Campuswide ID (CWID) and MyPortal password (or <code>user@fhda.edu</code> if asked).
                See{' '}
                <a href="https://www.deanza.edu/students/m365.html" target="_blank" rel="noreferrer">
                  Microsoft 365 for Students
                </a>{' '}
                if you need setup help.
              </p>
              <Figure
                src={oclM365LoginImage}
                alt="Microsoft 365 for Students instructions showing the Collaboration Tools card and user@fhda.edu sign-in box"
                caption="Use your CWID in MyPortal or enter user@fhda.edu on Microsoft 365"
                focusClassName="student-jobs-focus-ocl-m365"
              />
            </TimelineItem>
            <TimelineItem number={3}>
              <h3>Submit the application form</h3>
              <p>Complete and submit the Microsoft Form for the position you want.</p>
              <Figure
                src={oclApplicationFormImage}
                alt="ICC Student Assistant Application for Employment Microsoft Form"
                caption="Complete and submit the Microsoft Form for the OCL role"
              />
            </TimelineItem>
            <TimelineItem number={4}>
              <h3>Questions or follow-up</h3>
              <p>
                Email <a href="mailto:CollegeLife@fhda.edu">CollegeLife@fhda.edu</a>, call 408.864.8756, or visit Hinson
                Campus Center (HCC), Lower Level, Room 157.
              </p>
              <Figure
                src={oclOfficeContactImage}
                alt="Office of College Life contact card showing Roary at the front desk, phone 408.864.8756, CollegeLife@fhda.edu, and Hinson Campus Center Room 157"
                caption="Office of College Life desk in Hinson Campus Center, Lower Level, Room 157"
                focusClassName="student-jobs-focus-ocl-contact"
              />
            </TimelineItem>
          </TimelineList>
        </div>

        <hr className="student-jobs-divider" />

        <div className="student-jobs-role-block">
          <h3>Campus Police Department - Police Student Aide (PSA)</h3>
          <ul className="student-jobs-facts" aria-label="Police Student Aide key facts">
            <li>
              <strong>$20.71/hr</strong> starting pay
            </li>
            <li>
              <strong>Status:</strong> Open
            </li>
            <li>
              <strong>2.0</strong> min. GPA
            </li>
            <li>
              <strong>F-1 eligible</strong> with ISP auth
            </li>
          </ul>

          <div className="student-jobs-subpanel">
            <h4>Main Requirements</h4>
            <ul>
              <li>At least 18 years old.</li>
              <li>Valid California driver&apos;s license with a clean driving record.</li>
              <li>Minimum GPA of 2.0.</li>
            </ul>
          </div>

          <h4>How to Apply</h4>
          <TimelineList>
            <TimelineItem number={1}>
              <h3>Download the PSA application</h3>
              <p>
                Open and download the{' '}
                <a
                  href="https://police.fhda.edu/_about-us/_downloads/PSA%20Application%20Oct%202026.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  PSA Application Form (PDF)
                </a>
                .
              </p>
              <Figure
                src={policePsaCareersImage}
                alt="FHDA Police Careers page Student Employment section with the PSA application form link"
                caption="Click PSA application form under Student Employment"
                focusClassName="student-jobs-focus-psa-download"
              />
            </TimelineItem>
            <TimelineItem number={2}>
              <h3>Complete and sign the form</h3>
              <p>Fill out all sections carefully and sign the application.</p>
              <Figure
                src={policePsaFormImage}
                alt="First page of the Foothill-De Anza Police Student Aid application PDF"
                caption="Review the requirements, fill out all sections, and sign the PDF"
              />
            </TimelineItem>
            <TimelineItem number={3}>
              <h3>Email your packet to Campus Police</h3>
              <p>
                Send the completed form with your name, student ID, a brief introduction, and work availability to
                Community Service Officers Duncan Choy (<a href="mailto:choyduncan@fhda.edu">choyduncan@fhda.edu</a>) and
                Andrew Portillo (<a href="mailto:portilloandrew@fhda.edu">portilloandrew@fhda.edu</a>).
              </p>
              <Figure
                src={policePsaSubmitImage}
                alt="FHDA Police Careers page showing Community Service Officer emails choyduncan@fhda.edu and portilloandrew@fhda.edu"
                caption="Email your signed packet to both Community Service Officers"
                focusClassName="student-jobs-focus-psa-submit"
              />
            </TimelineItem>
          </TimelineList>

          <div className="student-jobs-action-row">
            <a
              className="student-jobs-req-link"
              href="https://police.fhda.edu/_about-us/a-careers.html"
              target="_blank"
              rel="noreferrer"
            >
              FHDA Police Careers
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id={SECTIONS.handshake} className="guide-section">
        <h2>Handshake &amp; Career Center</h2>
        <p>
          Handshake is De Anza&apos;s online career platform for on-campus jobs, off-campus jobs, internships, and
          career events. De Anza alumni also keep access after graduation.
        </p>

        <h3>How to Apply on Handshake</h3>
        <TimelineList>
          <TimelineItem number={1}>
            <h3>Log in to MyPortal or Handshake</h3>
            <p>
              Sign in at{' '}
              <a href="https://myportal.fhda.edu/" target="_blank" rel="noreferrer">
                MyPortal
              </a>{' '}
              or open{' '}
              <a href="https://deanza.joinhandshake.com/login" target="_blank" rel="noreferrer">
                De Anza Handshake
              </a>{' '}
              directly.
            </p>
            <Figure
              src={handshakeLoginImage}
              alt="De Anza Handshake sign-in screen with Login with De Anza MyPortal button"
              caption="Choose Login with De Anza MyPortal on Handshake"
              focusClassName="student-jobs-focus-handshake-login"
            />
          </TimelineItem>
          <TimelineItem number={2}>
            <h3>Click the Handshake card</h3>
            <p>Find and open the Handshake card inside MyPortal.</p>
            <Figure
              src={handshakeMyportalCardImage}
              alt="De Anza Jobs and Internships card in MyPortal with the Visit button"
              caption="Look for the De Anza Jobs and Internships card in MyPortal"
              focusClassName="student-jobs-focus-handshake-card"
            />
          </TimelineItem>
          <TimelineItem number={3}>
            <h3>Set up your account and profile</h3>
            <p>
              Complete your student profile. If prompted, choose <strong>Set up Single Sign On</strong> and enter the
              email address on your De Anza student record.
            </p>
            <Figure
              src={handshakeSsoInstructionsImage}
              alt="Career Center Student Instructions for setting up Handshake Single Sign On"
              caption="Choose Set up Single Sign On and enter your student record email"
              focusClassName="student-jobs-focus-handshake-sso"
            />
          </TimelineItem>
          <TimelineItem number={4}>
            <h3>Search for on-campus jobs</h3>
            <p>Filter listings by on-campus employment, part-time roles, or internships.</p>
            <Figure
              src={handshakeOnCampusFilterImage}
              alt="Handshake Jobs page with the Filters panel open and On Campus Student Employment checked"
              caption="Open Filters and select On Campus Student Employment under Job type"
            />
          </TimelineItem>
          <TimelineItem number={5}>
            <h3>Follow the listing&apos;s instructions</h3>
            <p>Select a position and submit the requested resume or application steps.</p>
            <Figure
              src={handshakeJobApplyImage}
              alt="Handshake job posting page showing the Apply button next to Save"
              caption="Open a job listing and click Apply (or Quick Apply / Apply Externally)"
              focusClassName="student-jobs-focus-handshake-apply"
            />
          </TimelineItem>
        </TimelineList>

        <div className="student-jobs-two-col">
          <div className="student-jobs-subpanel">
            <h4>Internships &amp; Externships</h4>
            <ul>
              <li>
                <strong>Paid internships:</strong> Typically offered by for-profit employers at or above minimum wage.
              </li>
              <li>
                <strong>Unpaid internships:</strong> Common in nonprofits or government agencies under U.S. Labor
                Department guidelines.
              </li>
              <li>
                <strong>Externships:</strong> Paid, course-linked industry experiences in fields like IT, healthcare, or
                engineering.
              </li>
            </ul>
          </div>

          <div className="student-jobs-subpanel">
            <h4>Career Center &amp; Workforce Partners</h4>
            <ul>
              <li>
                <a href="https://www.deanza.edu/career-center/jobs.html" target="_blank" rel="noreferrer">
                  De Anza Career Center - Jobs &amp; Internships
                </a>{' '}
                for resume, cover letter, and job-search support.
              </li>
              <li>
                <a href="https://novaworks.org/" target="_blank" rel="noreferrer">
                  NovaWorks
                </a>{' '}
                for career coaching and technical job placement.
              </li>
              <li>
                <a href="https://www.work2future.org/" target="_blank" rel="noreferrer">
                  Work2Future
                </a>{' '}
                for Santa Clara County workforce training and placement.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <AskChatbotPanel title="Questions about campus jobs?" questions={CHATBOT_QUESTIONS}>
        Ask our chatbot about work-study eligibility, F-1 rules, tutoring applications, or campus hiring offices.
      </AskChatbotPanel>
    </article>
  )
}
