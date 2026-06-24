/* ============================================================
   store.js — Central localStorage Store (FindIt App)
   ============================================================ */

const KEYS = {
  USERS: 'findit_users',
  ADMINS: 'findit_admins',
  USER_SESSION: 'findit_user_session',
  ADMIN_SESSION: 'findit_admin_session',
  REPORTS: 'findit_reports',
  ACTIVITY: 'findit_activity',
}

/* ─────────────────────────────
   Helpers
───────────────────────────── */
const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

const readOne = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

const now = () => new Date().toISOString()

/* ═══════════════════════════════════════
   USER AUTH
═══════════════════════════════════════ */

export function registerUser({ fullName, email, password }) {
  const users = read(KEYS.USERS)

  if (users.find(u => u.email === email)) {
    return { error: 'Email already registered' }
  }

  const user = {
    id: uid(),
    fullName,
    email,
    password,
    role: 'user',
    createdAt: now(),
  }

  write(KEYS.USERS, [...users, user])

  logActivity({
    type: 'register',
    userId: user.id,
    userName: fullName,
    detail: `New user registered: ${email}`,
  })

  return { user }
}

export function loginUser({ email, password }) {
  const users = read(KEYS.USERS)

  const user = users.find(
    u => u.email === email && u.password === password
  )

  if (!user) return { error: 'Invalid email or password' }

  const { password: _, ...safeUser } = user

  write(KEYS.USER_SESSION, safeUser)

  logActivity({
    type: 'login',
    userId: user.id,
    userName: user.fullName,
    detail: 'User logged in',
  })

  return { user: safeUser }
}

export function getUserSession() {
  return readOne(KEYS.USER_SESSION)
}

export function clearUserSession() {
  localStorage.removeItem(KEYS.USER_SESSION)
}

/* ═══════════════════════════════════════
   ADMIN AUTH
═══════════════════════════════════════ */

export function registerAdmin({ fullName, email, password }) {
  const admins = read(KEYS.ADMINS)

  if (admins.find(a => a.email === email)) {
    return { error: 'Admin email already registered' }
  }

  const admin = {
    id: uid(),
    fullName,
    email,
    password,
    role: 'admin',
    createdAt: now(),
  }

  write(KEYS.ADMINS, [...admins, admin])

  logActivity({
    type: 'register',
    userId: admin.id,
    userName: fullName,
    detail: `New admin registered: ${email}`,
  })

  return { admin }
}

export function loginAdmin({ email, password }) {
  const admins = read(KEYS.ADMINS)

  const admin = admins.find(
    a => a.email === email && a.password === password
  )

  if (!admin) return { error: 'Invalid admin credentials' }

  const { password: _, ...safeAdmin } = admin

  write(KEYS.ADMIN_SESSION, safeAdmin)

  return { user: safeAdmin }
}

export function getAdminSession() {
  return readOne(KEYS.ADMIN_SESSION)
}

export function clearAdminSession() {
  localStorage.removeItem(KEYS.ADMIN_SESSION)
}

/* ─────────────────────────────
   SESSION HELPERS
───────────────────────────── */

export function getSession() {
  return readOne(KEYS.ADMIN_SESSION) || readOne(KEYS.USER_SESSION)
}

export function clearSession() {
  localStorage.removeItem(KEYS.USER_SESSION)
  localStorage.removeItem(KEYS.ADMIN_SESSION)
}

export function isAdmin() {
  return !!readOne(KEYS.ADMIN_SESSION)
}

/* ═══════════════════════════════════════
   USERS (ADMIN PANEL)
═══════════════════════════════════════ */

// store.js la இந்த function மட்டும் replace pannunga

