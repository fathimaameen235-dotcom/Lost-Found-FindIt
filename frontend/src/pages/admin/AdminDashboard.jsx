
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from './AdminLayout'
import { getAdminStats, getAllReports, getActivityLog, updateReportStatus, deleteReport } from '../../assets/store'
import '../../styles/dashboard.css'

const IconAlert    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,stroke:'currentColor'}}><path d="m10.29 3.86-8.17 14.17A1 1 0 0 0 3 19.5h18a1 1 0 0 0 .88-1.47L13.71 3.86a1 1 0 0 0-1.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>)
const IconCheck    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,stroke:'currentColor'}}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>)
const IconRefresh  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,stroke:'currentColor'}}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>)
const IconPulse    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,stroke:'currentColor'}}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>)
const IconUsers    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,stroke:'currentColor'}}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>)
const IconPin      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:11,height:11,stroke:'currentColor'}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>)
const IconTrash    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:11,height:11,stroke:'currentColor'}}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>)
const IconArrow    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:11,height:11,stroke:'currentColor'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>)
const IconShield   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:11,height:11,stroke:'currentColor'}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>)
const IconLogin    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,stroke:'currentColor'}}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>)

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

function StatusBadge({ status }) {
  const map = {
    lost:      { bg: 'rgba(239,68,68,.12)',   border: 'rgba(239,68,68,.25)',   color: '#fca5a5', dot: '#ef4444' },
    found:     { bg: 'rgba(34,197,94,.1)',    border: 'rgba(34,197,94,.22)',   color: '#86efac', dot: '#22c55e' },
    recovered: { bg: 'rgba(234,179,8,.1)',    border: 'rgba(234,179,8,.25)',   color: '#fde047', dot: '#eab308' },
  }
  const s = map[status] || map.lost
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 9px', borderRadius: 100,
      fontSize: '0.68rem', fontWeight: 700,
      background: s.bg, border: `1px solid ${s.border}`, color: s.color,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

const STAT_CONFIG = [
  { key: 'totalReports',   label: 'Total Reports', Icon: IconPulse,   accent: '#eab308', bg: 'rgba(234,179,8,.08)',   border: 'rgba(234,179,8,.15)'   },
  { key: 'lostCount',      label: 'Lost',          Icon: IconAlert,   accent: '#f87171', bg: 'rgba(239,68,68,.08)',   border: 'rgba(239,68,68,.15)'   },
  { key: 'foundCount',     label: 'Found',         Icon: IconCheck,   accent: '#4ade80', bg: 'rgba(34,197,94,.08)',   border: 'rgba(34,197,94,.15)'   },
  { key: 'recoveredCount', label: 'Recovered',     Icon: IconRefresh, accent: '#c084fc', bg: 'rgba(192,132,252,.08)', border: 'rgba(192,132,252,.15)' },
  { key: 'totalUsers',     label: 'Users',         Icon: IconUsers,   accent: '#60a5fa', bg: 'rgba(96,165,250,.08)',  border: 'rgba(96,165,250,.15)'  },
  { key: 'activeReports',  label: 'Active',        Icon: IconPulse,   accent: '#fb923c', bg: 'rgba(251,146,60,.08)',  border: 'rgba(251,146,60,.15)'  },
]

const ACTIVITY_META = {
  register:      { Icon: IconUsers,   color: '#60a5fa', label: 'Registered'     },
  login:         { Icon: IconLogin,   color: '#a78bfa', label: 'Logged in'      },
  report_lost:   { Icon: IconAlert,   color: '#f87171', label: 'Lost report'    },
  report_found:  { Icon: IconCheck,   color: '#4ade80', label: 'Found report'   },
  status_change: { Icon: IconRefresh, color: '#c084fc', label: 'Status updated' },
  delete:        { Icon: IconTrash,   color: '#f87171', label: 'Deleted'        },
}

export default function AdminDashboard() {
  const [stats,    setStats]    = useState({})
  const [reports,  setReports]  = useState([])
  const [activity, setActivity] = useState([])

  const refresh = () => {
    setStats(getAdminStats())
    setReports(getAllReports())
    setActivity(getActivityLog().slice(0, 9))
  }

  useEffect(() => { refresh() }, [])

  const handleStatus = (id, status) => { updateReportStatus(id, status); refresh() }
  const handleDelete = (id) => { if (!confirm('Delete this report?')) return; deleteReport(id); refresh() }

  return (
    <AdminLayout>

      {/* ── Page Header ── */}
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: '#ef4444',
          background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.15)',
          borderRadius: 20, padding: '3px 10px', marginBottom: 10,
        }}>
          <IconShield /> Admin Panel
        </div>
        <h1 style={{
          fontSize: '1.65rem', fontWeight: 800, color: '#f0f0f0',
          letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 5,
        }}>
          Platform Overview
        </h1>
        <p style={{ fontSize: '0.78rem', color: '#555' }}>
          Live visibility across all reports, users, and system activity.
        </p>
      </div>

      {/* ── Stat Cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '0.8rem', marginBottom: '1.75rem' }}>
        {STAT_CONFIG.map(({ key, label, Icon, accent, bg, border }) => (
          <div key={key} style={{
            background: '#0a0a0a',
            border: `1px solid ${border}`,
            borderRadius: 12,
            padding: '1rem 1.1rem',
            position: 'relative', overflow: 'hidden',
            transition: 'transform 0.15s, border-color 0.15s',
            cursor: 'default',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = accent + '55' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = border }}
          >
            {/* Glow bar */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
              background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            }} />
            {/* Icon */}
            <div style={{
              width: 28, height: 28, borderRadius: 7, marginBottom: 10,
              background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: accent,
            }}>
              <Icon />
            </div>
            {/* Value */}
            <div style={{
              fontSize: '1.85rem', fontWeight: 800, color: '#f0f0f0',
              lineHeight: 1, letterSpacing: '-0.04em', marginBottom: 4,
            }}>
              {stats[key] || 0}
            </div>
            {/* Label */}
            <div style={{ fontSize: '0.65rem', fontWeight: 600, color: '#444', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* ── Main Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: '1rem' }}>

        {/* ── Reports Table ── */}
        <div style={{
          background: '#0a0a0a',
          border: '1px solid rgba(255,255,255,.055)',
          borderRadius: 14, overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.9rem 1.25rem',
            borderBottom: '1px solid rgba(255,255,255,.04)',
          }}>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e0e0e0' }}>Recent Reports</div>
              <div style={{ fontSize: '0.65rem', color: '#444', marginTop: 1 }}>Latest submitted items</div>
            </div>
            <Link to="/admin/reports" style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontSize: '0.7rem', fontWeight: 600, color: '#eab308',
              textDecoration: 'none',
              background: 'rgba(234,179,8,.07)',
              border: '1px solid rgba(234,179,8,.18)',
              borderRadius: 6, padding: '0.28rem 0.7rem',
            }}>
              View all <IconArrow />
            </Link>
          </div>

          {reports.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#333' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: 4 }}>No reports yet</div>
              <div style={{ fontSize: '0.7rem' }}>Reports from users will appear here.</div>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 480 }}>
                <thead>
                  <tr>
                    {['Item', 'User', 'Location', 'Status', ''].map(h => (
                      <th key={h} style={{
                        padding: '0.6rem 1rem', textAlign: 'left',
                        fontSize: '0.62rem', fontWeight: 700, color: '#333',
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                        borderBottom: '1px solid rgba(255,255,255,.04)',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reports.slice(0, 8).map((r, i) => (
                    <tr key={r.id} style={{ borderBottom: i < Math.min(reports.length, 8) - 1 ? '1px solid rgba(255,255,255,.03)' : 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.012)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '0.75rem 1rem', maxWidth: 130 }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e0e0e0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {r.name}
                        </div>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <div style={{ fontSize: '0.73rem', color: '#666' }}>{r.userName}</div>
                      </td>
                      <td style={{ padding: '0.75rem 1rem', maxWidth: 140 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.72rem', color: '#555' }}>
                          <IconPin />
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.location}</span>
                        </div>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <StatusBadge status={r.status} />
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <div style={{ display: 'flex', gap: 5, justifyContent: 'flex-end' }}>
                          {r.status !== 'recovered' && (
                            <button onClick={() => handleStatus(r.id, 'recovered')} style={{
                              background: 'rgba(234,179,8,.08)', border: '1px solid rgba(234,179,8,.2)',
                              color: '#eab308', borderRadius: 5, padding: '0.22rem 0.55rem',
                              fontSize: '0.66rem', fontWeight: 600, cursor: 'pointer',
                              fontFamily: 'inherit', whiteSpace: 'nowrap',
                            }}>
                              ✓ Recovered
                            </button>
                          )}
                          <button onClick={() => handleDelete(r.id)} style={{
                            background: 'rgba(239,68,68,.07)', border: '1px solid rgba(239,68,68,.15)',
                            color: '#f87171', borderRadius: 5, padding: '0.22rem 0.42rem',
                            cursor: 'pointer', display: 'flex', alignItems: 'center',
                          }}>
                            <IconTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Live Activity ── */}
        <div style={{
          background: '#0a0a0a',
          border: '1px solid rgba(255,255,255,.055)',
          borderRadius: 14, overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.9rem 1.25rem',
            borderBottom: '1px solid rgba(255,255,255,.04)',
            flexShrink: 0,
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 700, color: '#e0e0e0' }}>
                <span style={{ color: '#eab308', display:'flex' }}><IconPulse /></span>
                Live Activity
              </div>
              <div style={{ fontSize: '0.65rem', color: '#444', marginTop: 1 }}>Real-time platform events</div>
            </div>
            <Link to="/admin/activity" style={{ fontSize: '0.7rem', color: '#eab308', textDecoration: 'none' }}>
              See all →
            </Link>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {activity.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#333', fontSize: '0.78rem' }}>No activity yet</div>
            ) : (
              activity.map((log, i) => {
                const meta = ACTIVITY_META[log.type] || { Icon: IconPulse, color: '#555', label: log.type }
                const { Icon } = meta
                return (
                  <div key={log.id} style={{
                    display: 'flex', gap: '0.65rem',
                    padding: '0.7rem 1.25rem',
                    borderBottom: i < activity.length - 1 ? '1px solid rgba(255,255,255,.03)' : 'none',
                    alignItems: 'flex-start',
                    transition: 'background 0.12s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.012)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{
                      width: 26, height: 26, borderRadius: 7, flexShrink: 0,
                      background: `${meta.color}12`, border: `1px solid ${meta.color}25`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: meta.color, marginTop: 1,
                    }}>
                      <Icon />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: '0.6rem', fontWeight: 700, color: meta.color,
                        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2,
                      }}>
                        {meta.label}
                      </div>
                      <div style={{
                        fontSize: '0.74rem', color: '#ccc', fontWeight: 500, lineHeight: 1.35,
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {log.detail}
                      </div>
                      <div style={{ fontSize: '0.62rem', color: '#3a3a3a', marginTop: 2, display: 'flex', gap: 4 }}>
                        <span style={{ color: '#555' }}>{log.userName}</span>
                        <span>·</span>
                        <span>{timeAgo(log.at)}</span>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

      </div>
    </AdminLayout>
  )
}