import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import { createReport } from '../assets/store'
import '../styles/dashboard.css'

const IconTag          = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>)
const IconFileText     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>)
const IconMapPin       = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>)
const IconCalendar     = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>)
const IconPhone        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.41 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>)
const IconSend         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>)
const IconX            = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>)
const IconCheck        = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>)
const IconInfo         = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>)
const IconAlertTriangle = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m10.29 3.86-8.17 14.17A1 1 0 0 0 3 19.5h18a1 1 0 0 0 .88-1.47L13.71 3.86a1 1 0 0 0-1.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>)

const INITIAL = { name: '', description: '', location: '', date: '', contact: '' }

export default function ReportLost() {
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
      createReport({ type: 'lost', ...form })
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
        <div className="page-header-eyebrow"><IconAlertTriangle />New Report</div>
        <h1 className="page-title">Report a Lost Item</h1>
        <p className="page-subtitle">Fill in the details below and our team will help locate your item.</p>
      </div>

      {success && (
        <div className="alert alert-success" style={{ marginBottom: '1.5rem' }}>
          <IconCheck />Report submitted successfully. You will be contacted if your item is found.
        </div>
      )}

      <div className="report-layout">
        <div className="report-form-card">
          <div className="report-form-card-header lost">
            <div className="report-form-card-title">Item Details</div>
            <div className="report-form-card-desc">Provide as much detail as possible to help with identification.</div>
          </div>
          <div className="report-form-body">
            <div className="form-group">
              <label className="form-label">Item Name <span>*</span></label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><IconTag /></span>
                <input className={`form-input ${errors.name ? 'error' : ''}`} placeholder="e.g. Black Leather Wallet" value={form.name} onChange={e => update('name', e.target.value)} />
              </div>
              {errors.name && <span className="form-error-msg"><IconX />{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Description <span>*</span></label>
              <div className="form-input-wrap" style={{ position: 'relative' }}>
                <span className="form-input-icon" style={{ top: '0.75rem', alignItems: 'flex-start', position: 'absolute' }}><IconFileText /></span>
                <textarea className={`form-textarea ${errors.description ? 'error' : ''}`} placeholder="Describe the item in detail — color, brand, distinguishing marks..." value={form.description} onChange={e => update('description', e.target.value)} rows={4} />
              </div>
              {errors.description && <span className="form-error-msg"><IconX />{errors.description}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Last Seen Location <span>*</span></label>
                <div className="form-input-wrap">
                  <span className="form-input-icon"><IconMapPin /></span>
                  <input className={`form-input ${errors.location ? 'error' : ''}`} placeholder="e.g. Central Park, Gate 3" value={form.location} onChange={e => update('location', e.target.value)} />
                </div>
                {errors.location && <span className="form-error-msg"><IconX />{errors.location}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Date Lost <span>*</span></label>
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
                <input className={`form-input ${errors.contact ? 'error' : ''}`} placeholder="e.g. +91 98765 43210" value={form.contact} onChange={e => update('contact', e.target.value)} />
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
            <div className="info-card-title"><IconInfo />Reporting Tips</div>
            <ul className="info-card-list">
              <li>Be as specific as possible about the item's appearance and any unique identifiers.</li>
              <li>Mention the exact location where it was last seen or when you noticed it missing.</li>
              <li>Provide a reliable contact number — this is how we will reach you.</li>
              <li>Check the Item Registry first — someone may have already reported it found.</li>
            </ul>
          </div>
          <div className="info-card" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.04)' }}>
            <div className="info-card-title"><IconAlertTriangle /><span style={{ color: '#FCA5A5' }}>Lost Item</span></div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Submitting this form creates an active lost item report visible to all registered users on the platform.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}