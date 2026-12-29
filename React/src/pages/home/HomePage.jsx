import { BookOpen, Briefcase, BusFront, ClipboardCheck, GraduationCap, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageTitle from '../../components/layout/usePageTitle'
import BrushUnderline from '../../components/ui/BrushUnderline'
import PageHills from '../../components/ui/PageHills'
import ResourceCard from '../../components/ui/ResourceCard'
import AskChatbotPanel from '../../components/chatbot/AskChatbotPanel'
import { ROUTE_PATHS } from '../../config/siteNavigation'
import campusJobCardImage from './images/campus-job-card.png'
import campusMapCardImage from './images/campus-map-card.webp'
import registrationCardImage from './images/registration-card.webp'
import studentResourcesCardImage from './images/student-resources-card.webp'
import transferringCardImage from './images/transferring-card.webp'
import vtaCardImage from './images/vta-card.webp'
import './HomePage.css'

// Questions a first-quarter student often has; one tap sends it to the chatbot.
const CHATBOT_QUESTIONS = [
  'When is my registration date?',
  'How do I add a class that is full?',
  'Where is the Office of College Life?',
]

// `fact` counts what is on the guide page; HomePage.test.jsx fails if a page changes and
// the number here does not.
const RESOURCE_CARDS = [
  {
    to: ROUTE_PATHS.registration,
    title: 'Student Registration',
    description: 'Plan your classes and complete registration steps.',
    action: 'Start registering',
    fact: '8 steps',
    icon: ClipboardCheck,
    image: registrationCardImage,
    imageAlt: 'Student registration guidance',
  },
  {
    to: ROUTE_PATHS.transferring,
    title: 'Transferring',
    description: 'Explore ASSIST, TAG, and transfer resources.',
    action: 'Plan a transfer',
    fact: '3 topics',
    icon: GraduationCap,
    image: transferringCardImage,
    imageAlt: 'Transfer planning guidance',
  },
  {
    to: ROUTE_PATHS.studentResources,
    title: 'Student Resources',
    description: 'Canvas, online classes, tutoring, and campus support.',
    action: 'Explore resources',
    fact: '4 topics',
    icon: BookOpen,
    image: studentResourcesCardImage,
    imageAlt: 'Student resources and Canvas guidance',
    imagePosition: 'center',
  },
  {
    to: ROUTE_PATHS.vtaCard,
    title: 'VTA Card',
    description: 'Learn how to apply for the VTA SmartPass card.',
    action: 'Get your bus pass',
    fact: 'Free',
    icon: BusFront,
    image: vtaCardImage,
    imageAlt: 'VTA SmartPass guidance',
  },
  {
    to: ROUTE_PATHS.campusMap,
    title: 'Campus Map',
    description: 'Find campus buildings, services, and parking.',
    action: 'Find a place',
    fact: '23 places',
    icon: MapPin,
    image: campusMapCardImage,
    imageAlt: 'De Anza campus map',
  },
  {
    to: ROUTE_PATHS.studentJobs,
    title: 'Student Jobs',
    description: 'Explore on-campus job opportunities and how to apply.',
    action: 'Explore campus jobs',
    fact: '10 roles',
    icon: Briefcase,
    image: campusJobCardImage,
    imageAlt: 'Campus student employment',
    imageFit: 'contain',
  },
]

export default function HomePage() {
  usePageTitle(null)

  return (
    <div className="home-background">
      <PageHills className="home-hills" />

      <div className="page-shell home-page">
        <section className="home-hero">
          <h1 className="home-hero-title">
            <span className="home-hero-phrase">Welcome to</span>{' '}
            <BrushUnderline>De Anza</BrushUnderline>
          </h1>
          <p className="home-hero-intro">
            Clear, step-by-step guides to help you get started at De Anza College, made by students in the{' '}
            <Link to={ROUTE_PATHS.about}>Main.cpp club</Link>.
          </p>
        </section>

        <section className="home-card-grid" aria-label="Student guides">
          {RESOURCE_CARDS.map((card) => (
            <ResourceCard key={card.to ?? card.title} {...card} />
          ))}
        </section>

        <AskChatbotPanel title="Question not in the guides?" questions={CHATBOT_QUESTIONS}>
          Ask our chatbot. It answers questions about De Anza that these guides do not cover.
        </AskChatbotPanel>
      </div>
    </div>
  )
}
