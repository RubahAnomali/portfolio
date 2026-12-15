import { useState } from 'react'
import { games, isPlayable, type Project } from '../data/site'
import Overlay from './Overlay'

function GameDetails({ game }: { game: Project }) {
  const [preview, setPreview] = useState<number | null>(game.posterImage ? null : 0)
  const media: { label: string; image: string; video?: string }[] = []
  if (game.image) {
    media.push({ label: 'Main screenshot', image: game.image })
    if (game.video) media.push({ label: 'Gameplay clip', image: game.screenshots?.[0] ?? game.image, video: game.video })
  }
  game.screenshots?.forEach((image, index) => media.push({ label: `Gameplay screenshot ${index + 2}`, image }))

  const current = preview === null ? undefined : media[preview]

  return (
    <article className="game-showcase">
      <div className="game-showcase-media" style={{ background: game.cover }}>
        {preview === null && game.posterImage ? (
          <div className="game-showcase-art" data-featured={game.featured || undefined}>
            <img src={game.posterImage} alt={`${game.title} cover artwork`} width="480" height="720" />
            <span aria-hidden="true">{game.title}</span>
          </div>
        ) : current?.video ? (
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
        {game.posterImage && (
          <button className="showcase-cover-return" type="button" aria-pressed={preview === null} onClick={() => setPreview(null)}>Cover</button>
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

function NeighborGame({ game, direction, onClick }: { game: Project; direction: 'previous' | 'next'; onClick: () => void }) {
  const image = game.posterImage ?? game.image
  return (
    <button
      type="button"
      className={`game-neighbor game-neighbor--${direction}`}
      aria-label={`${direction === 'previous' ? 'Previous' : 'Next'} game: ${game.title}`}
      onClick={onClick}
    >
      {image && <img src={image} alt="" width="480" height="720" />}
      <span className="game-neighbor-name" aria-hidden="true">{game.title}</span>
      <span className="game-neighbor-arrow" aria-hidden="true">{direction === 'previous' ? '‹' : '›'}</span>
    </button>
  )
}


export default function GameShowcase({ initialGame, onClose }: { initialGame: Project; onClose: () => void }) {
  const [selected, setSelected] = useState(() => games.indexOf(initialGame))
  const game = games[selected]
  const browse = (direction: number) => setSelected((index) => (index + direction + games.length) % games.length)

  return (
    <Overlay title="Games" className="game-showcase-overlay" onClose={onClose}>
      <div className="game-showcase-stage">
        <NeighborGame direction="previous" game={games[(selected - 1 + games.length) % games.length]} onClick={() => browse(-1)} />
        <GameDetails key={game.title} game={game} />
        <NeighborGame direction="next" game={games[(selected + 1) % games.length]} onClick={() => browse(1)} />
        <div className="game-showcase-nav" aria-label="Select a game" role="group">
          {games.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={item.title}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            />
          ))}
        </div>
      </div>
    </Overlay>
  )
}
