import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../assets/dummyData'
import '../styles/auth.css'

const IconSearch      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>)
const IconMail        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>)
const IconLock        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>)
const IconEye         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>)
const IconEyeOff      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>)
const IconAlertCircle = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>)
const IconShield      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>)
const IconZap         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>)
const IconArchive     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>)

export default function Login() {
  const [form,    setForm]    = useState({ email: '', password: '' })
  const [showPw,  setShowPw]  = useState(false)
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handle = (k, v) => { setForm(f => ({ ...f, [k]: v })); setError('') }

  const submit = () => {
    if (!form.email || !form.password) { setError('Please fill in all fields'); return }
    setLoading(true)
    setTimeout(() => {
      const res = loginUser(form)
      setLoading(false)
      if (res.error) { setError(res.error); return }
      navigate('/dashboard')
    }, 700)
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-panel">
        <div className="auth-brand">
          <div className="auth-brand-logo">
            <div className="auth-brand-icon"><IconSearch /></div>
            <span className="auth-brand-name">Find<span>It</span></span>
          </div>
          <div className="auth-brand-tagline">Lost &amp; Found Management System</div>
        </div>

        <div className="auth-card">
          <span className="auth-card-corner-bl" />
          <span className="auth-card-corner-br" />

          <div className="auth-card-header">
            <h1 className="auth-card-title">Welcome back</h1>
            <p className="auth-card-subtitle">Sign in to access your dashboard</p>
          </div>

          {error && (
            <div className="auth-alert error" style={{ marginBottom: '1rem' }}>
              <IconAlertCircle />{error}
            </div>
          )}

          <div className="auth-form">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconMail /></span>
                <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => handle('email', e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconLock /></span>
                <input className="form-input" type={showPw ? 'text' : 'password'} placeholder="Enter your password" value={form.password} onChange={e => handle('password', e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
                <button className="input-toggle" onClick={() => setShowPw(p => !p)}>{showPw ? <IconEyeOff /> : <IconEye />}</button>
              </div>
            </div>
            <button className={`auth-btn ${loading ? 'loading' : ''}`} onClick={submit} disabled={loading}>
              {loading ? '' : 'Sign In'}
            </button>
          </div>

          <div className="auth-footer">
            New to FindIt? <Link to="/register">Create an account</Link>
          </div>
        </div>

        <div className="auth-features">
          <div className="auth-feature-item"><IconShield />Secure Access</div>
          <div className="auth-feature-item"><IconZap />Real-time Tracking</div>
          <div className="auth-feature-item"><IconArchive />Centralised Records</div>
        </div>

        {/* Demo hint */}
        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          Demo: <span style={{ color: 'var(--accent-gold)' }}>demo@findit.com</span> / <span style={{ color: 'var(--accent-gold)' }}>demo123</span>
          &nbsp;·&nbsp;
          <Link to="/admin/login" style={{ color: 'var(--text-muted)', textDecoration: 'underline' }}>Admin login →</Link>
        </div>
      </div>
    </div>
  )
}