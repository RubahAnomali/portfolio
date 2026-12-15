import { memo, useState } from 'react'
import { isFeatured, isPlayable, projects, type Project } from '../../data/site'
import Overlay from '../Overlay'
import Slide from '../Slide'

const games = projects.filter(isFeatured)

function GameDetails({ game }: { game: Project }) {
  const [preview, setPreview] = useState(0)
  const media: { label: string; image: string; video?: string }[] = []
  if (game.image) {
    media.push({ label: 'Main screenshot', image: game.image })
    if (game.video) media.push({ label: 'Gameplay clip', image: game.screenshots?.[0] ?? game.image, video: game.video })
  }
  game.screenshots?.forEach((image, index) => media.push({ label: `Gameplay screenshot ${index + 2}`, image }))

  const current = media[preview]

  return (
    <article className="game-showcase">
      <div className="game-showcase-media" style={{ background: game.cover }}>
        {current?.video ? (
          <video
            key={current.video}
            src={current.video}
            poster={current.image}
            aria-label={`${game.title} gameplay clip`}
            controls
            autoPlay
            muted
            playsInline
          />
        ) : current && (
          <img key={current.image} src={current.image} alt={`${game.title} — ${current.label}`} width="960" height="540" />
        )}
      </div>
      <div className="game-showcase-info">
        <header>
          <p className="case-kicker">{game.kind} · {isPlayable(game) ? 'Browser' : 'Windows'}</p>
          <h3 aria-live="polite">{game.title}</h3>
        </header>
        {media.length > 1 && (
          <div className="game-preview-picker" role="group" aria-label="Gameplay previews">
            {media.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                aria-pressed={preview === index}
                onClick={() => setPreview(index)}
              >
                <img src={item.image} alt="" width="160" height="90" />
                {item.video && <span aria-hidden="true">▶</span>}
              </button>
            ))}
          </div>
        )}
        <p className="game-showcase-summary">{game.summary}</p>
        <div className="case-actions">
          {game.links.map((link, index) => (
            <a key={link.label} className={index === 0 ? 'case-primary' : 'case-source'} href={link.href} target="_blank" rel="noreferrer">
              {index === 0 && isPlayable(game) ? 'Play in browser' : link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
        {isPlayable(game) && <p className="play-note">Needs a keyboard. Best on a computer.</p>}
      </div>
    </article>
  )
}

function Games() {
  const [selected, setSelected] = useState<number | null>(() =>
    window.location.hash === '#drowned-bell' ? 0 : null,
  )
  const game = selected === null ? null : games[selected]
  const browse = (direction: number) => setSelected((current) =>
    current === null ? null : (current + direction + games.length) % games.length,
  )

  return (
    <Slide id="games" title="Games" className="slide-pale">
      <div className="game-library enter" data-enter="up">
        <p className="library-title" aria-hidden="true">Games</p>
        <ul className="game-covers" aria-label="Game covers">
          {games.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                aria-label={item.title}
                aria-haspopup="dialog"
                data-featured={item.featured || undefined}
                onClick={() => setSelected(index)}
                style={{ background: item.cover }}
              >
                {item.posterImage ? (
                  <img src={item.posterImage} alt="" width="480" height="720" />
                ) : item.image && (
                  <img src={item.image} alt="" width="960" height="540" style={{ objectPosition: item.coverFocus }} />
                )}
                <span aria-hidden="true">{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {game && selected !== null && (
        <Overlay title="Game details" className="game-showcase-overlay" onClose={() => setSelected(null)}>
          <GameDetails key={game.title} game={game} />
          <div className="game-showcase-nav" aria-label="Browse games" role="group">
            <button type="button" onClick={() => browse(-1)} aria-label="Previous game">←</button>
            <span aria-hidden="true">{selected + 1} / {games.length}</span>
            <button type="button" onClick={() => browse(1)} aria-label="Next game">→</button>
          </div>
        </Overlay>
      )}
    </Slide>
  )
}

export default memo(Games)
