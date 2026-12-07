import { useEffect, useState } from 'react'
import { Link } from 'react-router'

export default function Home() {
  const [games, setGames] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/games`)
      .then(res => {
        if (!res.ok) throw new Error(`API returned ${res.status}`)
        return res.json()
      })
      .then(setGames)
      .catch(err => setError(err.message))
  }, [])

  return (
    <>
      <section className="hero mb-5">
        <h1>Every hunt, rated.</h1>
        <p className="lead">Critic reviews for the Monster Hunter series, from the first generation to today.</p>
      </section>

      {error && <div className="alert alert-danger">Could not load games: {error}</div>}

      <div className="row g-4">
        {games.map(game => (
          <div className="col-sm-6 col-lg-4" key={game.id}>
            <Link to={`/games/${game.id}`} className="game-card card h-100 text-decoration-none">
              {game.gameIcon && <img src={game.gameIcon} className="card-img-top" alt={`${game.title} poster`} />}
              <div className="card-body">
                <h2 className="h5 card-title">{game.title}</h2>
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
