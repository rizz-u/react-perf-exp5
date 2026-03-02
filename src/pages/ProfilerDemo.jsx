import React, { Profiler, useState, useRef } from 'react'

// Simulate components of varying expense
function FastComponent({ value }) {
  return <div style={{ padding: '4px 0', fontSize: '0.88rem' }}>Fast item: {value}</div>
}

function SlowComponent({ value }) {
  // Simulate work
  const start = performance.now()
  while (performance.now() - start < 2) {}
  return <div style={{ padding: '4px 0', fontSize: '0.88rem', color: '#e94560' }}>Slow item: {value}</div>
}

export default function ProfilerDemo() {
  const [log, setLog]           = useState([])
  const [count, setCount]       = useState(0)
  const [showSlow, setShowSlow] = useState(false)

  const renderNum = useRef(0)

  function onRender(id, phase, actualDuration, baseDuration, startTime, commitTime) {
    renderNum.current += 1
    setLog(prev => [{
      n: renderNum.current,
      id,
      phase,
      actual: actualDuration.toFixed(2),
      base: baseDuration.toFixed(2),
    }, ...prev].slice(0, 12))
  }

  return (
    <div className="page">
      <h1>📊 React Profiler API</h1>
      <p>
        The <code>{'<Profiler>'}</code> component measures render performance programmatically.
        Toggle slow components and watch the timings.
      </p>

      <div className="card">
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => setCount(c => c + 1)}>
            Trigger Re-render #{count + 1}
          </button>
          <button
            className={showSlow ? 'btn-secondary' : 'btn-ghost'}
            onClick={() => setShowSlow(s => !s)}
          >
            {showSlow ? '🐢 Slow components ON' : '⚡ Slow components OFF'}
          </button>
        </div>
      </div>

      {/* Profiled section */}
      <Profiler id="DemoSection" onRender={onRender}>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Profiled Component Tree</h2>
          {Array.from({ length: 5 }, (_, i) => (
            showSlow
              ? <SlowComponent key={i} value={`${i + 1} (render #${count})`} />
              : <FastComponent key={i} value={`${i + 1} (render #${count})`} />
          ))}
        </div>
      </Profiler>

      {/* Log table */}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Render Log</h2>
        {log.length === 0
          ? <p>Click the button above to start profiling.</p>
          : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ background: '#1a1a2e', color: '#ccc' }}>
                  {['#', 'ID', 'Phase', 'Actual (ms)', 'Base (ms)'].map(h => (
                    <th key={h} style={{ padding: '6px 10px', textAlign: 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {log.map((r, i) => (
                  <tr key={r.n} style={{ background: i % 2 ? '#fafafa' : '#fff' }}>
                    <td style={{ padding: '5px 10px', color: '#999' }}>{r.n}</td>
                    <td style={{ padding: '5px 10px' }}>{r.id}</td>
                    <td style={{ padding: '5px 10px' }}>
                      <span className="tag">{r.phase}</span>
                    </td>
                    <td style={{ padding: '5px 10px', color: parseFloat(r.actual) > 5 ? '#e74c3c' : '#2ecc71', fontWeight: 700 }}>
                      {r.actual}
                    </td>
                    <td style={{ padding: '5px 10px' }}>{r.base}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      </div>

      <div className="card" style={{ background: '#1a1a2e', color: '#ccc' }}>
        <h2 style={{ color: '#e94560', marginTop: 0 }}>Usage</h2>
        <div className="code-block">{`import { Profiler } from 'react'

function onRender(id, phase, actualDuration) {
  console.log(\`\${id} took \${actualDuration.toFixed(2)} ms [\${phase}]\`)
}

<Profiler id="MyComponent" onRender={onRender}>
  <MyComponent />
</Profiler>`}
        </div>
      </div>
    </div>
  )
}