export function getAllUsers() {
  const users   = read(KEYS.USERS).map(({ password, ...user }) => user)
  const reports = read(KEYS.REPORTS)

  return users.map(user => {
    const userReports = reports.filter(r => r.userId === user.id)

    const lostCount      = userReports.filter(r => r.status === 'lost').length
    const foundCount     = userReports.filter(r => r.status === 'found').length
    const recoveredCount = userReports.filter(r => r.status === 'recovered').length
    const totalReports   = userReports.length

    // lastActive — most recent report createdAt or login activity
    const lastReport = userReports
      .map(r => r.createdAt)
      .sort((a, b) => b.localeCompare(a))[0]

    return {
      ...user,
      lostCount,
      foundCount,
      recoveredCount,
      totalReports,
      lastActive: lastReport || user.createdAt || null,
    }
  })
}
/* ═══════════════════════════════════════
   REPORTS
═══════════════════════════════════════ */

export function createReport({
  type,
  name,
  description,
  location,
  date,
  contact,
}) {
  const user = getUserSession()
  if (!user) return { error: 'Not logged in' }

  const reports = read(KEYS.REPORTS)

  const report = {
    id: uid(),
    type,
    name,
    description,
    location,
    date,
    contact,
    status: type === 'lost' ? 'lost' : 'found',
    userId: user.id,
    userName: user.fullName,
    userEmail: user.email,
    createdAt: now(),
  }

  write(KEYS.REPORTS, [...reports, report])

  logActivity({
    type: `report_${type}`,
    userId: user.id,
    userName: user.fullName,
    detail: `Reported ${type} item: ${name}`,
    reportId: report.id,
  })

  return { report }
}

export function getAllReports() {
  return read(KEYS.REPORTS).sort(
    (a, b) => b.createdAt.localeCompare(a.createdAt)
  )
}

export function getUserReports() {
  const user = getUserSession()
  if (!user) return []
  return getAllReports().filter(r => r.userId === user.id)
}

export function updateReportStatus(reportId, status) {
  const reports = read(KEYS.REPORTS)

  const updated = reports.map(r =>
    r.id === reportId
      ? { ...r, status, updatedAt: now() }
      : r
  )

  write(KEYS.REPORTS, updated)

  const report = updated.find(r => r.id === reportId)
  const admin = getAdminSession()

  logActivity({
    type: 'status_change',
    userId: admin?.id || 'admin',
    userName: admin?.fullName || 'Admin',
    detail: `Marked "${report?.name}" as ${status}`,
    reportId,
  })
}

export function deleteReport(reportId) {
  const reports = read(KEYS.REPORTS)
  const report = reports.find(r => r.id === reportId)

  write(
    KEYS.REPORTS,
    reports.filter(r => r.id !== reportId)
  )

  const admin = getAdminSession()

  logActivity({
    type: 'delete',
    userId: admin?.id || 'admin',
    userName: admin?.fullName || 'Admin',
    detail: `Deleted report: "${report?.name}"`,
    reportId,
  })
}

/* ═══════════════════════════════════════
   ACTIVITY LOG
═══════════════════════════════════════ */

function logActivity({ type, userId, userName, detail, reportId }) {
  const logs = read(KEYS.ACTIVITY)

  const log = {
    id: uid(),
    type,
    userId,
    userName,
    detail,
    reportId: reportId || null,
    at: now(),
  }

  write(KEYS.ACTIVITY, [log, ...logs].slice(0, 200))
}

export function getActivityLog() {
  return read(KEYS.ACTIVITY)
}

/* ═══════════════════════════════════════
   ADMIN STATS
═══════════════════════════════════════ */

export function getAdminStats() {
  const reports = getAllReports()
  const users = read(KEYS.USERS)

  return {
    totalReports: reports.length,
    lostCount: reports.filter(r => r.status === 'lost').length,
    foundCount: reports.filter(r => r.status === 'found').length,
    recoveredCount: reports.filter(r => r.status === 'recovered').length,
    totalUsers: users.length,
    activeReports: reports.filter(r => r.status !== 'recovered').length,
  }
}

export function seedIfEmpty() {
  // optional future seeding
}