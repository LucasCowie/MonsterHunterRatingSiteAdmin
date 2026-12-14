import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import type { Game } from '../types'

type SortKey = 'title' | 'score' | 'newest' | 'oldest'

const sorters: Record<SortKey, (a: Game, b: Game) => number> = {
  title: (a, b) => a.title.localeCompare(b.title),
  // Unrated games go last
  score: (a, b) => (b.averageRating ?? -1) - (a.averageRating ?? -1) || a.title.localeCompare(b.title),
  newest: (a, b) => Date.parse(b.releaseDate) - Date.parse(a.releaseDate),
  oldest: (a, b) => Date.parse(a.releaseDate) - Date.parse(b.releaseDate),
}

export default function Home() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [generation, setGeneration] = useState('')
  const [sort, setSort] = useState<SortKey>('title')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/games`)
      .then(res => {
        if (!res.ok) throw new Error(`API returned ${res.status}`)
        return res.json()
      })
      .then((data: Game[]) => setGames(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const generations = useMemo(() => [...new Set(games.map(g => g.generation))].sort(), [games])

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    return games
      .filter(g => !generation || g.generation === generation)
      .filter(g => !term || g.title.toLowerCase().includes(term) || g.gameConsole.toLowerCase().includes(term))
      .sort(sorters[sort])
  }, [games, search, generation, sort])

  const filtered = search.trim() !== '' || generation !== ''

  return (
    <>
      <section className="hero mb-5">
        <h1>Every hunt, rated.</h1>
        <p className="lead">Critic reviews for the Monster Hunter series, from the first generation to today.</p>
      </section>

      {error && <div className="alert alert-danger">Could not load games: {error}</div>}
      {loading && <p className="text-body-secondary">Loading…</p>}

      {games.length > 0 && (
        <form className="row g-3 mb-4" role="search" onSubmit={e => e.preventDefault()}>
          <div className="col-md-6">
            <label htmlFor="game-search" className="form-label small">Search</label>
            <input
              id="game-search"
              type="search"
              className="form-control"
              placeholder="Title or console"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="game-generation" className="form-label small">Generation</label>
            <select id="game-generation" className="form-select" value={generation} onChange={e => setGeneration(e.target.value)}>
              <option value="">All generations</option>
              {generations.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="game-sort" className="form-label small">Sort by</label>
            <select id="game-sort" className="form-select" value={sort} onChange={e => setSort(e.target.value as SortKey)}>
              <option value="title">Title (A–Z)</option>
              <option value="score">Highest score</option>
              <option value="newest">Newest release</option>
              <option value="oldest">Oldest release</option>
            </select>
          </div>
        </form>
      )}

      {filtered && (
        <p className="small text-body-secondary" aria-live="polite">
          Showing {visible.length} of {games.length} games
        </p>
      )}

      {filtered && visible.length === 0 && (
        <div className="text-center py-5">
          <p className="mb-3">No games match your search.</p>
          <button type="button" className="btn btn-outline-warning" onClick={() => { setSearch(''); setGeneration('') }}>
            Clear filters
          </button>
        </div>
      )}

      <div className="row g-4">
        {visible.map(game => (
          <div className="col-sm-6 col-lg-4" key={game.id}>
            <Link to={`/games/${game.id}`} className="game-card card h-100 text-decoration-none">
              {game.gameIcon && <img src={game.gameIcon} className="card-img-top" alt={`${game.title} poster`} />}
              <div className="card-body">
                <h2 className="h5 card-title">{game.title}</h2>
                <p className="score-sm mb-1">
                  {game.averageRating != null
                    ? <><span aria-hidden="true">★</span> {game.averageRating.toFixed(1)} <span className="score-sm-detail">/ 5 ({game.reviewCount} review{game.reviewCount === 1 ? '' : 's'})</span></>
                    : <span className="score-sm-detail">No reviews yet</span>}
                </p>
                <p className="card-text small text-body-secondary">
                  {game.generation} · {game.gameConsole} · {new Date(game.releaseDate).getFullYear()}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  )
}
