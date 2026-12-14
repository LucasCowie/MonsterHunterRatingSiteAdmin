// Shapes returned by MonsterHunterRatingSiteApi (see Models/GameDtos.cs)
export interface Game {
  id: number
  title: string
  description: string
  gameIcon: string
  numMonster: number
  releaseDate: string
  generation: string
  gameConsole: string
  /** Average of the published reviews' ratings (0-5); null when there are none */
  averageRating: number | null
  reviewCount: number
}

export interface Review {
  id: number
  description: string
  rating: number
  createdDate: string
  creatorName: string | null
}

export interface GameDetail extends Game {
  reviews: Review[]
}
