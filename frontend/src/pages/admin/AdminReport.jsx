import { useState, useEffect, useRef } from 'react'
import AdminLayout from './AdminLayout'
import { getAllReports, updateReportStatus, deleteReport } from '../../assets/store'
import '../../styles/dashboard.css'

const IconMapPin  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:12,height:12,stroke:'currentColor'}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>)
const IconSearch  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15,stroke:'currentColor'}}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>)
const IconArchive = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,stroke:'currentColor'}}><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>)
const IconTrash   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,stroke:'currentColor'}}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>)
const IconDots    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" style={{width:15,height:15,stroke:'currentColor'}}><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></svg>)
const IconCheck   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,stroke:'currentColor'}}><polyline points="20 6 9 17 4 12"/></svg>)
const IconRecycle = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,stroke:'currentColor'}}><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.87"/></svg>)

/* ── TYPE CHIP ── */
function TypeChip({ type }) {
  const isLost = type === 'lost'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
      fontSize: '0.67rem', fontWeight: 700,
      padding: '0.22rem 0.55rem', borderRadius: 100,
      textTransform: 'uppercase', letterSpacing: '0.07em',
      background: isLost ? 'rgba(239,68,68,0.08)' : 'rgba(34,197,94,0.08)',
      color: isLost ? '#FCA5A5' : '#86EFAC',
      border: `1px solid ${isLost ? 'rgba(239,68,68,0.18)' : 'rgba(34,197,94,0.18)'}`,
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: '50%',
        background: isLost ? '#FCA5A5' : '#86EFAC',
        flexShrink: 0,
      }}/>
      {type}
    </span>
  )
}

/* ── STATUS BADGE ── */
const STATUS_MAP = {
  lost:      { color: '#FCA5A5', bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.18)',  label: 'Lost'      },
  found:     { color: '#86EFAC', bg: 'rgba(34,197,94,0.08)', border: 'rgba(34,197,94,0.18)', label: 'Found'     },
  recovered: { color: '#D4A017', bg: 'rgba(212,160,23,0.08)', border: 'rgba(212,160,23,0.2)', label: 'Recovered' },
}

function StatusBadge({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.lost
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
      fontSize: '0.72rem', fontWeight: 600,
      padding: '0.25rem 0.65rem', borderRadius: 100,
      background: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.color, flexShrink: 0 }}/>
      {s.label}
    </span>
  )
}

/* ── DROPDOWN MENU ── */
function ActionsDropdown({ report, onStatus, onDelete }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const menuItems = []
  if (report.status === 'lost') {
    menuItems.push({ label: 'Mark Found', icon: <IconCheck />, color: '#86EFAC', action: () => onStatus(report.id, 'found') })
  }
  if (report.status !== 'recovered') {
    menuItems.push({ label: 'Mark Recovered', icon: <IconRecycle />, color: '#D4A017', action: () => onStatus(report.id, 'recovered') })
  }
  menuItems.push({ label: 'Delete', icon: <IconTrash />, color: '#FCA5A5', action: () => { onDelete(report.id); setOpen(false) }, danger: true })

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: open ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 6, padding: '0.3rem 0.5rem',
          color: 'var(--text-secondary)', cursor: 'pointer',
          display: 'flex', alignItems: 'center',
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
        onMouseLeave={e => e.currentTarget.style.background = open ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}
      >
        <IconDots />
      </button>

      {open && (
        <div style={{
          position: 'absolute', right: 0, top: 'calc(100% + 6px)', zIndex: 999,
          background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 8, padding: '0.3rem',
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          minWidth: 160,
        }}>
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={() => { item.action(); setOpen(false) }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'transparent', border: 'none',
                color: item.color, padding: '0.45rem 0.7rem',
                borderRadius: 6, cursor: 'pointer',
                fontSize: '0.78rem', fontWeight: 600,
                fontFamily: 'Poppins, sans-serif',
                textAlign: 'left', transition: 'background 0.12s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = `${item.color}12`}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── MAIN COMPONENT ── */
export default function AdminReport() {
  const [reports, setReports] = useState([])
  const [filter,  setFilter]  = useState('all')
  const [search,  setSearch]  = useState('')

  const refresh = () => setReports(getAllReports())
  useEffect(() => { refresh() }, [])

  const handleStatus = (id, status) => { updateReportStatus(id, status); refresh() }
  const handleDelete = (id) => { if (!confirm('Delete this report?')) return; deleteReport(id); refresh() }

  const counts = {
    all:       reports.length,
    lost:      reports.filter(r => r.status === 'lost').length,
    found:     reports.filter(r => r.status === 'found').length,
    recovered: reports.filter(r => r.status === 'recovered').length,
  }

  const visible = reports.filter(r => {
    if (filter !== 'all' && r.status !== filter) return false
    const q = search.toLowerCase()
    if (q && !r.name.toLowerCase().includes(q) &&
        !r.userName?.toLowerCase().includes(q) &&
        !r.location?.toLowerCase().includes(q)) return false
    return true
  })

  return (
    <AdminLayout>
      <div className="page-header">
        <div className="page-header-eyebrow"><IconArchive />Reports</div>
        <h1 className="page-title">All Reports</h1>
        <p className="page-subtitle">Every lost and found report across all users — manage status, delete entries.</p>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div className="search-bar-wrap" style={{ flex: 1, maxWidth: 360 }}>
          <span className="search-bar-icon"><IconSearch /></span>
          <input
            className="search-bar-input"
            placeholder="Search by item, user, or location…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          {['all','lost','found','recovered'].map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="section-card">
        <div style={{ overflowX: 'auto' }}>
          {visible.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><IconArchive /></div>
              <div className="empty-state-title">No reports found</div>
              <div className="empty-state-desc">
                {search || filter !== 'all' ? 'Try a different filter or search.' : 'No reports submitted yet.'}
              </div>
            </div>
          ) : (
            <table className="reports-table" style={{ minWidth: 780 }}>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Reported By</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right', paddingRight: '1rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(r => (
                  <tr key={r.id}>
                    {/* Item */}
                    <td style={{ minWidth: 160 }}>
                      <div className="td-item-name">{r.name}</div>
                      {r.description && (
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
                          {r.description.length > 45 ? r.description.slice(0, 45) + '…' : r.description}
                        </div>
                      )}
                    </td>
                    {/* User */}
                    <td style={{ minWidth: 130 }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-primary)' }}>{r.userName}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{r.userEmail}</div>
                    </td>
                    {/* Location */}
                    <td style={{ minWidth: 140 }}>
                      <div className="td-location" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <IconMapPin />{r.location}
                      </div>
                    </td>
                    {/* Date */}
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {r.date ? new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' }) : '—'}
                    </td>
                    {/* Type */}
                    <td><TypeChip type={r.type} /></td>
                    {/* Status */}
                    <td><StatusBadge status={r.status} /></td>
                    {/* Actions */}
                    <td style={{ textAlign: 'right', paddingRight: '0.75rem' }}>
                      <ActionsDropdown report={r} onStatus={handleStatus} onDelete={handleDelete} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}