import { CreditCard, MapPin } from 'lucide-react'
import Figure from '../../components/ui/Figure'
import GuideNote from '../../components/ui/GuideNote'
import PageIntro from '../../components/ui/PageIntro'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import hinsonCampusCenterImage from './images/hinson-campus-center.png'
import officeOfCollegeLifeImage from './images/office-of-college-life.png'
import photoIdImage from './images/photo-id.webp'
import smartpassPickupImage from './images/smartpass-pickup.webp'
import studentIdCardImage from './images/student-id-card.webp'
import './VtaCardPage.css'

const OFFICE_OF_COLLEGE_LIFE_DIRECTIONS_URL = 'https://maps.app.goo.gl/gGKmJ2WGnR2RyXq46?g_st=ic'

export default function VtaCardPage() {
  return (
    <article className="page-container guide-page vta-card-page">
      <PageIntro path={ROUTE_PATHS.vtaCard} title="VTA SmartPass" brushedWords="SmartPass">
        The VTA SmartPass card lets De Anza students ride VTA buses for free throughout the quarter.
      </PageIntro>

      <section id={SECTION_IDS.vtaCard.howToApply} className="guide-section">
        <h2>How to Apply (free)</h2>

        <TimelineList>
          <TimelineItem number={1}>
            Bring a <strong>legal document with your photo</strong>, such as a State ID or passport.
            <Figure
              src={photoIdImage}
              alt="A U.S. passport and State ID card on a table"
              caption="Bring a valid photo ID such as a State ID or passport"
            />
          </TimelineItem>

          <TimelineItem number={2}>
            Go to <strong>Hinson Campus Center</strong> and walk down the stairs.
            <Figure src={hinsonCampusCenterImage} alt="Hinson Campus Center" caption="Hinson Campus Center" />
          </TimelineItem>

          <TimelineItem number={3}>
            Walk along the hallway. The <strong>Office of College Life</strong> is on your left.
            <Figure src={officeOfCollegeLifeImage} alt="Office of College Life" caption="Office of College Life" />
            <a
              className="vta-directions-link"
              href={OFFICE_OF_COLLEGE_LIFE_DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={18} aria-hidden="true" />
              Google Maps directions to Office of College Life
            </a>
          </TimelineItem>

          <TimelineItem number={4}>
            <strong>Apply for the VTA SmartPass.</strong> The staff will take your photo and print your card in a few
            minutes.
            <Figure
              src={smartpassPickupImage}
              alt="Office of College Life front counter where staff take your photo and print your VTA SmartPass"
              caption="Staff take your photo and print your VTA SmartPass card"
            />
          </TimelineItem>
        </TimelineList>

        <GuideNote icon={CreditCard}>
          You can also get your <strong>Student ID card</strong> here the same way.
        </GuideNote>

        <div className="vta-student-id-figure">
          <Figure
            src={studentIdCardImage}
            alt="Sample De Anza College DASG Student ID card"
            caption="De Anza College DASG Student ID card"
          />
        </div>
      </section>
    </article>
  )
}
