import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { downloadableGames, downloadLibrary, gameLibrary } from './data/site'
import './lib/observability'
import './styles/index.css'

function DownloadsPage() {
  useLayoutEffect(() => {
    document.documentElement.dataset.libraryReady = 'true'
  }, [])

  return (
    <div className="game-page case-study download-library">
      <header className="game-header">
        <a className="case-source" href={gameLibrary.href}>← {gameLibrary.title}</a>
        <a className="case-source" href="/#games">Back to portfolio</a>
      </header>

      <main>
        <div>
          <h1 className="case-title">{downloadLibrary.title}</h1>
          <p>{downloadLibrary.intro}</p>
        </div>

        <div className="download-list">
          {downloadableGames.map((game) => (
            <article className="case-lead download-game" key={game.id} aria-labelledby={game.id}>
              <img src={game.cover} alt={game.coverAlt} width="960" height="540" />
              <div>
                <p className="case-kicker">{game.platform}</p>
                <h2 id={game.id}>{game.title}</h2>
                <p>{game.summary}</p>
                <a className="case-primary" href={game.download}>
                  {game.downloadLabel} <span aria-hidden="true">↓</span>
                  <span className="sr-only"> — {game.title}</span>
                </a>
                <p className="case-platform game-package">{game.packageDetails}</p>
                <details>
                  <summary>How to play</summary>
                  <ol>
                    {game.install.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </details>
                <div className="case-actions">
                  <a className="case-source" href={game.release}>Release notes</a>
                  <a className="case-source" href={game.playtestWorksheet}>Playtest worksheet (PDF)</a>
                  <a className="case-source" href={game.caseStudy}>Development case study</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<DownloadsPage />)
