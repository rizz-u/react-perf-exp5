import React, { useState, useEffect, useRef } from 'react'

// Fake dataset simulating an API
const FAKE_DATA = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  title: [
    'React Performance Guide', 'JavaScript Optimization', 'CSS Grid Tutorial',
    'Node.js Best Practices', 'TypeScript Handbook', 'Web Vitals Explained',
    'Vite vs Webpack', 'Next.js Deep Dive', 'Redux vs Zustand', 'Testing with Vitest',
  ][i % 10] + ` (${i + 1})`,
  category: ['Tutorial', 'Guide', 'Reference', 'Deep Dive'][i % 4],
}))

function fakeSearch(query) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(
        query
          ? FAKE_DATA.filter(d => d.title.toLowerCase().includes(query.toLowerCase()))
          : FAKE_DATA.slice(0, 10)
      )
    }, 100) // simulate network
  })
}

export default function SearchDemo() {
  const [query, setQuery]       = useState('')
  const [results, setResults]   = useState(FAKE_DATA.slice(0, 10))
  const [loading, setLoading]   = useState(false)
  const [apiCalls, setApiCalls] = useState(0)
  const [keystrokes, setKeystrokes] = useState(0)
  const [mode, setMode]         = useState('debounced') // 'debounced' | 'immediate'

  const callCountRef = useRef(0)

  // ── Debounced search ──────────────────────────────────────────────────────
  useEffect(() => {
    if (mode !== 'debounced') return
    setKeystrokes(k => k + (query ? 1 : 0))

    const timer = setTimeout(async () => {
      setLoading(true)
      callCountRef.current += 1
      setApiCalls(callCountRef.current)
      const data = await fakeSearch(query)
      setResults(data)
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, mode])

  // ── Immediate search (no debounce) ────────────────────────────────────────
  useEffect(() => {
    if (mode !== 'immediate') return
    setKeystrokes(k => k + (query ? 1 : 0))

    ;(async () => {
      setLoading(true)
      callCountRef.current += 1
      setApiCalls(callCountRef.current)
      const data = await fakeSearch(query)
      setResults(data)
      setLoading(false)
    })()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, mode])

  function switchMode(m) {
    callCountRef.current = 0
    setApiCalls(0)
    setKeystrokes(0)
    setQuery('')
    setMode(m)
  }

  const ratio = keystrokes > 0 ? ((apiCalls / keystrokes) * 100).toFixed(0) : '–'

  return (
    <div className="page">
      <h1>🔍 Debounced Search</h1>
      <p>Compare API call frequency with and without debouncing.</p>

      <div className="card">
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
          <button
            className={mode === 'debounced' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => switchMode('debounced')}
          >
            ⚡ With Debounce (500 ms)
          </button>
          <button
            className={mode === 'immediate' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => switchMode('immediate')}
          >
            🔥 Without Debounce
          </button>
        </div>

        <input
          type="search"
          placeholder="Type to search articles…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <div className="grid-2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Live Stats</h2>
          <div className="metric-row">
            <span className="metric-label">Keystrokes typed</span>
            <span className="metric-value">{keystrokes}</span>
          </div>
          <div className="metric-row">
            <span className="metric-label">API calls made</span>
            <span className={`metric-value ${mode === 'immediate' ? 'metric-bad' : 'metric-good'}`}>
              {apiCalls}
            </span>
          </div>
          <div className="metric-row">
            <span className="metric-label">Call / keystroke ratio</span>
            <span className="metric-value">{ratio}%</span>
          </div>
          <div className="metric-row">
            <span className="metric-label">Results found</span>
            <span className="metric-value">{results.length}</span>
          </div>
        </div>

        <div className="card" style={{ background: '#1a1a2e', color: '#ccc' }}>
          <h2 style={{ color: '#e94560', marginTop: 0 }}>Code</h2>
          <div className="code-block">{`useEffect(() => {
  const timer = setTimeout(() => {
    fetchResults(query)
  }, 500) // wait 500 ms

  return () => clearTimeout(timer)
}, [query])`}
          </div>
          <p style={{ fontSize: '0.82rem', marginTop: '0.75rem' }}>
            Debounce reduces calls by <span className="highlight">~96%</span> for typical typing speeds.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>
          Results {loading && <span className="badge">Loading…</span>}
        </h2>
        {results.map(r => (
          <div key={r.id} className="metric-row">
            <span className="metric-label">{r.title}</span>
            <span className="tag">{r.category}</span>
          </div>
        ))}
        {results.length === 0 && !loading && <p>No results found.</p>}
      </div>
    </div>
  )
}
