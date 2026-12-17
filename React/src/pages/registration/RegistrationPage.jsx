import BrowserMockup from '../../components/ui/BrowserMockup'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { SECTION_IDS } from '../../config/siteNavigation'
import completeRegistrationImage from './images/complete-registration.png'
import deanzaGradesImage from './images/deanza-grades.png'
import degreeWorksImage from './images/degree-works.png'
import degreeWorksWhatIfImage from './images/degree-works-what-if.png'
import myPortalHomeImage from './images/myportal-home.png'
import myPortalStudentRegistrationImage from './images/myportal-student-registration.png'
import prepareForRegistrationImage from './images/prepare-for-registration.png'
import rateMyProfessorImage from './images/rate-my-professor.png'
import redditDeAnzaImage from './images/reddit-deanza.png'
import registrationDashboardImage from './images/registration-dashboard.png'

const SECTIONS = SECTION_IDS.registration

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function Screenshot({ src, alt }) {
  return (
    <BrowserMockup>
      <img src={src} alt={alt} />
    </BrowserMockup>
  )
}

export default function RegistrationPage() {
  return (
    <article className="page-container guide-page">
      <section id={SECTIONS.priorityRegistration} className="guide-section">
        <h2 className="heading-pill">Priority Registration</h2>
        <p>
          When you <ExternalLink href="https://www.deanza.edu/apply-and-register/">apply to De Anza</ExternalLink>, be
          sure to complete these important steps:
        </p>
        <TimelineList>
          <TimelineItem number={1}>
            <strong>Declare a major</strong>, not “undecided,” on the application.
          </TimelineItem>
          <TimelineItem number={2}>
            <strong>Select a goal</strong> of transfer, degree, or certificate.
          </TimelineItem>
          <TimelineItem number={3}>
            Complete <ExternalLink href="https://deanza.edu/assessment/">assessment</ExternalLink> and{' '}
            <ExternalLink href="https://www.deanza.edu/apply-and-register/orientation.html">orientation</ExternalLink>.
          </TimelineItem>
          <TimelineItem number={4}>
            Create an <ExternalLink href="https://www.deanza.edu/apply-and-register/ed-plan.html">educational plan</ExternalLink>.
          </TimelineItem>
        </TimelineList>
      </section>

      <section id={SECTIONS.pickingAProfessor} className="guide-section">
        <h2 className="heading-pill">Picking a Good Professor</h2>
        <TimelineList>
          <TimelineItem number={1}>
            Check <ExternalLink href="https://www.ratemyprofessors.com/">Rate My Professor</ExternalLink> for student feedback.
            <Screenshot src={rateMyProfessorImage} alt="Rate My Professor search screen" />
          </TimelineItem>
          <TimelineItem number={2}>
            Check <ExternalLink href="https://www.reddit.com/r/DeAnza/">Reddit</ExternalLink> for extra information and course
            recommendations.
            <Screenshot src={redditDeAnzaImage} alt="De Anza Reddit Page" />
          </TimelineItem>
          <TimelineItem number={3}>
            Check <ExternalLink href="https://www.deanzagrades.com/">DaGrades</ExternalLink> to view historic grade distributions.
            <Screenshot src={deanzaGradesImage} alt="DaGrades grade distribution chart" />
          </TimelineItem>
        </TimelineList>
      </section>

      <section id={SECTIONS.registrationSteps} className="guide-section">
        <h2 className="heading-pill">Registration Steps</h2>
        <TimelineList>
          <TimelineItem number={1}>
            <h3>Go to MyPortal</h3>
            <p>
              Access the <ExternalLink href="https://www.deanza.edu/">De Anza MyPortal</ExternalLink> to begin.
            </p>
            <Screenshot src={myPortalHomeImage} alt="MyPortal registration screen" />
          </TimelineItem>
          <TimelineItem number={2}>
            <h3>Go to Student Registration</h3>
            <Screenshot src={myPortalStudentRegistrationImage} alt="Student Registration workflow" />
          </TimelineItem>
          <TimelineItem number={3}>
            <h3>Choose “Registration Dashboard”</h3>
            <Screenshot src={registrationDashboardImage} alt="Student Registration Dashboard" />
          </TimelineItem>
          <TimelineItem number={4}>
            <h3>Prepare for Registration</h3>
            <p>Fill out the required information and check your registration time.</p>
            <Screenshot src={prepareForRegistrationImage} alt="Student Registration Card" />
          </TimelineItem>
          <TimelineItem number={5}>
            <h3>Complete Registration</h3>
            <p>Add the classes you need for your educational plan.</p>
            <Screenshot src={completeRegistrationImage} alt="Classes Registration Card" />
          </TimelineItem>
        </TimelineList>
      </section>

      <section id={SECTIONS.geRequirements} className="guide-section">
        <h2 className="heading-pill">General Education (GE) Requirements</h2>
        <TimelineList>
          <TimelineItem number={1}>
            <h3>Go to Degree Works</h3>
            <p>Access Degree Works from MyPortal to see your progress.</p>
            <Screenshot src={degreeWorksImage} alt="Degree Works guidance" />
          </TimelineItem>
          <TimelineItem number={2}>
            <h3>Click on "What-If"</h3>
            <p>Choose your intended program to see exactly what GE classes are required.</p>
            <Screenshot src={degreeWorksWhatIfImage} alt="Degree Works What-if guidance" />
          </TimelineItem>
        </TimelineList>
      </section>
    </article>
  )
}
