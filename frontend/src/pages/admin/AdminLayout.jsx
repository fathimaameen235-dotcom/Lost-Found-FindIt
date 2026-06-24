import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getAdminSession, clearAdminSession } from '../../assets/store'
import '../../styles/sidebar.css'

const IconGrid     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>)
const IconUsers    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>)
const IconArchive  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>)
const IconActivity = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>)
const IconLogOut   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>)
const IconShield   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>)
const IconMenu     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>)
const IconChevron  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>)

const NAV = [
  { to: '/admin',          label: 'Overview',     Icon: IconGrid     },
  { to: '/admin/reports',  label: 'All Reports',  Icon: IconArchive  },
  { to: '/admin/users',    label: 'Users',        Icon: IconUsers    },
  { to: '/admin/activity', label: 'Activity Log', Icon: IconActivity },
]

const PAGE_TITLES = {
  '/admin':          'Admin Overview',
  '/admin/reports':  'All Reports',
  '/admin/users':    'Users',
  '/admin/activity': 'Activity Log',
}

function getInitials(name) {
  if (!name) return 'A'
  const parts = name.trim().split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function AdminLayout({ children }) {
  const [collapsed,  setCollapsed]  = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const pageTitle = PAGE_TITLES[location.pathname] || 'Admin'
  const admin     = getAdminSession()
  const adminName = admin?.fullName || 'Admin'
  const initials  = getInitials(adminName)

  const handleLogout = () => {
    clearAdminSession()
    navigate('/admin/login')
  }

  return (
    <div className="shell">

      {mobileOpen && (
        <div className="sidebar-overlay visible" onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`sidebar admin-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>

        <button className="sidebar-toggle" onClick={() => setCollapsed(c => !c)} aria-label="Toggle sidebar">
          <IconChevron />
        </button>

        <Link to="/admin" className="sidebar-brand" onClick={() => setMobileOpen(false)}>
          <div className="sidebar-brand-icon" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}>
            <IconShield />
          </div>
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">Find<span>It</span></span>
            <span className="sidebar-brand-sub">Admin Panel</span>
          </div>
        </Link>

        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">Management</div>
          {NAV.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              className={`sidebar-link${location.pathname === to ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon />
              <span className="sidebar-link-label">{label}</span>
              <span className="sidebar-link-active-dot" />
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar" style={{
              background: 'rgba(239,68,68,0.12)',
              border: '1px solid rgba(239,68,68,0.28)',
              color: '#fca5a5',
            }}>
              {initials}
            </div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{adminName}</span>
              <span className="sidebar-user-role" style={{ color: '#fca5a5' }}>Administrator</span>
            </div>
            <button className="sidebar-logout" onClick={handleLogout} title="Logout">
              <IconLogOut />
            </button>
          </div>
        </div>

      </aside>

      {/* ── Main area ── */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="topbar-menu" onClick={() => setMobileOpen(o => !o)} aria-label="Open menu">
              <IconMenu />
            </button>
            <span className="topbar-title">{pageTitle}</span>
          </div>
          <div className="topbar-right">
            <div className="topbar-avatar" style={{
              background: 'rgba(239,68,68,0.12)',
              border: '1px solid rgba(239,68,68,0.3)',
              color: '#fca5a5',
            }}>
              {initials}
            </div>
          </div>
        </header>

        <main style={{
          flex: 1,
          padding: '2.5rem 2rem',
          maxWidth: 1200,
          width: '100%',
          boxSizing: 'border-box',
        }}>
          {children}
        </main>
      </div>

    </div>
  )
}