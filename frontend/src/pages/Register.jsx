import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser, loginUser } from '../assets/store'
import '../styles/auth.css'

const IconSearch      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>)
const IconUser        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>)
const IconMail        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>)
const IconLock        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>)
const IconEye         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>)
const IconEyeOff      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>)
const IconAlertCircle = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>)
const IconX           = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>)

function getStrength(pw) {
  if (!pw) return 0
  let s = 0
  if (pw.length >= 8) s++
  if (/[A-Z]/.test(pw)) s++
  if (/[0-9]/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return s
}
const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong']
const STRENGTH_CLASS  = ['', 'active-weak', 'active-fair', 'active-good', 'active-strong']

export default function Register() {
  const [form,    setForm]    = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [showPw,  setShowPw]  = useState(false)
  const [errors,  setErrors]  = useState({})
  const [apiErr,  setApiErr]  = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const strength = getStrength(form.password)

  const handle = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); setApiErr('') }

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required'
    if (!form.email.trim())    e.email    = 'Email is required'
    if (form.password.length < 6) e.password = 'Minimum 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const submit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    setTimeout(() => {
      const res = registerUser({ fullName: form.fullName, email: form.email, password: form.password })
      if (res.error) { setApiErr(res.error); setLoading(false); return }
      loginUser({ email: form.email, password: form.password })
      navigate('/dashboard')
    }, 800)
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
            <h1 className="auth-card-title">Create account</h1>
            <p className="auth-card-subtitle">Join FindIt to report lost and found items</p>
          </div>

          {apiErr && (
            <div className="auth-alert error" style={{ marginBottom: '1rem' }}>
              <IconAlertCircle />{apiErr}
            </div>
          )}

          <div className="auth-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconUser /></span>
                <input className={`form-input ${errors.fullName ? 'error' : ''}`} placeholder="Your full name" value={form.fullName} onChange={e => handle('fullName', e.target.value)} />
              </div>
              {errors.fullName && <span className="form-error"><IconX />{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconMail /></span>
                <input className={`form-input ${errors.email ? 'error' : ''}`} type="email" placeholder="you@example.com" value={form.email} onChange={e => handle('email', e.target.value)} />
              </div>
              {errors.email && <span className="form-error"><IconX />{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconLock /></span>
                <input className={`form-input ${errors.password ? 'error' : ''}`} type={showPw ? 'text' : 'password'} placeholder="Create a password" value={form.password} onChange={e => handle('password', e.target.value)} />
                <button className="input-toggle" onClick={() => setShowPw(p => !p)}>{showPw ? <IconEyeOff /> : <IconEye />}</button>
              </div>
              {form.password && (
                <>
                  <div className="password-strength">
                    {[1,2,3,4].map(i => (
                      <div key={i} className={`strength-bar ${i <= strength ? STRENGTH_CLASS[strength] : ''}`} />
                    ))}
                  </div>
                  <div className="strength-label">{STRENGTH_LABELS[strength]}</div>
                </>
              )}
              {errors.password && <span className="form-error"><IconX />{errors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconLock /></span>
                <input className={`form-input ${errors.confirm ? 'error' : ''}`} type={showPw ? 'text' : 'password'} placeholder="Repeat your password" value={form.confirm} onChange={e => handle('confirm', e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
              </div>
              {errors.confirm && <span className="form-error"><IconX />{errors.confirm}</span>}
            </div>

            <button className={`auth-btn ${loading ? 'loading' : ''}`} onClick={submit} disabled={loading}>
              {loading ? '' : 'Create Account'}
            </button>
          </div>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}