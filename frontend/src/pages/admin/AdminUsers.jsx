import { useState, useEffect } from 'react'
import AdminLayout from './AdminLayout'
import { getAllUsers } from '../../assets/store'
import '../../styles/dashboard.css'

const IconUsers  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,stroke:'currentColor'}}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>)
const IconSearch = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15,stroke:'currentColor'}}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>)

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

function getInitials(name) {
  if (!name) return 'U'
  const parts = name.trim().split(' ').filter(Boolean)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function AdminUsers() {
  const [users,  setUsers]  = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => { setUsers(getAllUsers()) }, [])

  const visible = search
    ? users.filter(u =>
        u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
      )
    : users

  return (
    <AdminLayout>
      <div className="page-header" style={{ paddingTop: '0.75rem' }}>
        <div className="page-header-eyebrow"><IconUsers />Users</div>
        <h1 className="page-title">Registered Users</h1>
        <p className="page-subtitle">All users registered on the platform.</p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '1.5rem', maxWidth: 380 }}>
        <div className="search-bar-wrap">
          <span className="search-bar-icon"><IconSearch /></span>
          <input
            className="search-bar-input"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="section-card">
        <div style={{ overflowX: 'auto' }}>
          {visible.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><IconUsers /></div>
              <div className="empty-state-title">No users found</div>
              <div className="empty-state-desc">
                {search ? 'No users match your search.' : 'Users appear here once they register.'}
              </div>
            </div>
          ) : (
            <table className="reports-table" style={{ minWidth: 820 }}>
              <thead>
                <tr>
                  <th>User</th>
                  <th style={{ textAlign: 'center' }}>Lost</th>
                  <th style={{ textAlign: 'center' }}>Found</th>
                  <th style={{ textAlign: 'center' }}>Recovered</th>
                  <th style={{ textAlign: 'center' }}>Total</th>
                  <th>Joined</th>
                  <th>Last Active</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((u, idx) => (
                  <tr key={u.id || u.email || idx}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                          background: 'rgba(234,179,8,0.1)',
                          border: '1px solid rgba(234,179,8,0.25)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.75rem', fontWeight: 700, color: '#eab308',
                        }}>
                          {getInitials(u.fullName)}
                        </div>
                        <div>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f0f0f0' }}>{u.fullName}</div>
                          <div style={{ fontSize: '0.7rem', color: '#666' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FCA5A5' }}>
                        {u.lostCount ?? '—'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#86EFAC' }}>
                        {u.foundCount ?? '—'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#C4B5FD' }}>
                        {u.recoveredCount ?? '—'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span style={{
                        fontSize: '0.75rem', fontWeight: 600,
                        background: 'rgba(234,179,8,0.08)',
                        border: '1px solid rgba(234,179,8,0.18)',
                        color: '#eab308',
                        borderRadius: 100, padding: '0.15rem 0.55rem',
                      }}>
                        {u.totalReports ?? '—'}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.76rem', color: '#666' }}>
                      {u.createdAt
                        ? new Date(u.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })
                        : '—'}
                    </td>
                    <td style={{ fontSize: '0.76rem', color: '#666' }}>
                      {timeAgo(u.lastActive)}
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