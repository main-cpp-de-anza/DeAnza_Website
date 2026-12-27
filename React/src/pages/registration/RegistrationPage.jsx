import { AlertCircle, Compass, ExternalLink as ExternalLinkIcon, Info } from 'lucide-react'
import AskChatbotPanel from '../../components/chatbot/AskChatbotPanel'
import Figure from '../../components/ui/Figure'
import GuideNote from '../../components/ui/GuideNote'
import PageIntro from '../../components/ui/PageIntro'
import { TimelineItem, TimelineList } from '../../components/ui/Timeline'
import { ROUTE_PATHS, SECTION_IDS } from '../../config/siteNavigation'
import classSearchImage from './images/class-search.png'
import classSearchResultsImage from './images/class-search-results.png'
import completeRegistrationImage from './images/complete-registration.png'
import deanzaGradesImage from './images/deanza-grades.png'
import degreeWorksImage from './images/degree-works.png'
import degreeWorksWhatIfImage from './images/degree-works-what-if.png'
import enterCrnsImage from './images/enter-crns.png'
import myPortalDegreeWorksImage from './images/myportal-degree-works.png'
import myPortalHomeImage from './images/myportal-home.png'
import myPortalStudentRegistrationImage from './images/myportal-student-registration.png'
import prepareForRegistrationImage from './images/prepare-for-registration.png'
import rateMyProfessorImage from './images/rate-my-professor.png'
import redditDeAnzaImage from './images/reddit-deanza.png'
import registrationDashboardImage from './images/registration-dashboard.png'
import registrationStatusImage from './images/registration-status.png'
import selectTermImage from './images/select-term.png'
import './RegistrationPage.css'

const SECTIONS = SECTION_IDS.registration

// Questions this guide cannot answer for every student; one tap asks the chatbot.
const CHATBOT_QUESTIONS = [
  'How do I add a class that is full?',
  'How do I clear a hold on my account?',
  'Can I take a class at Foothill too?',
]

