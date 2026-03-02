import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

// ── Lazy-loaded pages (code splitting) ──────────────────────────────────────
const Home         = lazy(() => import('./pages/Home.jsx'))
const MemoDemo     = lazy(() => import('./pages/MemoDemo.jsx'))
const VirtualList  = lazy(() => import('./pages/VirtualList.jsx'))
const SearchDemo   = lazy(() => import('./pages/SearchDemo.jsx'))
const ProfilerDemo = lazy(() => import('./pages/ProfilerDemo.jsx'))
const WebWorkerDemo = lazy(() => import('./pages/WebWorkerDemo.jsx'))

function LoadingSpinner() {
  return <div className="spinner" />
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <span>⚡ Exp-5: React Performance</span>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/memo">Memo</NavLink>
        <NavLink to="/virtual">Virtual List</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/profiler">Profiler</NavLink>
        <NavLink to="/worker">Web Worker</NavLink>
      </nav>

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/memo"     element={<MemoDemo />} />
          <Route path="/virtual"  element={<VirtualList />} />
          <Route path="/search"   element={<SearchDemo />} />
          <Route path="/profiler" element={<ProfilerDemo />} />
          <Route path="/worker"   element={<WebWorkerDemo />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
