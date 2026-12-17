import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { CLUB_CONTACT_LINKS } from '../../config/externalLinks'
import { SECTION_IDS } from '../../config/siteNavigation'
import './AboutPage.css'

const SECTIONS = SECTION_IDS.about

const CONTACT_LINKS = [
  { href: CLUB_CONTACT_LINKS.instagram, label: 'Instagram @deanza_main.cpp' },
  { href: CLUB_CONTACT_LINKS.emailCompose, label: CLUB_CONTACT_LINKS.emailAddress },
  { href: CLUB_CONTACT_LINKS.discord, label: 'Join our Discord' },
]

const PROJECT_CONTRIBUTORS = ['Esther', 'Chaewon', 'Phong', 'Jake', 'Tristan', 'Nichelle', 'Caleb', 'Angel']

function formatNameList(names) {
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}.`
}

export default function AboutPage() {
  return (
    <article className="page-container about-page">
      <div className="about-title-block">
        <h1 className="serif-title">Main.cpp</h1>
        <p>De Anza Programming Club</p>
      </div>

      <div className="about-body">
        <h2 id={SECTIONS.ourGoal}>Our Goal</h2>
        <p>
          Helping people through our ideas and projects, while students can experience practical coding and build a
          portfolio.
        </p>

        <h2 id={SECTIONS.activities}>Activities</h2>
        <p>
          Our club provides opportunities to work on long-term programming projects and participate in short activities
          such as competitions.
        </p>
        <p>
          We are looking for passionate students who love coding or helping other people and are excited to work with
          us. Do not hesitate to join!
        </p>

        <h2 id={SECTIONS.contactInformation}>Contact Information</h2>
        <TimelineList variant="bullet" className="about-contact-list">
          {CONTACT_LINKS.map(({ href, label }) => (
            <TimelineItem key={href}>
              <a href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            </TimelineItem>
          ))}
        </TimelineList>

        <h2 id={SECTIONS.contributors}>Project Contributors</h2>
        <p className="about-contributors">{formatNameList(PROJECT_CONTRIBUTORS)}</p>
      </div>
    </article>
  )
}
