// ============================================================
//  FindIt — Local Storage Backend + Dummy Seed Data
// ============================================================

export const DUMMY_ITEMS = [
  {
    id: 'FI-0001',
    name: 'Black Leather Wallet',
    description: 'Slim black leather wallet with multiple card slots. Has initials "R.K" embossed on the back.',
    location: 'Central Park, Gate 3',
    date: '2024-12-10',
    contact: '+91 98765 43210',
    status: 'lost',
    reportedBy: 'Ravi Kumar',
  },
  {
    id: 'FI-0002',
    name: 'iPhone 14 Pro',
    description: 'Space Black iPhone 14 Pro with a cracked back glass. Has a blue MagSafe case on it.',
    location: 'City Bus Stop, MG Road',
    date: '2024-12-11',
    contact: '+91 87654 32109',
    status: 'found',
    reportedBy: 'Anitha S',
  },
  {
    id: 'FI-0003',
    name: 'Gold Chain Necklace',
    description: '22K gold chain, approx 18 inches. Family heirloom with a small pendant of Ganesh.',
    location: 'Phoenix Mall, Food Court',
    date: '2024-12-12',
    contact: '+91 76543 21098',
    status: 'recovered',
    reportedBy: 'Priya M',
  },
  {
    id: 'FI-0004',
    name: 'Brown Satchel Bag',
    description: 'Tan-brown leather satchel bag, A4 size. Contains notebooks and a charger.',
    location: 'Madurai Central Railway Station',
    date: '2024-12-09',
    contact: '+91 65432 10987',
    status: 'lost',
    reportedBy: 'Mohammed Farooq',
  },
  {
    id: 'FI-0005',
    name: 'Samsung Galaxy Watch 5',
    description: 'Black Samsung Galaxy Watch 5, 44mm. Has a sports band. Screen is intact.',
    location: 'Vaigai River Park',
    date: '2024-12-13',
    contact: '+91 54321 09876',
    status: 'found',
    reportedBy: 'Kavitha L',
  },
  {
    id: 'FI-0006',
    name: 'Blue Travel Backpack',
    description: 'Navy blue 40L travel backpack, Wildcraft brand. Has a red zipper pull.',
    location: 'Mattuthavani Bus Terminus',
    date: '2024-12-08',
    contact: '+91 43210 98765',
    status: 'lost',
    reportedBy: 'Santhosh P',
  },
  {
    id: 'FI-0007',
    name: 'Prescription Glasses',
    description: 'Black rectangle frame glasses, -2.5 power both eyes. In a red case.',
    location: 'Meenakshi Amman Temple',
    date: '2024-12-14',
    contact: '+91 32109 87654',
    status: 'found',
    reportedBy: 'Lakshmi V',
  },
  {
    id: 'FI-0008',
    name: 'Car Keys – Maruti Swift',
    description: 'Maruti Swift remote key fob with a small blue keychain. 2 keys attached.',
    location: 'Madurai Medical College Parking',
    date: '2024-12-07',
    contact: '+91 21098 76543',
    status: 'recovered',
    reportedBy: 'Arun S',
  },
  {
    id: 'FI-0009',
    name: 'Airpods Pro (2nd Gen)',
    description: 'White AirPods Pro in white MagSafe case. Case has a small sticker on it.',
    location: 'Samanar Hills, Keelakuilkudi',
    date: '2024-12-15',
    contact: '+91 10987 65432',
    status: 'lost',
    reportedBy: 'Deepa R',
  },
  {
    id: 'FI-0010',
    name: 'Purple Umbrella',
    description: 'Large purple automatic umbrella, Pigeon brand. Handle is wooden.',
    location: 'Madurai Collectorate',
    date: '2024-12-06',
    contact: '+91 98123 45678',
    status: 'found',
    reportedBy: 'Murugan K',
  },
  {
    id: 'FI-0011',
    name: 'HP Laptop Bag',
    description: '15.6" black HP laptop bag with a laptop inside (HP Pavilion). Has stickers.',
    location: 'Anna Nagar Main Road, ATM',
    date: '2024-12-05',
    contact: '+91 97234 56789',
    status: 'recovered',
    reportedBy: 'Selvi J',
  },
  {
    id: 'FI-0012',
    name: 'Baby Pink Scarf',
    description: 'Soft pastel pink silk scarf. Has "Forever 21" tag. Used as a dupatta.',
    location: 'Big Bazaar, Bypass Road',
    date: '2024-12-04',
    contact: '+91 96345 67890',
    status: 'lost',
    reportedBy: 'Nandhini T',
  },
]

export const STATS = {
  lost:      DUMMY_ITEMS.filter(i => i.status === 'lost').length,
  found:     DUMMY_ITEMS.filter(i => i.status === 'found').length,
  recovered: DUMMY_ITEMS.filter(i => i.status === 'recovered').length,
  total:     DUMMY_ITEMS.length,
}

// ============================================================
//  Local Storage "Backend" helpers
// ============================================================

const USERS_KEY   = 'findit_users'
const TOKEN_KEY   = 'findit_token'
const USER_KEY    = 'findit_user'
const REPORTS_KEY = 'findit_reports'

/** Read all registered users */
export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

/** Save a new user; returns { ok, error } */
export function registerUser({ fullName, email, phone, password }) {
  const users = getUsers()
  const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase())
  if (exists) return { ok: false, error: 'An account with this email already exists.' }

  const newUser = {
    id: `USR-${Date.now()}`,
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    password,
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  return { ok: true }
}

/** Authenticate; returns { ok, user, error } */
export function loginUser(email, password) {
  const users = getUsers()
  const match = users.find(
    u => u.email === email.trim().toLowerCase() && u.password === password
  )
  if (!match) return { ok: false, error: 'Invalid email or password.' }

  const session = { fullName: match.fullName, email: match.email, phone: match.phone }
  localStorage.setItem(TOKEN_KEY, `findit-${Date.now()}`)
  localStorage.setItem(USER_KEY,  JSON.stringify(session))
  return { ok: true, user: session }
}

/** Log out */
export function logoutUser() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

/** Check if logged in */
export function isLoggedIn() {
  return !!localStorage.getItem(TOKEN_KEY)
}

/** Get current session user */
export function getSessionUser() {
  return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
}

/** Save a new report (lost or found) */
export function saveReport({ type, name, description, location, date, contact }) {
  const reports = JSON.parse(localStorage.getItem(REPORTS_KEY) || '[]')
  const user    = getSessionUser()
  const report  = {
    id:          `FI-${String(reports.length + DUMMY_ITEMS.length + 1).padStart(4, '0')}`,
    name:        name.trim(),
    description: description.trim(),
    location:    location.trim(),
    date,
    contact:     contact.trim(),
    status:      type === 'lost' ? 'lost' : 'found',
    reportedBy:  user?.fullName || 'Anonymous',
    createdAt:   new Date().toISOString(),
  }
  reports.push(report)
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports))
  return report
}

/** Get all reports (dummy + user-submitted) */
export function getAllItems() {
  const userReports = JSON.parse(localStorage.getItem(REPORTS_KEY) || '[]')
  return [...DUMMY_ITEMS, ...userReports]
}