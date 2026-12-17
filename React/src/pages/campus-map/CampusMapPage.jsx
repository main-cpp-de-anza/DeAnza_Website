import BrowserMockup from '../../components/ui/BrowserMockup'
import campusMapImage from './images/campus-map.png'
import './CampusMapPage.css'

// Google Maps link for each place shown in the "Important Locations" list.
const IMPORTANT_LOCATIONS = [
  { name: 'De Anza location', mapUrl: 'https://maps.app.goo.gl/7CAygqfMiLQjEXkP8' },
  { name: 'Flint Center Parking Structure', mapUrl: 'https://maps.app.goo.gl/RzvPFVJiEi3btyXdA' },
  { name: 'Registration & Student Services', mapUrl: 'https://maps.app.goo.gl/ohuxoV8d51iN2Y3z5' },
  { name: 'S Quad Building', mapUrl: 'https://maps.app.goo.gl/PoSAxyVELiUc8mja9' },
  { name: 'De Anza Parking Lot E', mapUrl: 'https://maps.app.goo.gl/3KncBRJAdW6KTKe8' },
  { name: 'De Anza College Library', mapUrl: 'https://maps.app.goo.gl/Cf9hZWBzmzc1DUnU8' },
  { name: 'Building G', mapUrl: 'https://maps.app.goo.gl/2EYn78NTJcdLWqVNA' },
  { name: 'Baseball Field', mapUrl: 'https://maps.app.goo.gl/irsWJUBviFrtDhfm7' },
  { name: 'Tennis Court', mapUrl: 'https://maps.app.goo.gl/DhHkRStSGSjnJjvm6' },
  { name: 'Soccer Field', mapUrl: 'https://maps.app.goo.gl/s3zuCcKLBQHNKqVNA' },
  { name: 'College Soccer Field Parking Lot C', mapUrl: 'https://maps.app.goo.gl/Fjo5wB8THDSRk9DD8' },
]

export default function CampusMapPage() {
  return (
    <article className="page-container campus-map-page">
      <div className="campus-map-intro">
        <h1 className="heading-pill">Campus Map</h1>
        <p>Find your way around De Anza College</p>
      </div>

      <div className="campus-map-layout">
        <div>
          <BrowserMockup>
            <img src={campusMapImage} alt="De Anza College campus map" />
          </BrowserMockup>
        </div>

        <div>
          <h3 className="campus-map-locations-title">Important Locations</h3>
          <ul className="campus-map-links">
            {IMPORTANT_LOCATIONS.map(({ name, mapUrl }) => (
              <li key={name}>
                <a href={mapUrl} target="_blank" rel="noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
