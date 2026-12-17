import BrowserMockup from '../../components/ui/BrowserMockup'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { SECTION_IDS } from '../../config/siteNavigation'
import assistWalkthroughImage from './images/assist-walkthrough.png'
import './TransferringPage.css'

const SECTIONS = SECTION_IDS.transferring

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
  'Eligible for or completed EWRT 1A',
  'Minimum 3.3 college GPA',
  'At least 15 UC-transferable quarter units',
  'Recent high school graduates: minimum 3.5 GPA',
]

export default function TransferringPage() {
  return (
    <article className="page-container guide-page">
      <section id={SECTIONS.assist} className="guide-section">
        <h2 className="heading-pill">ASSIST</h2>
        <h3>Welcome to ASSIST</h3>
        <p>
          <a href="https://assist.org/" target="_blank" rel="noreferrer" aria-label="ASSIST website">
            ASSIST
          </a>{' '}
          is an official website where students can check which courses they need to transfer from a California
          community college to a UC or CSU.
        </p>
        <BrowserMockup>
          <img src={assistWalkthroughImage} alt="ASSIST transfer course agreement walkthrough" />
        </BrowserMockup>
      </section>

      <section id={SECTIONS.transferAdmissionGuarantee} className="guide-section">
        <h2 className="heading-pill">Transfer Admission Guarantee (TAG)</h2>
        <h3>TAG guarantees admission to a participating UC campus</h3>
        <p>
          if students complete the required courses, maintain the required GPA, and submit their applications on time.
          Students must continue to meet all requirements even after applying.
        </p>

        <h3>Participating Campuses:</h3>
        <TimelineList variant="compact-numbered">
          {TAG_CAMPUSES.map(({ name, href }, index) => (
            <TimelineItem key={name} number={index + 1}>
              <a href={href} target="_blank" rel="noreferrer">
                {name}
              </a>
            </TimelineItem>
          ))}
        </TimelineList>
        <p className="tag-exclusion-note">Note: UC Berkeley, UCLA, and UC San Diego do not offer TAG.</p>
      </section>

      <section id={SECTIONS.honorsProgram} className="guide-section">
        <h2 className="heading-pill">Honors Program</h2>
        <p>Get honors recognition on your official transcripts.</p>
        <h3>Eligibility Requirements</h3>
        <TimelineList variant="bullet">
          {HONORS_REQUIREMENTS.map((requirement) => (
            <TimelineItem key={requirement}>{requirement}</TimelineItem>
          ))}
        </TimelineList>
      </section>
    </article>
  )
}