// "Picking a Good Professor": student sources in no set order.
const PROFESSOR_SOURCES = [
  {
    name: 'Rate My Professor',
    href: 'https://www.ratemyprofessors.com/',
    summary: 'Student reviews of each professor.',
    bestFor: 'Best for: teaching style and workload',
    image: rateMyProfessorImage,
  },
  {
    name: 'r/DeAnza on Reddit',
    href: 'https://www.reddit.com/r/DeAnza/',
    summary: 'De Anza students answering each other.',
    bestFor: 'Best for: which classes to take together',
    image: redditDeAnzaImage,
  },
  {
    name: 'DaGrades',
    href: 'https://www.deanzagrades.com/',
    summary: 'Past grades given in each class section.',
    bestFor: 'Best for: how hard a professor grades',
    image: deanzaGradesImage,
  },
]

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default function RegistrationPage() {
  return (
    <article className="page-container guide-page registration-page">
      <PageIntro path={ROUTE_PATHS.registration} title="Student Registration" brushedWords="Registration">
        How to qualify for priority registration, pick a professor, sign up for classes in MyPortal and check your
        General Education (GE) progress.
      </PageIntro>

      <section id={SECTIONS.priorityRegistration} className="guide-section">
          <h2>Priority Registration</h2>
          <p>
            Priority registration gives you an earlier registration time, so you can choose classes before they fill
            up. To get it, finish these steps when you{' '}
            <ExternalLink href="https://www.deanza.edu/apply-and-register/">apply to De Anza</ExternalLink>:
          </p>
          <TimelineList>
            <TimelineItem number={1}>
              <strong>Declare a major</strong> on the application. Do not choose "undecided."
            </TimelineItem>
            <TimelineItem number={2}>
              <strong>Choose your goal:</strong> transfer, degree or certificate.
            </TimelineItem>
            <TimelineItem number={3}>
              <strong>Complete</strong> <ExternalLink href="https://deanza.edu/assessment/">assessment</ExternalLink>{' '}
              and{' '}
              <ExternalLink href="https://www.deanza.edu/apply-and-register/orientation.html">orientation</ExternalLink>.
            </TimelineItem>
            <TimelineItem number={4}>
              <strong>Create an</strong>{' '}
              <ExternalLink href="https://www.deanza.edu/apply-and-register/ed-plan.html">educational plan</ExternalLink>
              : the list of classes you plan to take each quarter.
            </TimelineItem>
          </TimelineList>
          <GuideNote
            icon={Info}
            title="Priority limits"
            action={{
              label: 'Priority Registration',
              href: 'https://www.deanza.edu/apply-and-register/priority-registration.html',
            }}
          >
            You lose priority after you graduate from De Anza or pass 150 quarter units.
          </GuideNote>
        </section>

        <section id={SECTIONS.pickingAProfessor} className="guide-section">
          <h2>Picking a Good Professor</h2>
          <p>Use any of these student sources before you choose a class section.</p>
          <ul className="registration-source-list">
            {PROFESSOR_SOURCES.map((source) => (
              <li key={source.name} className="registration-source">
                <div>
                  <h3 className="registration-source-name">
                    <ExternalLink href={source.href}>
                      {source.name}
                      <ExternalLinkIcon size={15} aria-hidden="true" />
                    </ExternalLink>
                  </h3>
                  <p>{source.summary}</p>
                  <p className="registration-source-best-for">{source.bestFor}</p>
                </div>
                <span className="registration-source-thumb">
                  <img src={source.image} alt="" loading="lazy" />
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id={SECTIONS.registrationSteps} className="guide-section">
          <h2>Registration Steps</h2>
          <TimelineList>
            <TimelineItem number={1}>
              <h3>Go to MyPortal</h3>
              <p>
                Open <ExternalLink href="https://www.deanza.edu/">deanza.edu</ExternalLink> and click MyPortal in the
                top bar.
              </p>
              <Figure
                src={myPortalHomeImage}
                alt="De Anza website top bar with the MyPortal button"
                caption="MyPortal is the yellow button in the top bar"
                focusClassName="registration-focus-myportal"
              />
            </TimelineItem>
            <TimelineItem number={2}>
              <h3>Go to Student Registration</h3>
              <p>In MyPortal, open the Registration tab and click the Student Registration tile.</p>
              <Figure
                src={myPortalStudentRegistrationImage}
                alt="Student Registration tile in MyPortal"
                caption="Look for the yellow picture with pencils"
                focusClassName="registration-focus-tile"
              />
            </TimelineItem>
            <TimelineItem number={3}>
              <h3>Choose "Registration Dashboard"</h3>
              <p>It is the first link in the Student Registration menu.</p>
              <Figure
                src={registrationDashboardImage}
                alt="Student Registration menu with the Registration Dashboard link"
                caption="The same menu has View Holds and the class schedule"
                focusClassName="registration-focus-menu"
              />
            </TimelineItem>
            <TimelineItem number={4}>
              <h3>Check your registration time and holds</h3>
              <p>
                Click Prepare for Registration, choose the term (pick the De Anza one, not Foothill) and click
                Continue.
              </p>
              <div className="timeline-figures">
                <Figure
                  src={prepareForRegistrationImage}
                  alt="Prepare for Registration link in the Registration Dashboard"
                  caption="First link in the Registration Dashboard"
                  focusClassName="registration-focus-prepare"
                />
                <Figure
                  src={selectTermImage}
                  alt="Term list with 2027 Winter De Anza and 2027 Winter Foothill"
                  caption="Each quarter is listed twice; choose the one that ends in De Anza"
                  focusClassName="registration-focus-term"
                />
                <Figure
                  src={registrationStatusImage}
                  alt="Registration Status: no holds, and the dates registration is open for this student"
                  caption="Green checks mean nothing blocks you. The blue line shows when you can register."
                  focusClassName="registration-focus-status"
                />
              </div>
            </TimelineItem>
            <TimelineItem number={5}>
              <h3>Open "Register for Classes"</h3>
              <p>When your registration time opens, go back to the Registration Dashboard and choose the term again.</p>
              <Figure
                src={completeRegistrationImage}
                alt="Register for Classes link in the Registration Dashboard"
                caption="Register for Classes, also in the Registration Dashboard"
                focusClassName="registration-focus-complete"
              />
            </TimelineItem>
            <TimelineItem number={6}>
              <h3>Search for a class</h3>
              <p>
                On the Find Classes tab, choose the subject and type the course number, then click Search. De Anza
                course numbers start with D: English 1A is D001A.
              </p>
              <Figure
                src={classSearchImage}
                alt="Find Classes tab with English chosen as the subject and D001A as the course number"
                caption="Subject and Course Number are all you need"
                focusClassName="registration-focus-search"
              />
            </TimelineItem>
            <TimelineItem number={7}>
              <h3>Choose a section</h3>
              <p>
                Each row is one section of the class, with its professor, days and time. Status shows the seats left;
                FULL means none, and the waitlist count comes next.
              </p>
              <Figure
                src={classSearchResultsImage}
                alt="Search results for English 1A with Instructor, Meeting Times, Status and Add columns"
                caption="Check Status before you pick a section"
                focusClassName="registration-focus-results"
              />
            </TimelineItem>
            <TimelineItem number={8}>
              <h3>Add, then Submit</h3>
              <p>
                Click Add on your section. It shows as Pending in the list at the bottom of the page. Click Submit at
                the bottom right; you are only registered after Submit.
              </p>
              <Figure
                src={enterCrnsImage}
                alt="Enter CRNs tab with a CRN box and the Add to Summary button"
                caption="Know a section's 5-digit CRN? Type it on the Enter CRNs tab instead of searching."
                focusClassName="registration-focus-crns"
              />
            </TimelineItem>
          </TimelineList>
          <GuideNote icon={AlertCircle} title="Can't add a class?">
            <ul>
              <li>
                <strong>Your time has not opened yet.</strong> Check it in Prepare for Registration (step 4).
              </li>
              <li>
                <strong>You have a hold.</strong> Step 4 shows it; View Holds in the Student Registration menu says
                what it is.
              </li>
              <li>
                <strong>The class is full.</strong> Ask the chatbot at the end of this page.
              </li>
            </ul>
          </GuideNote>
        </section>

        <section id={SECTIONS.geRequirements} className="guide-section">
          <h2>General Education (GE) Requirements</h2>
          <TimelineList>
            <TimelineItem number={1}>
              <h3>Go to Degree Works</h3>
              <p>On the MyPortal home page, click Go To Degree Works on the Degree Works card.</p>
              <div className="timeline-figures">
                <Figure
                  src={myPortalDegreeWorksImage}
                  alt="Degree Works card on the MyPortal home page with the Go To Degree Works link"
                  caption="The Degree Works card is on the MyPortal home page"
                  focusClassName="registration-focus-dw-card"
                />
                <Figure
                  src={degreeWorksImage}
                  alt="Degree Works progress with requirement and unit percentages"
                  caption="Requirements shows how much of your degree is done"
                  focusClassName="registration-focus-dw-progress"
                />
              </div>
            </TimelineItem>
            <TimelineItem number={2}>
              <h3>Click "What-If"</h3>
              <p>Choose the program you plan to take to see exactly which GE classes it requires.</p>
              <Figure
                src={degreeWorksWhatIfImage}
                alt="What-If tab in Degree Works with the program choices"
                caption="The What-If tab is next to Academic Audit"
                focusClassName="registration-focus-what-if"
              />
            </TimelineItem>
          </TimelineList>
          <GuideNote
            icon={Compass}
            title="Planning to transfer to a UC or CSU?"
            action={{ label: 'Transferring guide', to: ROUTE_PATHS.transferring }}
          >
            See which classes count in the Transferring guide.
          </GuideNote>
        </section>

        <AskChatbotPanel title="Stuck on a step?" questions={CHATBOT_QUESTIONS}>
          Ask our chatbot about holds, full classes or anything else this guide does not cover.
        </AskChatbotPanel>
    </article>
  )
}
