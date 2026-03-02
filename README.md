# Experiment 5 – React Performance Optimization

**Full Stack-II (23CSH-382) · Chandigarh University**  
**Instructor:** Mr. Prince Pal Singh (E18505)

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```

A bundle visualizer report will be created at `dist/stats.html`.

---

## 🗂️ Project Structure

```
src/
├── App.jsx                  ← Lazy-loaded routes (code splitting)
├── main.jsx
├── index.css
└── pages/
    ├── Home.jsx             ← Landing page with Core Web Vitals info
    ├── MemoDemo.jsx         ← React.memo + useMemo + useCallback
    ├── VirtualList.jsx      ← react-window virtualization (10 000 items)
    ├── SearchDemo.jsx       ← Debounced search (500 ms)
    ├── ProfilerDemo.jsx     ← React Profiler API
    └── WebWorkerDemo.jsx    ← Web Worker vs main-thread computation
```

---

## ✅ Optimization Techniques Covered

| Technique | Page | Description |
|---|---|---|
| `React.memo` | Memo | Prevent child re-renders when props are unchanged |
| `useMemo` | Memo | Cache expensive filter/reduce computations |
| `useCallback` | Memo | Stable function references for memoised children |
| Code Splitting | App.jsx | `React.lazy` + `Suspense` for all routes |
| List Virtualization | Virtual List | `react-window` – renders only visible rows |
| Debouncing | Search | 500 ms `setTimeout` cleanup pattern |
| React Profiler API | Profiler | `<Profiler onRender>` render timing |
| Web Workers | Web Worker | Off-main-thread heavy computation |
| Bundle Analysis | Build | `rollup-plugin-visualizer` |
| Tree Shaking | All | Named imports over default lodash-style imports |

---

## 🎯 Experiment Deliverables (from slide 28)

- [x] Product list with 1000+ items using virtualization
- [x] Lazy loaded routes with Suspense
- [x] Search with debouncing
- [x] Memoized expensive components
- [x] Bundle analysis report (generated on `npm run build`)
- [ ] Lighthouse audit (run manually in Chrome DevTools → Lighthouse tab)

---

## 🛠️ Tools

- **React 18** + **Vite 5**
- **react-window** – list virtualization
- **react-router-dom v6** – routing
- **rollup-plugin-visualizer** – bundle size analysis
- Chrome DevTools → Profiler / Lighthouse for auditing
