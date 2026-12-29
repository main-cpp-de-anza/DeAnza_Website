import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './ResourceCard.css'

// Home page card linking to one guide page, or a non-link placeholder article
// when `to` is null. `icon` is a lucide-react component, `fact` a short true
// detail about the guide (like "8 steps").
export default function ResourceCard({
  to,
  title,
  description,
  action,
  fact,
  icon: Icon,
  image,
  imageAlt,
  imageFit = 'cover',
  imagePosition = 'top',
}) {
  const Card = to ? Link : 'article'
  const cardClassName = to ? 'resource-card' : 'resource-card resource-card-placeholder'
  const imageClassName = [
    'resource-card-image',
    imageFit === 'contain' ? 'resource-card-image-contain' : '',
    imagePosition === 'center' ? 'resource-card-image-center' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Card className={cardClassName} {...(to ? { to } : {})}>
      <div className="resource-card-photo">
        <div className="resource-card-image-frame">
          <img className={imageClassName} src={image} alt={imageAlt} width="528" height="280" />
        </div>
        <svg className="resource-card-wave" viewBox="0 0 264 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 20V11C60 2 120 1 180 7C215 10 240 9 264 4V20Z" />
        </svg>
        <span className="resource-card-badge">
          <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
        </span>
      </div>

      <div className="resource-card-copy">
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="resource-card-footer">
          {to ? (
            <span className="resource-card-action">
              {action}
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          ) : (
            <span className="resource-card-status">{action}</span>
          )}
          {fact && <span className="resource-card-fact">{fact}</span>}
        </div>
      </div>
    </Card>
  )
}
