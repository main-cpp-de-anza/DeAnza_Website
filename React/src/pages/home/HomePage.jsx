import ResourceCard from '../../components/ui/ResourceCard'
import { ROUTE_PATHS } from '../../config/siteNavigation'
import campusMapCardImage from './images/campus-map-card.png'
import registrationCardImage from './images/registration-card.png'
import transferringCardImage from './images/transferring-card.png'
import vtaCardImage from './images/vta-card.png'
import './HomePage.css'

const RESOURCE_CARDS = [
  {
    to: ROUTE_PATHS.registration,
    title: 'Student Registration',
    description: 'Plan your classes and complete registration steps.',
    image: registrationCardImage,
    imageAlt: 'Student registration guidance',
  },
  {
    to: ROUTE_PATHS.transferring,
    title: 'Transferring',
    description: 'Explore ASSIST, TAG, and transfer resources.',
    image: transferringCardImage,
    imageAlt: 'Transfer planning guidance',
  },
  {
    to: ROUTE_PATHS.vtaCard,
    title: 'VTA Card',
    description: 'Learn how to apply for VTA SmartPass Card.',
    image: vtaCardImage,
    imageAlt: 'VTA SmartPass guidance',
  },
  {
    to: ROUTE_PATHS.campusMap,
    title: 'Campus Map',
    description: 'Find campus buildings, services, and parking.',
    image: campusMapCardImage,
    imageAlt: 'De Anza campus map',
  },
]

export default function HomePage() {
  return (
    <div className="page-shell home-page">
      <section className="home-hero">
        <p className="eyebrow">Main.Cpp Club</p>
        <h1 className="serif-title">Welcome to De Anza</h1>
        <p className="home-hero-intro">
          We are here to help you prepare for your study at De Anza College with clear, step-by-step guides.
        </p>
      </section>

      <section className="resource-card-grid" aria-label="Student resources">
        {RESOURCE_CARDS.map((card) => (
          <ResourceCard key={card.to} {...card} />
        ))}
      </section>
    </div>
  )
}
