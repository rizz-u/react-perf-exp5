import React, { useState, useMemo } from 'react'
import { FixedSizeList } from 'react-window'

const TOTAL = 10_000

const ALL_ITEMS = Array.from({ length: TOTAL }, (_, i) => ({
  id: i + 1,
  name: `Product #${i + 1}`,
  price: Math.round(Math.random() * 999 + 1),
  category: ['Electronics', 'Clothing', 'Books', 'Food', 'Sports'][i % 5],
  rating: (Math.random() * 2 + 3).toFixed(1),
}))

// Row renderer – receives style from react-window (MUST be applied)
const Row = React.memo(({ index, style, data }) => {
  const item = data[index]
  return (
    <div style={{
      ...style,
      display: 'flex',
      alignItems: 'center',
      padding: '0 1rem',
      borderBottom: '1px solid #f0f0f0',
      background: index % 2 === 0 ? '#fff' : '#fafafa',
      fontSize: '0.88rem',
    }}>
      <span style={{ width: 60, color: '#999' }}>#{item.id}</span>
      <span style={{ flex: 1 }}>{item.name}</span>
      <span className="tag">{item.category}</span>
      <span style={{ width: 60, textAlign: 'right', color: '#e94560', fontWeight: 700 }}>₹{item.price}</span>
      <span style={{ width: 50, textAlign: 'right', color: '#f39c12' }}>⭐{item.rating}</span>
    </div>
  )
})

export default function VirtualList() {
  const [mode, setMode]   = useState('virtual') // 'virtual' | 'normal'
  const [filter, setFilter] = useState('')
  const [renderMs, setRenderMs] = useState(null)

  const filtered = useMemo(() =>
    filter ? ALL_ITEMS.filter(i => i.category === filter) : ALL_ITEMS
  , [filter])

  function handleModeChange(m) {
    const t0 = performance.now()
    setMode(m)
    requestAnimationFrame(() => {
      setRenderMs((performance.now() - t0).toFixed(1))
    })
  }

  return (
    <div className="page">
      <h1>📋 List Virtualization</h1>
      <p>Renders {TOTAL.toLocaleString()} items. Toggle between normal and virtualized to compare.</p>

      <div className="card">
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            className={mode === 'virtual' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => handleModeChange('virtual')}
          >
            ⚡ Virtualized (react-window)
          </button>
          <button
            className={mode === 'normal' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => handleModeChange('normal')}
          >
            🐢 Normal Render (first 500 only)
          </button>

          <select
            style={{ padding: '7px 12px', borderRadius: 6, border: '1.5px solid #ddd', fontSize: '0.9rem' }}
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {['Electronics', 'Clothing', 'Books', 'Food', 'Sports'].map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>

          {renderMs && (
            <span style={{ fontSize: '0.88rem', color: '#e94560' }}>
              Last switch: <strong>{renderMs} ms</strong>
            </span>
          )}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'flex', padding: '10px 1rem', background: '#1a1a2e', color: '#ccc', fontSize: '0.82rem', fontWeight: 600 }}>
          <span style={{ width: 60 }}>#</span>
          <span style={{ flex: 1 }}>Name</span>
          <span style={{ width: 90 }}>Category</span>
          <span style={{ width: 60, textAlign: 'right' }}>Price</span>
          <span style={{ width: 50, textAlign: 'right' }}>Rating</span>
        </div>

        {mode === 'virtual' ? (
          <FixedSizeList
            height={480}
            itemCount={filtered.length}
            itemSize={48}
            width="100%"
            itemData={filtered}
          >
            {Row}
          </FixedSizeList>
        ) : (
          <div style={{ height: 480, overflowY: 'auto' }}>
            {filtered.slice(0, 500).map((item, index) => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0 1rem',
                height: 48,
                borderBottom: '1px solid #f0f0f0',
                background: index % 2 === 0 ? '#fff' : '#fafafa',
                fontSize: '0.88rem',
              }}>
                <span style={{ width: 60, color: '#999' }}>#{item.id}</span>
                <span style={{ flex: 1 }}>{item.name}</span>
                <span className="tag">{item.category}</span>
                <span style={{ width: 60, textAlign: 'right', color: '#e94560', fontWeight: 700 }}>₹{item.price}</span>
                <span style={{ width: 50, textAlign: 'right', color: '#f39c12' }}>⭐{item.rating}</span>
              </div>
            ))}
            <div style={{ textAlign: 'center', padding: '0.5rem', fontSize: '0.8rem', color: '#999' }}>
              (Showing first 500 of {filtered.length.toLocaleString()} items to avoid freezing)
            </div>
          </div>
        )}
      </div>

      <div className="card" style={{ background: '#1a1a2e', color: '#ccc' }}>
        <h2 style={{ color: '#e94560', marginTop: 0 }}>Performance Impact</h2>
        <div className="metric-row" style={{ borderColor: '#333' }}>
          <span>Normal render – 10,000 items</span>
          <span className="metric-bad">~3000 ms</span>
        </div>
        <div className="metric-row" style={{ borderColor: '#333' }}>
          <span>Virtualized – only visible ~15 DOM nodes</span>
          <span className="metric-good">~50 ms</span>
        </div>
        <div className="metric-row" style={{ borderColor: '#333' }}>
          <span>Improvement</span>
          <span className="metric-good">60× faster</span>
        </div>
        <div className="code-block" style={{ marginTop: '0.75rem' }}>{`import { FixedSizeList } from 'react-window'

<FixedSizeList height={600} itemCount={items.length} itemSize={50} width="100%">
  {({ index, style }) => <div style={style}>{items[index].name}</div>}
</FixedSizeList>`}
        </div>
      </div>
    </div>
  )
}
