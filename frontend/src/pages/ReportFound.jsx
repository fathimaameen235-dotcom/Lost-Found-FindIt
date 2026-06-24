import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import { createReport } from '../assets/store'
import '../styles/dashboard.css'

const IconTag       = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>)
const IconFileText  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>)
const IconMapPin    = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>)
const IconCalendar  = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>)
const IconPhone     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.41 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>)
const IconSend      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>)
const IconX         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>)
const IconCheck     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>)
const IconInfo      = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>)
const IconCheckCircle = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>)

const INITIAL = { name: '', description: '', location: '', date: '', contact: '' }

export default function ReportFound() {
  const [form,    setForm]    = useState(INITIAL)
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const update = (field, val) => { setForm(f => ({ ...f, [field]: val })); if (errors[field]) setErrors(e => ({ ...e, [field]: '' })) }

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name        = 'Item name is required'
    if (!form.description.trim()) e.description = 'Description is required'
    if (!form.location.trim())    e.location    = 'Location is required'
    if (!form.date)               e.date        = 'Date is required'
    if (!form.contact.trim())     e.contact     = 'Contact is required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    setTimeout(() => {
      createReport({ type: 'found', ...form })
      setLoading(false)
      setSuccess(true)
      setForm(INITIAL)
      setTimeout(() => setSuccess(false), 4000)
    }, 800)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <DashboardLayout>
      <div className="page-header">
        <div className="page-header-eyebrow"><IconCheckCircle />New Report</div>
        <h1 className="page-title">Report a Found Item</h1>
        <p className="page-subtitle">Help reunite someone with their belongings by logging what you found.</p>
      </div>

      {success && (
        <div className="alert alert-success" style={{ marginBottom: '1.5rem' }}>
          <IconCheck />Found item report submitted. The owner may be notified soon.
        </div>
      )}

      <div className="report-layout">
        <div className="report-form-card">
          <div className="report-form-card-header found">
            <div className="report-form-card-title">Found Item Details</div>
            <div className="report-form-card-desc">Describe what you found so the owner can identify it.</div>
          </div>
          <div className="report-form-body">
            <div className="form-group">
              <label className="form-label">Item Name <span>*</span></label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconTag /></span>
                <input className={`form-input ${errors.name ? 'error' : ''}`} placeholder="e.g. iPhone 14 Pro" value={form.name} onChange={e => update('name', e.target.value)} />
              </div>
              {errors.name && <span className="form-error-msg"><IconX />{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Description <span>*</span></label>
              <div className="form-input-wrap" style={{ position: 'relative' }}>
                <span className="form-input-icon" style={{ top: '0.75rem', alignItems: 'flex-start', position: 'absolute' }}><IconFileText /></span>
                <textarea className={`form-textarea ${errors.description ? 'error' : ''}`} placeholder="Describe the item — appearance, condition, brand, color..." value={form.description} onChange={e => update('description', e.target.value)} rows={4} />
              </div>
              {errors.description && <span className="form-error-msg"><IconX />{errors.description}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Location Found <span>*</span></label>
                <div className="form-input-wrap">
                  <span className="form-input-icon"><IconMapPin /></span>
                  <input className={`form-input ${errors.location ? 'error' : ''}`} placeholder="e.g. City Bus Stop, MG Road" value={form.location} onChange={e => update('location', e.target.value)} />
                </div>
                {errors.location && <span className="form-error-msg"><IconX />{errors.location}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Date Found <span>*</span></label>
                <div className="form-input-wrap">
                  <span className="form-input-icon"><IconCalendar /></span>
                  <input type="date" className={`form-input ${errors.date ? 'error' : ''}`} max={today} value={form.date} onChange={e => update('date', e.target.value)} style={{ colorScheme: 'dark' }} />
                </div>
                {errors.date && <span className="form-error-msg"><IconX />{errors.date}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Contact Number <span>*</span></label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconPhone /></span>
                <input className={`form-input ${errors.contact ? 'error' : ''}`} placeholder="e.g. +91 87654 32109" value={form.contact} onChange={e => update('contact', e.target.value)} />
              </div>
              {errors.contact && <span className="form-error-msg"><IconX />{errors.contact}</span>}
            </div>

            <div className="form-footer">
              <button className="btn btn-ghost" onClick={() => { setForm(INITIAL); setErrors({}) }}>Clear Form</button>
              <button className={`btn btn-primary ${loading ? 'loading' : ''}`} onClick={handleSubmit} disabled={loading}>
                <IconSend />{loading ? '' : 'Submit Report'}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="info-card">
            <div className="info-card-title"><IconInfo />What Happens Next?</div>
            <ul className="info-card-list">
              <li>Your report is immediately visible in the Item Registry to all registered users.</li>
              <li>If a matching lost item report exists, you will be notified automatically.</li>
              <li>Keep the item safe until the owner can be verified and contacted.</li>
            </ul>
          </div>
          <div className="info-card" style={{ borderColor: 'rgba(34,197,94,0.2)', background: 'rgba(34,197,94,0.04)' }}>
            <div className="info-card-title"><IconCheckCircle /><span style={{ color: '#4ADE80' }}>Found Item</span></div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Thank you for your honesty. Reporting found items helps reunite people with their belongings.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}