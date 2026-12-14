# Hunter's Verdict (React front end)

Public site for the Monster Hunter rating project. Reads games and published critic reviews from `MonsterHunterRatingSiteApi`.

- React + Vite + TypeScript (strict), React Router (declarative mode), Bootstrap 5
- API response types live in `src/types.ts`

## Pages

- `/`: every game with its poster, title and average critic score. Search by title or console, filter by generation, and sort by title, score or release date.
- `/games/:id`: the game's details, its average score, a rating breakdown, and the published reviews with each critic's name.

## Running it

1. Start `MonsterHunterRatingSiteApi` with its `https` profile.
2. Copy `.env.example` to `.env` if you don't have one. `VITE_API_URL` is the API's base URL (default `https://localhost:7267`).
3. Install and run:

```
npm install
npm run dev   # http://localhost:3000
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on port 3000 |
| `npm run build` | Type-checks with `tsc -b`, then builds to `dist/` |
| `npm run lint` | Runs oxlint |
| `npm run preview` | Serves the production build |
