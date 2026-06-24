import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import { getUserReports, getAllReports, getUserSession } from '../assets/store'
import '../styles/dashboard.css'

const IconAlertTriangle = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m10.29 3.86-8.17 14.17A1 1 0 0 0 3 19.5h18a1 1 0 0 0 .88-1.47L13.71 3.86a1 1 0 0 0-1.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>)
const IconCheckCircle  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>)
const IconRefreshCw    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>)
const IconActivity     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>)
const IconMapPin       = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>)
const IconArrowRight   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>)
const IconArchive      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>)
const IconTrendingUp   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>)
const IconUser         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>)
const IconGlobe        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>)

function StatusBadge({ status }) {
  return (
    <span className={`badge ${status}`}>
      <span className="badge-dot" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon"><IconArchive /></div>
      <div className="empty-state-title">No reports yet</div>
      <div className="empty-state-desc">Start by reporting a lost or found item above.</div>
    </div>
  )
}

export default function Dashboard() {
  const [myReports,  setMyReports]  = useState([])
  const [allReports, setAllReports] = useState([])
  const user      = getUserSession()
  const firstName = user?.fullName?.trim().split(' ')[0] || 'there'

  useEffect(() => {
    setMyReports(getUserReports())
    setAllReports(getAllReports())
  }, [])

  const myLost      = myReports.filter(r => r.status === 'lost').length
  const myFound     = myReports.filter(r => r.status === 'found').length
  const myRecovered = myReports.filter(r => r.status === 'recovered').length
  const myActive    = myReports.filter(r => r.status !== 'recovered').length

  const recentMine    = myReports.slice(0, 5)
  const platformTotal = allReports.length
  const platformOpen  = allReports.filter(r => r.status !== 'recovered').length
  const platformDone  = allReports.filter(r => r.status === 'recovered').length

  const statsData = [
    { label: 'My Lost Items',    value: myLost,      color: 'gold',      Icon: IconAlertTriangle, sub: 'Awaiting recovery',    trend: 'Your reports', trendDir: 'neutral' },
    { label: 'My Found Reports', value: myFound,     color: 'green',     Icon: IconCheckCircle,   sub: 'Items you reported',   trend: 'Your reports', trendDir: 'neutral' },
    { label: 'Recovered',        value: myRecovered, color: 'recovered', Icon: IconRefreshCw,     sub: 'Successfully matched', trend: 'All time',     trendDir: 'neutral' },
    { label: 'Active Reports',   value: myActive,    color: 'neutral',   Icon: IconActivity,      sub: 'Currently open',       trend: 'Pending',      trendDir: 'neutral' },
  ]

  return (
    <DashboardLayout>
      <div className="page-header">
        <div className="page-header-eyebrow"><IconActivity />Overview</div>
        <h1 className="page-title">Welcome back, {firstName}</h1>
        <p className="page-subtitle">Here is a summary of your lost and found activity.</p>
      </div>

      {/* My Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {statsData.map(({ label, value, color, Icon, sub, trend, trendDir }) => (
          <div key={label} className={`stat-card ${color}`}>
            <div className="stat-card-header">
              <span className="stat-card-label">{label}</span>
              <div className={`stat-card-icon ${color}`}><Icon /></div>
            </div>
            <div className="stat-card-value">{value}</div>
            <div className="stat-card-sub">{sub}</div>
            <div className={`stat-card-trend ${trendDir}`}>
              <IconTrendingUp style={{ width: 11, height: 11 }} />
              {trend}
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard grid */}
      <div className="dashboard-grid">

        {/* My Recent Reports */}
        <div className="section-card">
          <div className="section-card-header">
            <span className="section-card-title">My Recent Reports</span>
            <span className="section-card-count">{myReports.length} total</span>
          </div>
          <div className="section-card-body" style={{ padding: '0 1.75rem' }}>
            {recentMine.length === 0 ? <EmptyState /> : (
              <table className="reports-table">
                <thead>
                  <tr>
                    <th>Item</th><th>Location</th><th>Date</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMine.map(item => (
                    <tr key={item.id}>
                      <td className="td-item-name">{item.name}</td>
                      <td>
                        <div className="td-location">
                          <IconMapPin />
                          {item.location}
                        </div>
                      </td>
                      <td>{new Date(item.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                      <td><StatusBadge status={item.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div style={{ padding: '1rem 1.75rem', borderTop: '1px solid var(--border-subtle)' }}>
            <Link to="/item-registry" className="btn btn-ghost" style={{ fontSize: '0.8rem' }}>
              View all items <IconArrowRight />
            </Link>
          </div>
        </div>

        {/* Right col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Quick Actions */}
          <div className="section-card">
            <div className="section-card-header">
              <span className="section-card-title">Quick Actions</span>
            </div>
            <div className="quick-actions">
              <Link to="/lost-items" className="quick-action-btn">
                <IconAlertTriangle />Report a Lost Item
                <span className="quick-action-btn-arrow"><IconArrowRight /></span>
              </Link>
              <Link to="/found-items" className="quick-action-btn">
                <IconMapPin />Report a Found Item
                <span className="quick-action-btn-arrow"><IconArrowRight /></span>
              </Link>
              <Link to="/item-registry" className="quick-action-btn">
                <IconArchive />Browse Item Registry
                <span className="quick-action-btn-arrow"><IconArrowRight /></span>
              </Link>
            </div>
          </div>

          {/* Platform Stats */}
          <div className="section-card">
            <div className="section-card-header">
              <span className="section-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <IconGlobe style={{ width: 14, height: 14, stroke: 'var(--accent-gold)' }} />
                Platform Stats
              </span>
            </div>
            <div style={{ padding: '1.25rem 1.75rem', display: 'flex', justifyContent: 'space-between' }}>
              {[
                { label: 'Total Reports', val: platformTotal, icon: <IconArchive /> },
                { label: 'Open',          val: platformOpen,  icon: <IconActivity /> },
                { label: 'Recovered',     val: platformDone,  icon: <IconCheckCircle /> },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  )
}