import { useState, useMemo } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import ItemCard from '../components/ItemCard'
import SearchBar from '../components/SearchBar'
import { getAllItems } from '../assets/dummyData'
import '../styles/dashboard.css'

const IconArchive = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>)
const IconBox = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>)
const IconSearch = () => (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>)

const FILTERS = ['All', 'Lost', 'Found', 'Recovered']

export default function ItemRegistry() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const ALL_ITEMS = getAllItems()

  const filtered = useMemo(() => {
    return ALL_ITEMS.filter(item => {
      const matchesFilter =
        activeFilter === 'All' ||
        item.status === activeFilter.toLowerCase()

      const q = query.toLowerCase().trim()
      const matchesQuery = !q || (
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q)
      )

      return matchesFilter && matchesQuery
    })
  }, [query, activeFilter, ALL_ITEMS])

  const counts = {
    All:       ALL_ITEMS.length,
    Lost:      ALL_ITEMS.filter(i => i.status === 'lost').length,
    Found:     ALL_ITEMS.filter(i => i.status === 'found').length,
    Recovered: ALL_ITEMS.filter(i => i.status === 'recovered').length,
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div className="page-header-eyebrow">
          <IconArchive />
          Registry
        </div>
        <h1 className="page-title">Item Registry</h1>
        <p className="page-subtitle">Browse all reported lost, found, and recovered items on the platform.</p>
      </div>

      {/* Toolbar */}
      <div className="registry-toolbar">
        <div className="registry-search">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search by name, location, or description..."
          />
        </div>
        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
              <span style={{
                marginLeft: '0.3rem',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                fontWeight: 400,
              }}>
                ({counts[f]})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div style={{ marginBottom: '1.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        {filtered.length === 0
          ? 'No items match your search'
          : `${filtered.length} item${filtered.length !== 1 ? 's' : ''} found`}
        {query && (
          <span style={{ color: 'var(--accent-gold)', marginLeft: '0.35rem' }}>
            for "{query}"
          </span>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="items-grid">
          {filtered.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <IconBox />
          </div>
          <p className="empty-state-title">No items found</p>
          <p className="empty-state-desc">
            {query
              ? `No results for "${query}". Try a different search term.`
              : `No ${activeFilter.toLowerCase()} items have been reported yet.`}
          </p>
        </div>
      )}
    </DashboardLayout>
  )
}