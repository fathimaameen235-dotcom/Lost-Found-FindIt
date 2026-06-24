const IconMapPin = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)
const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
)
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
)

function StatusBadge({ status }) {
  return (
    <span className={`badge ${status}`}>
      <span className="badge-dot" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default function ItemCard({ item }) {
  const dateStr = new Date(item.date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  })

  return (
    <div className={`item-card ${item.status}`}>
      <div className="item-card-header">
        <span className="item-card-name">{item.name}</span>
        <StatusBadge status={item.status} />
      </div>

      {item.description && (
        <p style={{
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          lineHeight: 1.55,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.description}
        </p>
      )}

      <div className="item-card-meta">
        <div className="item-card-meta-row">
          <IconMapPin />
          {item.location}
        </div>
        <div className="item-card-meta-row">
          <IconCalendar />
          {dateStr}
        </div>
        {item.reportedBy && (
          <div className="item-card-meta-row">
            <IconUser />
            Reported by {item.reportedBy}
          </div>
        )}
      </div>

      <div className="item-card-footer">
        <span className="item-card-id">{item.id}</span>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          {item.contact}
        </span>
      </div>
    </div>
  )
}