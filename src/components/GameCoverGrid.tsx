import type { Project } from '../data/site'

export default function GameCoverGrid({ entries, onSelect }: { entries: readonly Project[]; onSelect: (game: Project) => void }) {
  return (
    <ul className="game-covers" aria-label="Game covers">
      {entries.map((game) => (
        <li key={game.title}>
          <button
            type="button"
            aria-label={game.title}
            aria-haspopup="dialog"
            data-featured={game.featured || undefined}
            onClick={() => onSelect(game)}
            style={{ background: game.cover }}
          >
            {game.posterImage ? (
              <img src={game.posterImage} alt="" width="480" height="720" loading="lazy" />
            ) : game.image && (
              <img src={game.image} alt="" width="960" height="540" loading="lazy" style={{ objectPosition: game.coverFocus }} />
            )}
            <span aria-hidden="true">{game.title}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
