import { NavLink, useNavigate } from 'react-router-dom'
import { logoutUser } from '../assets/dummyData'
import { getUserSession } from '../assets/store'

const IconSearch   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>)
const IconGrid     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>)
const IconAlert    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m10.29 3.86-8.17 14.17A1 1 0 0 0 3 19.5h18a1 1 0 0 0 .88-1.47L13.71 3.86a1 1 0 0 0-1.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>)
const IconPin      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>)
const IconArchive  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>)
const IconLogout   = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>)
const IconChevron  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>)

function getInitials(name) {
  if (!name) return 'U'
  const parts = name.trim().split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const NAV_ITEMS = [
  { to: '/dashboard',     label: 'Dashboard',     Icon: IconGrid    },
  { to: '/lost-items',    label: 'Report Lost',   Icon: IconAlert   },
  { to: '/found-items',   label: 'Report Found',  Icon: IconPin     },
]

const NAV_BROWSE = [
  { to: '/item-registry', label: 'Item Registry', Icon: IconArchive },
]

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const navigate = useNavigate()
  const user = getUserSession()
  const initials = getInitials(user?.fullName)
  const name     = user?.fullName || 'Guest User'

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay visible" onClick={onMobileClose} />
      )}

      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>

        {/* Brand */}
        <NavLink to="/dashboard" className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <IconSearch />
          </div>
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">Find<span>It</span></span>
            <span className="sidebar-brand-sub">Lost &amp; Found</span>
          </div>
        </NavLink>

        {/* Toggle (desktop only) */}
        <button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">
          <IconChevron />
        </button>

        {/* Nav */}
        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">Menu</div>

          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <Icon />
              <span className="sidebar-link-label">{label}</span>
              <span className="sidebar-link-active-dot" />
            </NavLink>
          ))}

          <div className="sidebar-nav-divider" />
          <div className="sidebar-nav-label">Browse</div>

          {NAV_BROWSE.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <Icon />
              <span className="sidebar-link-label">{label}</span>
              <span className="sidebar-link-active-dot" />
            </NavLink>
          ))}
        </nav>

        {/* Footer — user + logout */}
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{initials}</div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{name}</span>
              <span className="sidebar-user-role">Registered User</span>
            </div>
            <button className="sidebar-logout" onClick={handleLogout} title="Logout">
              <IconLogout />
            </button>
          </div>
        </div>

      </aside>
    </>
  )
}