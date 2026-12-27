import { ArrowRight, ExternalLink, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import './GuideNote.css'

export default function GuideNote({ icon: Icon = Info, title, action, children }) {
  return (
    <aside className="guide-note">
      <span className="guide-note-badge" aria-hidden="true">
        <Icon size={17} />
      </span>
      <div className="guide-note-body">
        {title ? <h3 className="guide-note-title">{title}</h3> : null}
        <div className={title ? 'guide-note-text' : 'guide-note-text guide-note-text-standalone'}>
          {children}
        </div>
      </div>
      {action?.to ? (
        <Link className="guide-note-action" to={action.to}>
          {action.label}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      ) : action?.href ? (
        <a className="guide-note-action" href={action.href} target="_blank" rel="noreferrer">
          {action.label}
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      ) : null}
    </aside>
  )
}
