import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

export default function GameDetail() {
  const { id } = useParams()
  const [game, setGame] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/games/${id}`)
      .then(res => {
        if (res.status === 404) throw new Error('Game not found')
        if (!res.ok) throw new Error(`API returned ${res.status}`)
        return res.json()
      })
      .then(setGame)
      .catch(err => setError(err.message))
  }, [id])

  if (error) return <><BackLink /><div className="alert alert-danger mt-3">{error}</div></>
  if (!game) return <><BackLink /><p className="mt-3 text-body-secondary">Loading…</p></>

  // Ratings are 0–5 (see ReviewGame in the admin app)
  const average = game.reviews.length
    ? (game.reviews.reduce((sum, r) => sum + r.rating, 0) / game.reviews.length).toFixed(1)
    : null

  return (
    <>
      <BackLink />
      <div className="row g-4 mt-1">
        <div className="col-md-4">
          {game.gameIcon && <img src={game.gameIcon} className="detail-poster img-fluid rounded" alt={`${game.title} poster`} />}
        </div>
        <div className="col-md-8">
          <h1>{game.title}</h1>
          {average && <p className="score">{average}<span> / 5 from {game.reviews.length} review{game.reviews.length > 1 ? 's' : ''}</span></p>}
          <dl className="row detail-facts">
            <dt className="col-sm-4">Generation</dt><dd className="col-sm-8">{game.generation}</dd>
            <dt className="col-sm-4">Console</dt><dd className="col-sm-8">{game.gameConsole}</dd>
            <dt className="col-sm-4">Released</dt><dd className="col-sm-8">{new Date(game.releaseDate).toLocaleDateString()}</dd>
            <dt className="col-sm-4">Monsters</dt><dd className="col-sm-8">{game.numMonster}</dd>
          </dl>
          <p>{game.description}</p>
        </div>
      </div>

      <h2 className="h3 mt-5 mb-3">Critic reviews</h2>
      {game.reviews.length === 0 && <p className="text-body-secondary">No published reviews yet.</p>}
      {game.reviews.map(review => (
        <article className="review card mb-3" key={review.id}>
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-baseline">
              <strong>{review.creatorName ?? 'Anonymous critic'}</strong>
              <span className="stars" aria-label={`${review.rating} out of 5`}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </span>
            </div>
            <p className="card-text mt-2">{review.description}</p>
            <small className="text-body-secondary">{new Date(review.createdDate).toLocaleDateString()}</small>
          </div>
        </article>
      ))}
    </>
  )
}

function BackLink() {
  return <Link to="/" className="back-link">&larr; All games</Link>
}
