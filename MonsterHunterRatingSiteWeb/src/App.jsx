import { Link, Route, Routes } from 'react-router'
import Home from './pages/Home.jsx'
import GameDetail from './pages/GameDetail.jsx'

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <header className="site-header">
        <nav className="container d-flex align-items-center py-3">
          <Link to="/" className="brand d-flex align-items-center gap-2 text-decoration-none">
            <img src="/favicon.svg" alt="" width="40" height="40" />
            <span>Hunter's Verdict</span>
          </Link>
          <Link to="/" className="ms-auto nav-link">Games</Link>
        </nav>
      </header>

      <main className="container flex-grow-1 py-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games/:id" element={<GameDetail />} />
        </Routes>
      </main>

      <footer className="site-footer py-4">
        <div className="container text-center small">
          Hunter's Verdict: critic ratings for every Monster Hunter game. Fan project, not affiliated with Capcom.
        </div>
      </footer>
    </div>
  )
}
