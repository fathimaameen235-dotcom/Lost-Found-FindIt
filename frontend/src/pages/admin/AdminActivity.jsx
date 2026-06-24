import { useState, useEffect } from 'react'
import AdminLayout from './AdminLayout'
import { getActivityLog } from '../../assets/store'
import '../../styles/dashboard.css'

const IconActivity = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,stroke:'currentColor'}}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>)

const TYPE_META = {
  register:      { label: 'Registered',    color: '#60A5FA', bg: 'rgba(96,165,250,0.08)',   border: 'rgba(96,165,250,0.2)'  },
  report_lost:   { label: 'Reported Lost', color: '#FCA5A5', bg: 'rgba(239,68,68,0.08)',    border: 'rgba(239,68,68,0.2)'   },
  report_found:  { label: 'Reported Found',color: '#86EFAC', bg: 'rgba(34,197,94,0.08)',    border: 'rgba(34,197,94,0.2)'   },
  status_change: { label: 'Status Changed',color: '#C4B5FD', bg: 'rgba(167,139,250,0.08)',  border: 'rgba(167,139,250,0.2)' },
  delete:        { label: 'Deleted',       color: '#FCA5A5', bg: 'rgba(239,68,68,0.08)',    border: 'rgba(239,68,68,0.2)'   },
}

// Exclude login & register activity — admin-only view, cleaner
const EXCLUDED = new Set(['login', 'register'])

const FILTER_LABELS = {
  all:           'All',
  report_lost:   'Reported Lost',
  report_found:  'Reported Found',
  status_change: 'Status Changed',
  delete:        'Deleted',
}

function timeAgo(iso) {
  if (!iso) return '—'
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit' })
}

export default function AdminActivity() {
  const [logs,   setLogs]   = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const all = getActivityLog().filter(l => !EXCLUDED.has(l.type))
    setLogs(all)
  }, [])

  const visible = filter === 'all' ? logs : logs.filter(l => l.type === filter)

  return (
    <AdminLayout>
      <div className="page-header" style={{ paddingTop: '0.75rem' }}>
        <div className="page-header-eyebrow"><IconActivity />Audit</div>
        <h1 className="page-title">Activity Log</h1>
        <p className="page-subtitle">Every action taken on the platform — reports, status changes, deletions.</p>
      </div>

      {/* Filter tabs */}
      <div className="filter-tabs" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
        {Object.entries(FILTER_LABELS).map(([key, label]) => (
          <button
            key={key}
            className={`filter-tab ${filter === key ? 'active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {key === 'all' ? `All (${logs.length})` : label}
          </button>
        ))}
      </div>

      {/* Log list */}
      <div className="section-card">
        {visible.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><IconActivity /></div>
            <div className="empty-state-title">No activity yet</div>
            <div className="empty-state-desc">Actions appear here as users interact with the platform.</div>
          </div>
        ) : visible.map((log, i) => {
          const meta = TYPE_META[log.type] || { label: log.type, color: '#888', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)' }
          return (
            <div key={log.id} style={{
              display: 'grid',
              gridTemplateColumns: '8px 1fr auto',
              gap: '1rem',
              padding: '1rem 1.5rem',
              borderBottom: i < visible.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              alignItems: 'center',
              transition: 'background 0.12s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.012)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* dot */}
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: meta.color, flexShrink: 0,
                boxShadow: `0 0 6px ${meta.color}60`,
              }} />

              {/* content */}
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: '0.66rem', fontWeight: 700,
                    color: meta.color, background: meta.bg,
                    border: `1px solid ${meta.border}`,
                    padding: '0.12rem 0.45rem', borderRadius: 100,
                    textTransform: 'uppercase', letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                  }}>{meta.label}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e0e0e0' }}>
                    {log.userName}
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#666', lineHeight: 1.45 }}>
                  {log.detail}
                </div>
              </div>

              {/* time */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: '0.72rem', color: '#555', whiteSpace: 'nowrap' }}>
                  {timeAgo(log.at)}
                </div>
                <div style={{ fontSize: '0.65rem', color: '#3a3a3a', marginTop: 2, whiteSpace: 'nowrap' }}>
                  {formatDate(log.at)}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </AdminLayout>
  )
}