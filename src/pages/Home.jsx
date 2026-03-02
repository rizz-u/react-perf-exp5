import React from 'react'
import { Link } from 'react-router-dom'

const topics = [
  { path: '/memo',     icon: '🧠', title: 'React.memo + useMemo + useCallback',  desc: 'Prevent unnecessary re-renders using memoization techniques.' },
  { path: '/virtual',  icon: '📋', title: 'List Virtualization (react-window)',   desc: 'Render 10,000+ items without performance degradation.' },
  { path: '/search',   icon: '🔍', title: 'Debounced Search',                     desc: 'Throttle API calls with a 500 ms debounce on user input.' },
  { path: '/profiler', icon: '📊', title: 'React Profiler API',                   desc: 'Measure and visualise component render times in real time.' },
  { path: '/worker',   icon: '⚙️',  title: 'Web Worker – Heavy Computation',      desc: 'Offload CPU-intensive tasks off the main thread.' },
]

export default function Home() {
  return (
    <div className="page">
      <h1>Experiment 5 – Performance Optimization in React</h1>
      <p style={{ marginBottom: '1.5rem' }}>
        Full Stack-II (23CSH-382) · Chandigarh University · Mr. Prince Pal Singh
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))', gap: '1rem' }}>
        {topics.map(t => (
          <Link to={t.path} key={t.path} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ cursor: 'pointer', transition: 'transform 0.15s', height: '100%' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{t.icon}</div>
              <h2 style={{ margin: '0 0 0.4rem', fontSize: '1rem', color: '#1a1a2e' }}>{t.title}</h2>
              <p style={{ fontSize: '0.88rem', color: '#666', margin: 0 }}>{t.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: '1.5rem', background: '#1a1a2e', color: '#ccc' }}>
        <h2 style={{ color: '#e94560', marginTop: 0 }}>Core Web Vitals Targets</h2>
        <div className="metric-row">
          <span className="metric-label">LCP – Largest Contentful Paint</span>
          <span className="metric-value metric-good">≤ 2.5 s</span>
        </div>
        <div className="metric-row">
          <span className="metric-label">FID – First Input Delay</span>
          <span className="metric-value metric-good">≤ 100 ms</span>
        </div>
        <div className="metric-row">
          <span className="metric-label">CLS – Cumulative Layout Shift</span>
          <span className="metric-value metric-good">≤ 0.1</span>
        </div>
        <div className="metric-row">
          <span className="metric-label">Lighthouse Performance Score</span>
          <span className="metric-value metric-good">≥ 90</span>
        </div>
      </div>
    </div>
  )
}
