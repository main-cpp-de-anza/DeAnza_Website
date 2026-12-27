import { Check, Compass, ExternalLink, Info } from 'lucide-react'
import AskChatbotPanel from '../../components/chatbot/AskChatbotPanel'
import Figure from '../../components/ui/Figure'
import GuideNote from '../../components/ui/GuideNote'
import PageIntro from '../../components/ui/PageIntro'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import assistCoursesImage from './images/assist-courses.png'
import assistMajorImage from './images/assist-major.png'
import assistRulesImage from './images/assist-rules.png'
import assistSearchImage from './images/assist-search.png'
import tagDeadlinesImage from './images/tag-deadlines.png'
import tagMatrixImage from './images/tag-matrix.png'
import tagUcApplyImage from './images/tag-ucapply.png'
import tagUcTapImage from './images/tag-uctap.png'
import './TransferringPage.css'

const SECTIONS = SECTION_IDS.transferring

// Pre-flight checks before starting a Transfer Admission Guarantee (TAG).
const TAG_REQUIREMENTS = [
  'At least 45 UC-transferable quarter units completed before applying',
  'Only one participating UC campus per application cycle',
  'File September 1-30 for fall transfer (or May 1-31 for winter/spring)',
]

// UC campuses that take part in the Transfer Admission Guarantee (TAG).
const TAG_CAMPUSES = [
  { name: 'UC Davis', href: 'https://www.ucdavis.edu/admissions/undergraduate/transfer/transfer-admission-guarantee' },
  { name: 'UC Irvine', href: 'https://www.admissions.uci.edu/apply/transfer-students/guaranteed-admissions.php' },
  { name: 'UC Merced', href: 'https://admissions.ucmerced.edu/transfer/tag' },
  { name: 'UC Riverside', href: 'https://admissions.ucr.edu/transfer/transfer-admission-guarantee' },
  { name: 'UC Santa Barbara', href: 'https://admissions.sa.ucsb.edu/tag' },
  { name: 'UC Santa Cruz', href: 'https://admissions.ucsc.edu/transfer-admission-guarantee-tag' },
]

const HONORS_REQUIREMENTS = [
  'Eligible for or completed EWRT 1A (English Writing 1A)',
  'Minimum 3.3 college GPA',
  'At least 15 UC-transferable quarter units',
  'No 15 college units yet? Recent high school graduates can qualify with a 3.5 high school GPA',
]

const CHATBOT_QUESTIONS = [
  'A class says "No Course Articulated" on ASSIST. What should I do?',
  'I missed the September 30 TAG deadline. Can I still apply to a UC?',
  'How do I plan a CSU transfer with an Associate Degree for Transfer (ADT)?',
]

