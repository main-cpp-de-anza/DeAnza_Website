import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { SECTION_IDS } from '../../config/siteNavigation'
import hinsonCampusCenterImage from './images/hinson-campus-center.png'
import officeOfCollegeLifeImage from './images/office-of-college-life.png'
import './VtaCardPage.css'

const OFFICE_OF_COLLEGE_LIFE_DIRECTIONS_URL = 'https://maps.app.goo.gl/gGKmJ2WGnR2RyXq46?g_st=ic'

export default function VtaCardPage() {
  return (
    <article className="page-container guide-page">
      <section className="guide-section">
        <h1 className="heading-pill">VTA SmartPass</h1>
        <p>The VTA SmartPass Card allows De Anza students to travel by bus for free throughout the quarter.</p>

        <h2 id={SECTION_IDS.vtaCard.howToApply} className="heading-pill vta-how-to-apply-heading">
          How to Apply (free)
        </h2>

        <TimelineList>
          <TimelineItem number={1}>
            Bring a <strong>legal document</strong> with <strong>your photo</strong> (e.g. State ID, Passport)
          </TimelineItem>

          <TimelineItem number={2}>
            Go to <strong>Hinson Campus Center</strong> and <strong>walk down</strong> the stairs.
            <img className="framed-image" src={hinsonCampusCenterImage} alt="Hinson Campus Center" />
          </TimelineItem>

          <TimelineItem number={3}>
            Walk along the aisle - Find <strong>Office of College Life</strong> on <strong>your left</strong>.
            <br />
            <a className="vta-directions-link" href={OFFICE_OF_COLLEGE_LIFE_DIRECTIONS_URL} target="_blank" rel="noreferrer">
              <strong>Google Maps</strong> directions to <strong>Office of College Life</strong> ➔
            </a>
            <img className="framed-image" src={officeOfCollegeLifeImage} alt="Office of College Life" />
          </TimelineItem>

          <TimelineItem number={4}>
            <strong>Apply for VTA SmartPass</strong>: the staff will take your photo and print your card in a few minutes.
          </TimelineItem>
        </TimelineList>

        <p className="vta-student-id-note">
          Note: You can also get your <strong>Student ID card</strong> here the same way.
        </p>
      </section>
    </article>
  )
}
