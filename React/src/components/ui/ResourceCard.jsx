import { Link } from 'react-router-dom'
import './ResourceCard.css'

// Home page card linking to one guide page.
export default function ResourceCard({ to, title, description, image, imageAlt }) {
  return (
    <Link className="resource-card" to={to}>
      <img className="card-image" src={image} alt={imageAlt} />

      <div className="card-copy">
        <h2>{title}</h2>
        <p>{description}</p>
        <span>Explore →</span>
      </div>
    </Link>
  )
}
