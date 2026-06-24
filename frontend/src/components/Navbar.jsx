import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { getSessionUser, logoutUser } from '../assets/dummyData'
import '../styles/dashboard.css'

/* ---- Icons ---- */
const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
)
const IconGrid = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
  </svg>
)
const IconAlertTriangle = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m10.29 3.86-8.17 14.17A1 1 0 0 0 3 19.5h18a1 1 0 0 0 .88-1.47L13.71 3.86a1 1 0 0 0-1.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
)
const IconCheckCircle = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)
const IconList = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
)
const IconLogOut = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

const NAV_LINKS = [
  { to: '/dashboard',     label: 'Dashboard',     Icon: IconGrid },
  { to: '/report-lost',   label: 'Lost Items',    Icon: IconAlertTriangle },
  { to: '/report-found',  label: 'Found Items',   Icon: IconCheckCircle },
  { to: '/item-registry', label: 'Item Registry', Icon: IconList },
]

function getInitials(name) {
  if (!name) return 'GU'
  const parts = name.trim().split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Navbar() {
  const navigate  = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const user     = getSessionUser()
  const userName = user?.fullName || 'Guest User'
  const initials = getInitials(userName)

  const handleLogout = () => {
    logoutUser()
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* Brand */}
        <NavLink to="/dashboard" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <div className="navbar-brand-icon"><IconSearch /></div>
          <span className="navbar-brand-name">Find<span>It</span></span>
        </NavLink>

        {/* Desktop nav */}
        <ul className="navbar-nav">
          {NAV_LINKS.map(({ to, label, Icon }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => isActive ? 'active' : ''}>
                <Icon />{label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop right — user info + logout */}
        <div className="navbar-actions">
          <div className="topbar-user" style={{ marginRight: '8px' }}>
            <div className="topbar-avatar">{initials}</div>
            <div className="topbar-user-info">
              <span className="topbar-user-name">{userName}</span>
              <span className="topbar-user-role">Registered User</span>
            </div>
          </div>
          <button className="navbar-logout" onClick={handleLogout}>
            <IconLogOut />Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`navbar-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(p => !p)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`navbar-mobile${menuOpen ? ' open' : ''}`}>

        {/* User info at top of mobile menu */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 16px 10px',
          borderBottom: '1px solid rgba(234,179,8,.08)',
          marginBottom: '6px',
        }}>
          <div className="topbar-avatar">{initials}</div>
          <div>
            <div className="topbar-user-name">{userName}</div>
            <div className="topbar-user-role">Registered User</div>
          </div>
        </div>

        {NAV_LINKS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            <Icon />{label}
          </NavLink>
        ))}

        <button className="navbar-mobile-logout" onClick={handleLogout}>
          <IconLogOut />Logout
        </button>
      </div>
    </nav>
  )
}