import './Timeline.css'

// Numbered vertical list of steps with a line on the left. Use it only when
// the order matters; plain sets of items are a normal list.
//
//   <TimelineList>
//     <TimelineItem number={1}>First step</TimelineItem>
//   </TimelineList>
export function TimelineList({ className = '', children }) {
  return (
    <ol role="list" className={['timeline-list', className].filter(Boolean).join(' ')}>
      {children}
    </ol>
  )
}

export function TimelineItem({ number, children }) {
  return (
    <li className="timeline-item">
      <span className="timeline-badge" aria-hidden="true">{number}</span>
      {children}
    </li>
  )
}
