import './Timeline.css'

// Vertical list of steps or bullet points with a line on the left.
//
//   <TimelineList>                         numbered steps, big badges (default)
//   <TimelineList variant="compact-numbered">  small numbers, tight rows
//   <TimelineList variant="bullet">        dots instead of numbers, renders <ul>
//
// Each child is a <TimelineItem>. Give it `number` to show a number in the
// badge; leave it out for a dot.
export function TimelineList({ variant = 'numbered', className = '', children }) {
  const ListTag = variant === 'bullet' ? 'ul' : 'ol'
  const variantClass = variant === 'numbered' ? '' : `timeline-list--${variant}`
  const classes = ['timeline-list', variantClass, className].filter(Boolean).join(' ')
  return <ListTag className={classes}>{children}</ListTag>
}

export function TimelineItem({ number, children }) {
  return (
    <li className="timeline-item">
      <span className="timeline-badge">{number}</span>
      {children}
    </li>
  )
}
