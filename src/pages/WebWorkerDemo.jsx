import React, { useState } from 'react'

// We inline the worker as a Blob URL so no separate file is needed in Vite
function createWorkerURL() {
  const code = `
    self.onmessage = function(e) {
      const { n } = e.data;
      // Compute sum of primes up to n (deliberately slow O(n√n))
      let count = 0;
      for (let i = 2; i <= n; i++) {
        let isPrime = true;
        for (let j = 2; j * j <= i; j++) {
          if (i % j === 0) { isPrime = false; break; }
        }
        if (isPrime) count++;
      }
      self.postMessage({ count, n });
    };
  `
  return URL.createObjectURL(new Blob([code], { type: 'application/javascript' }))
}

const WORKER_URL = createWorkerURL()

export default function WebWorkerDemo() {
  const [n, setN]             = useState(100_000)
  const [result, setResult]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [elapsed, setElapsed] = useState(null)
  const [mode, setMode]       = useState('worker') // 'worker' | 'main'
  const [frozen, setFrozen]   = useState(false)

  async function runOnMainThread() {
    setLoading(true)
    setFrozen(true)
    setResult(null)
    const t0 = performance.now()

    // Run synchronously – will block UI
    let count = 0
    for (let i = 2; i <= n; i++) {
      let isPrime = true
      for (let j = 2; j * j <= i; j++) {
        if (i % j === 0) { isPrime = false; break; }
      }
      if (isPrime) count++
    }

    const ms = (performance.now() - t0).toFixed(0)
    setElapsed(ms)
    setResult(count)
    setLoading(false)
    setFrozen(false)
  }

  function runOnWorker() {
    setLoading(true)
    setResult(null)
    const t0 = performance.now()

    const worker = new Worker(WORKER_URL)
    worker.postMessage({ n })
    worker.onmessage = (e) => {
      const ms = (performance.now() - t0).toFixed(0)
      setElapsed(ms)
      setResult(e.data.count)
      setLoading(false)
      worker.terminate()
    }
  }

  function run() {
    mode === 'worker' ? runOnWorker() : runOnMainThread()
  }

  return (
    <div className="page">
      <h1>⚙️ Web Worker – Heavy Computation</h1>
      <p>Count prime numbers up to N. On the main thread this freezes the UI; a Web Worker keeps it responsive.</p>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Configuration</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <label style={{ fontSize: '0.9rem' }}>
            Count primes up to:&nbsp;
            <select
              style={{ padding: '7px 12px', borderRadius: 6, border: '1.5px solid #ddd', fontSize: '0.9rem' }}
              value={n}
              onChange={e => setN(Number(e.target.value))}
            >
              <option value={50_000}>50,000</option>
              <option value={100_000}>100,000</option>
              <option value={200_000}>200,000</option>
              <option value={500_000}>500,000</option>
            </select>
          </label>

          <button
            className={mode === 'worker' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => setMode('worker')}
          >⚡ Web Worker</button>
          <button
            className={mode === 'main' ? 'btn-secondary' : 'btn-ghost'}
            onClick={() => setMode('main')}
          >🔴 Main Thread (blocks UI)</button>
        </div>

        <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={run} disabled={loading}>
          {loading ? 'Computing…' : 'Run Computation'}
        </button>

        {frozen && <p style={{ color: '#e74c3c', marginTop: '0.5rem', fontSize: '0.88rem' }}>⚠️ UI is frozen while computing on main thread…</p>}
      </div>

      {/* Spinning indicator – freezes when main thread is blocked */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          border: '4px solid #eee', borderTopColor: '#e94560',
          animation: 'spin 1s linear infinite',
        }} />
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>
          This spinner freezes when computation runs on the main thread,
          but stays smooth with a Web Worker.
        </p>
      </div>

      {result !== null && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Result</h2>
          <div className="metric-row">
            <span className="metric-label">Primes found up to {n.toLocaleString()}</span>
            <span className="metric-value highlight">{result.toLocaleString()}</span>
          </div>
          <div className="metric-row">
            <span className="metric-label">Time taken</span>
            <span className="metric-value">{elapsed} ms</span>
          </div>
          <div className="metric-row">
            <span className="metric-label">Ran on</span>
            <span className={`metric-value ${mode === 'worker' ? 'metric-good' : 'metric-bad'}`}>
              {mode === 'worker' ? '⚡ Web Worker (non-blocking)' : '🔴 Main Thread (blocking)'}
            </span>
          </div>
        </div>
      )}

      <div className="card" style={{ background: '#1a1a2e', color: '#ccc' }}>
        <h2 style={{ color: '#e94560', marginTop: 0 }}>Pattern</h2>
        <div className="code-block">{`// worker.js
self.onmessage = (e) => {
  const result = heavyComputation(e.data)
  self.postMessage(result)
}

// Component
useEffect(() => {
  const worker = new Worker('/worker.js')
  worker.postMessage(data)
  worker.onmessage = (e) => setResult(e.data)
  return () => worker.terminate()
}, [])`}
        </div>
      </div>
    </div>
  )
}
