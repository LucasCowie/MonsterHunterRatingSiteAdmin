import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { GameDetail, Review } from '../types'

export default function GameDetailPage() {
  const { id } = useParams()
  const [game, setGame] = useState<GameDetail | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/games/${id}`)
      .then(res => {
        if (res.status === 404) throw new Error('Game not found')
        if (!res.ok) throw new Error(`API returned ${res.status}`)
        return res.json()
      })
      .then((data: GameDetail) => setGame(data))
      .catch((err: Error) => setError(err.message))
  }, [id])

  if (error) return <><BackLink /><div className="alert alert-danger mt-3">{error}</div></>
  if (!game) return <><BackLink /><p className="mt-3 text-body-secondary">Loading…</p></>

  return (
    <>
      <BackLink />
      <div className="row g-4 mt-1">
        <div className="col-md-4">
          {game.gameIcon && <img src={game.gameIcon} className="detail-poster img-fluid rounded" alt={`${game.title} poster`} />}
        </div>
        <div className="col-md-8">
          <h1>{game.title}</h1>
          {game.averageRating != null
            ? <p className="score">{game.averageRating.toFixed(1)}<span> / 5 from {game.reviewCount} review{game.reviewCount === 1 ? '' : 's'}</span></p>
            : <p className="text-body-secondary">No reviews yet</p>}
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
      {game.reviews.length > 0 && <RatingBreakdown reviews={game.reviews} />}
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

// How many published reviews gave each rating, 5 down to 0
function RatingBreakdown({ reviews }: { reviews: Review[] }) {
  return (
    <div className="breakdown mb-4" role="group" aria-label="Rating breakdown">
      {[5, 4, 3, 2, 1, 0].map(stars => {
        const count = reviews.filter(r => r.rating === stars).length
        return (
          <div className="breakdown-row" key={stars}>
            <span className="breakdown-label"><span className="visually-hidden">Rated </span>{stars} <span aria-hidden="true">★</span></span>
            <div className="breakdown-track" aria-hidden="true">
              <div className="breakdown-fill" style={{ width: `${(count / reviews.length) * 100}%` }} />
            </div>
            <span className="breakdown-count">{count}<span className="visually-hidden"> review{count === 1 ? '' : 's'}</span></span>
          </div>
        )
      })}
    </div>
  )
}
