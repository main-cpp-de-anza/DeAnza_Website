import { AtSign, Mail, MessagesSquare } from 'lucide-react'
import PageIntro from '../../components/ui/PageIntro'
import { CLUB_CONTACT_LINKS } from '../../config/externalLinks'
import { SECTION_IDS } from '../../config/siteNavigation'
import './AboutPage.css'

const SECTIONS = SECTION_IDS.about

const CONTACT_LINKS = [
  { href: CLUB_CONTACT_LINKS.instagram, label: 'Instagram @deanza_main.cpp', Icon: AtSign },
  { href: CLUB_CONTACT_LINKS.emailCompose, label: CLUB_CONTACT_LINKS.emailAddress, Icon: Mail },
  { href: CLUB_CONTACT_LINKS.discord, label: 'Join our Discord', Icon: MessagesSquare },
]

const PROJECT_CONTRIBUTORS = ['Esther', 'Chaewon', 'Phong', 'Tristan', 'Nichelle', 'Caleb', 'Angel']

function formatNameList(names) {
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}.`
}

export default function AboutPage() {
  return (
    <article className="page-container guide-page">
      <PageIntro title="Main.cpp" brushedWords="Main.cpp" tabTitle="About Us">
        De Anza Programming Club
      </PageIntro>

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
        <ul className="about-contact-list">
          {CONTACT_LINKS.map(({ href, label, Icon }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer">
                <Icon size={20} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <h2 id={SECTIONS.contributors}>Project Contributors</h2>
        <p>{formatNameList(PROJECT_CONTRIBUTORS)}</p>
      </div>
    </article>
  )
}