export default function TransferringPage() {
  return (
    <article className="page-container guide-page transferring-page">
      <PageIntro path={ROUTE_PATHS.transferring} title="Transferring" brushedWords="Transferring">
        Plan your move from De Anza to a University of California (UC) or California State University (CSU) campus.
      </PageIntro>

      <section id={SECTIONS.assist} className="guide-section">
        <h2>ASSIST</h2>
        <p>
          <a href="https://assist.org/" target="_blank" rel="noreferrer" aria-label="ASSIST website">
            ASSIST
          </a>{' '}
          is the official website where you can check which courses you need to transfer from a California community
          college to a UC or CSU.
        </p>
        <TimelineList>
          <TimelineItem number={1}>
            <h3>Choose the year and schools</h3>
            <p>
              Pick the newest academic year, set Institution to De Anza College, pick the UC or CSU you want to
              transfer to, then click View Agreements.
            </p>
            <Figure
              src={assistSearchImage}
              alt="ASSIST search form with Academic Year, De Anza College, University of California, Davis, and the View Agreements button"
              caption="Pick the year, De Anza College, and your target school"
              focusClassName="transferring-focus-search"
            />
          </TimelineItem>
          <TimelineItem number={2}>
            <h3>Pick your major</h3>
            <p>Filter the list by your major name and click it to open the agreement.</p>
            <Figure
              src={assistMajorImage}
              alt="ASSIST major filter showing Computer Science B.S."
              caption="Search for your major and click it to open the agreement"
              focusClassName="transferring-focus-major"
            />
          </TimelineItem>
          <TimelineItem number={3}>
            <h3>Read the course table</h3>
            <p>
              The left column shows the university's required class. The right column shows the matching De Anza class
              you need to take.
            </p>
            <Figure
              src={assistCoursesImage}
              alt="ASSIST course articulation table showing UC Davis courses on the left and matching De Anza College courses on the right"
              caption="Left: target university class. Right: matching De Anza class."
              focusClassName="transferring-focus-courses"
            />
          </TimelineItem>
          <TimelineItem number={4}>
            <h3>Check rules and missing matches</h3>
            <p>
              Watch for <strong>AND</strong> (take every class listed), <strong>OR</strong> (pick one), and{' '}
              <strong>No Course Articulated</strong> (De Anza does not offer an equivalent - take it after transferring
              or ask a counselor). Always read the notes at the top of the agreement first.
            </p>
            <Figure
              src={assistRulesImage}
              alt="ASSIST row showing ECS 050 with No Course Articulated on the De Anza side"
              caption="No Course Articulated means De Anza does not offer a matching class"
              focusClassName="transferring-focus-rules"
            />
          </TimelineItem>
        </TimelineList>
        <GuideNote
          icon={Compass}
          title="General Education (Cal-GETC)"
          action={{ label: 'Transfer Center', href: 'https://www.deanza.edu/transfercenter/' }}
        >
          ASSIST covers major preparation, while <strong>Cal-GETC</strong> (California General Education Transfer
          Curriculum) covers transfer general education for both UC and CSU. Meet with a De Anza transfer counselor to
          plan both together. For CSU transfers, ask about an Associate Degree for Transfer (ADT) and apply on Cal State
          Apply.
        </GuideNote>
      </section>

      <section id={SECTIONS.transferAdmissionGuarantee} className="guide-section">
        <h2>Transfer Admission Guarantee (TAG)</h2>
        <p>
          TAG guarantees you admission to a participating UC campus if you complete the required courses, keep the
          required GPA, and submit your application on time. You must keep meeting all requirements even after you
          apply.
        </p>

        <h3>Before you start</h3>
        <ul className="transferring-checklist">
          {TAG_REQUIREMENTS.map((requirement) => (
            <li key={requirement}>
              <Check size={18} aria-hidden="true" />
              {requirement}
            </li>
          ))}
        </ul>

        <h3>How TAG works</h3>
        <TimelineList>
          <TimelineItem number={1}>
            <h3>Check campus and major rules</h3>
            <p>
              Open the{' '}
              <a
                href="https://admission.universityofcalifornia.edu/admission-requirements/transfer-requirements/uc-transfer-programs/transfer-admission-guarantee-tag.html"
                target="_blank"
                rel="noreferrer"
              >
                UC TAG overview and matrix
              </a>{' '}
              to check minimum GPAs, unit rules, and excluded majors for each campus.
            </p>
            <Figure
              src={tagMatrixImage}
              alt="UC Admissions TAG page showing Step 1 and the TAG matrix link"
              caption="Click TAG matrix for the campus-by-campus GPA and major rules PDF"
              focusClassName="transferring-focus-tag-matrix"
            />
          </TimelineItem>
          <TimelineItem number={2}>
            <h3>Fill out UC TAP</h3>
            <p>
              Enter your completed and planned courses in the{' '}
              <a href="https://uctap.universityofcalifornia.edu/" target="_blank" rel="noreferrer">
                UC Transfer Admission Planner (UC TAP)
              </a>
              .
            </p>
            <Figure
              src={tagUcTapImage}
              alt="UC Transfer Admission Planner sign in and Create an account now form"
              caption="Create an account or sign in to enter your completed and planned courses"
              focusClassName="transferring-focus-tag-uctap"
            />
          </TimelineItem>
          <TimelineItem number={3}>
            <h3>Submit TAG in September</h3>
            <p>
              Submit your TAG in UC TAP for <strong>one</strong> participating UC campus between September 1 and
              September 30 for fall transfer (or May 1-31 for winter/spring).
            </p>
            <Figure
              src={tagDeadlinesImage}
              alt="UC Admissions Key dates and deadlines card highlighting Sept. 1-30 TAG submission for fall term"
              caption="Fall TAG filing window: September 1-30"
              focusClassName="transferring-focus-tag-deadlines"
            />
          </TimelineItem>
          <TimelineItem number={4}>
            <h3>Submit the UC application</h3>
            <p>
              Apply on the{' '}
              <a href="https://apply.universityofcalifornia.edu/" target="_blank" rel="noreferrer">
                UC Application portal
              </a>{' '}
              in October-November for the same campus and major, and keep meeting all GPA and course requirements.
            </p>
            <Figure
              src={tagUcApplyImage}
              alt="UC Application portal landing page with Create an account and Sign in buttons"
              caption="Submit your regular UC application October 1-November 30"
              focusClassName="transferring-focus-tag-ucapply"
            />
          </TimelineItem>
        </TimelineList>

        <h3>Participating campuses</h3>
        <ul className="transferring-campus-list">
          {TAG_CAMPUSES.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noreferrer">
                {name}
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <GuideNote icon={Info} title="No TAG at Berkeley, UCLA, or UCSD - or missed Sept. 30?">
          UC Berkeley, UCLA, and UC San Diego do not offer TAG. You can still apply through regular UC admission
          (October 1-November 30), or check the Honors Program below for UCLA TAP.
        </GuideNote>
      </section>

      <section id={SECTIONS.honorsProgram} className="guide-section">
        <h2>Honors Program</h2>
        <p>
          Get honors recognition on your official transcripts and access transfer perks like UCLA Transfer Alliance
          Program (TAP) priority consideration for eligible College of Letters and Science majors.
        </p>
        <h3>Eligibility requirements</h3>
        <ul className="transferring-checklist">
          {HONORS_REQUIREMENTS.map((requirement) => (
            <li key={requirement}>
              <Check size={18} aria-hidden="true" />
              {requirement}
            </li>
          ))}
        </ul>
        <GuideNote
          icon={Info}
          title="How to join and finish"
          action={{ label: 'De Anza Honors Program', href: 'https://www.deanza.edu/honors/' }}
        >
          Apply on the De Anza Honors Program page and meet with an honors counselor early to plan your honors units.
          UCLA TAP requires at least two years of college coursework; one-year transfers are not eligible.
        </GuideNote>
      </section>

      <AskChatbotPanel title="Questions about transferring?" questions={CHATBOT_QUESTIONS}>
        Ask our chatbot about missing ASSIST classes, TAG deadlines, CSU transfers, or Honors.
      </AskChatbotPanel>
    </article>
  )
}
