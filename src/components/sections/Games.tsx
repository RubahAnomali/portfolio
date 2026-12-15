import { memo, useState } from 'react'
import { isFeatured, isPlayable, projects } from '../../data/site'
import Slide from '../Slide'

const games = projects.filter(isFeatured)

function Games() {
  const [selected, setSelected] = useState<number | null>(() =>
    window.location.hash === '#drowned-bell' ? 0 : null,
  )
  const game = selected === null ? null : games[selected]

  return (
    <Slide id="games" title="Games" className="slide-pale">
      <div className="game-library enter" data-enter="up">
        <header>
          <p className="case-kicker">Game development</p>
          <p className="library-title" aria-hidden="true">Games</p>
        </header>
        <ul className="game-covers" aria-label="Game covers">
          {games.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                aria-label={item.title}
                aria-pressed={selected === index}
                aria-controls="game-library-detail"
                onClick={() => setSelected(selected === index ? null : index)}
                style={{ background: item.cover }}
              >
                {item.image && <img src={item.image} alt="" width="960" height="540" />}
                <span aria-hidden="true">{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <div id="game-library-detail" aria-live="polite">
          {game ? (
            <article className="library-detail" key={game.title}>
              {game.image && <img src={game.image} alt={`${game.title} gameplay`} width="960" height="540" />}
              <div>
                <p className="case-kicker">{game.kind}</p>
                <h3>{game.title}</h3>
                <p>{game.summary}</p>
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
          ) : (
            <p className="library-hint">Select a cover for game details.</p>
          )}
        </div>
      </div>
    </Slide>
  )
}

export default memo(Games)
