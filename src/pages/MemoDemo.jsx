import React, { useState, useMemo, useCallback, useRef } from 'react'

// ── Helpers ──────────────────────────────────────────────────────────────────
function slowFilter(items, query) {
  // Simulate expensive calculation
  const start = performance.now()
  while (performance.now() - start < 5) {} // artificial 5 ms delay
  return items.filter(i =>
    i.name.toLowerCase().includes(query.toLowerCase())
  )
}

// ── Child: WITHOUT memo ───────────────────────────────────────────────────────
function ChildNoMemo({ label, onClick }) {
  const renders = useRef(0)
  renders.current++
  return (
    <div className="card" style={{ background: '#fff3f3', marginBottom: '0.5rem' }}>
      <strong>{label}</strong>
      <div className="render-count">🔴 Renders: {renders.current}</div>
      <button className="btn-ghost" style={{ marginTop: '0.5rem' }} onClick={onClick}>
        Click me
      </button>
    </div>
  )
}

// ── Child: WITH React.memo ────────────────────────────────────────────────────
const ChildWithMemo = React.memo(function ChildWithMemo({ label, onClick }) {
  const renders = useRef(0)
  renders.current++
  return (
    <div className="card" style={{ background: '#f3fff3', marginBottom: '0.5rem' }}>
      <strong>{label}</strong>
      <div className="render-count">🟢 Renders: {renders.current}</div>
      <button className="btn-ghost" style={{ marginTop: '0.5rem' }} onClick={onClick}>
        Click me
      </button>
    </div>
  )
})

// ── Generate sample data ──────────────────────────────────────────────────────
const PRODUCTS = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `Product ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
  price: Math.round(Math.random() * 1000 + 50),
  category: ['Electronics', 'Clothing', 'Books', 'Food'][i % 4],
}))

export default function MemoDemo() {
  const [counter, setCounter]   = useState(0)
  const [query, setQuery]       = useState('')
  const [childClicks, setChildClicks] = useState(0)

  // ── useMemo: only recomputes when query changes ───────────────────────────
  const filtered = useMemo(() => {
    console.log('[useMemo] filtering…')
    return slowFilter(PRODUCTS, query)
  }, [query])

  const total = useMemo(
    () => filtered.reduce((s, p) => s + p.price, 0),
    [filtered]
  )

  // ── useCallback: stable reference for memoised child ─────────────────────
  const handleChildClick = useCallback(() => {
    setChildClicks(c => c + 1)
  }, [])

  // Bad version – recreated every render
  const handleChildClickBad = () => setChildClicks(c => c + 1)

  return (
    <div className="page">
      <h1>🧠 Memoization Demo</h1>
      <p>Click the counter to force the parent to re-render and observe which children follow.</p>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Parent Re-render Trigger</h2>
        <button className="btn-primary" onClick={() => setCounter(c => c + 1)}>
          Parent counter: {counter}  (click to re-render parent)
        </button>
      </div>

      <div className="grid-2">
        <div>
          <h2>Without <code>React.memo</code></h2>
          <ChildNoMemo label="No Memo Child A" onClick={handleChildClickBad} />
          <ChildNoMemo label="No Memo Child B" onClick={handleChildClickBad} />
        </div>
        <div>
          <h2>With <code>React.memo</code> + <code>useCallback</code></h2>
          <ChildWithMemo label="Memo Child A" onClick={handleChildClick} />
          <ChildWithMemo label="Memo Child B" onClick={handleChildClick} />
          <p className="render-count">Child clicks: {childClicks}</p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>
          <code>useMemo</code> – Expensive Filter
        </h2>
        <p>Filtering 500 products with a simulated 5 ms delay per run.</p>
        <input
          type="text"
          placeholder="Filter by name…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ marginTop: '0.75rem', marginBottom: '1rem' }}
        />
        <div className="metric-row">
          <span className="metric-label">Matching products</span>
          <span className="metric-value">{filtered.length}</span>
        </div>
        <div className="metric-row">
          <span className="metric-label">Total value</span>
          <span className="metric-value">₹{total.toLocaleString()}</span>
        </div>
        <div style={{ maxHeight: 200, overflowY: 'auto', marginTop: '0.5rem' }}>
          {filtered.slice(0, 20).map(p => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #f0f0f0', fontSize: '0.88rem' }}>
              <span>{p.name} <span className="tag">{p.category}</span></span>
              <span>₹{p.price}</span>
            </div>
          ))}
          {filtered.length > 20 && <p style={{ fontSize: '0.8rem', color: '#999', marginTop: 4 }}>…and {filtered.length - 20} more</p>}
        </div>
      </div>

      <div className="card" style={{ background: '#1a1a2e', color: '#ccc' }}>
        <h2 style={{ color: '#e94560', marginTop: 0 }}>When to use each hook</h2>
        <div className="code-block">{`// React.memo  → wrap expensive components
const Comp = React.memo(({ data }) => <div>{data}</div>)

// useMemo     → cache expensive values
const result = useMemo(() => heavyCalc(input), [input])

// useCallback → stable fn refs for memoised children
const fn = useCallback(() => doSomething(), [])`}
        </div>
      </div>
    </div>
  )
}
