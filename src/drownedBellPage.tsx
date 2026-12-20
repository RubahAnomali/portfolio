import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { downloadLibrary, drownedBell } from './data/site'
import './lib/observability'
import './styles/index.css'

function DrownedBellPage() {
  useLayoutEffect(() => {
    if (window.location.hash === '#development') {
      document.getElementById('development')?.scrollIntoView()
    }
  }, [])

  return (
    <div className="game-page case-study">
      <header className="game-header">
        <a className="case-source" href={downloadLibrary.href}>← Game downloads</a>
        <a className="case-source" href="#development">Development case study</a>
      </header>

      <main>
        <div className="case-lead game-lead">
          <div>
            <p className="case-kicker">{drownedBell.platform}</p>
            <h1 className="case-title">{drownedBell.title}</h1>
            <p>{drownedBell.summary}</p>
            <a className="case-primary" href={drownedBell.download}>{drownedBell.downloadLabel} <span aria-hidden="true">↓</span></a>
            <p className="case-platform game-package">{drownedBell.packageDetails}</p>
          </div>
          <img src={drownedBell.cover} alt={drownedBell.coverAlt} width="960" height="540" />
        </div>

        <section className="game-install" aria-labelledby="install-title">
          <div>
            <h2 id="install-title">How to play</h2>
            <div className="case-actions">
              <a className="case-source" href={drownedBell.release}>Release notes</a>
              <a className="case-source" href={drownedBell.playtestWorksheet}>Playtest worksheet (PDF)</a>
              <a className="case-source" href={drownedBell.source}>Source on GitHub</a>
            </div>
          </div>
          <ol>
            {drownedBell.install.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        <section id="development" className="game-development" aria-labelledby="development-title">
          <div>
            <h2 id="development-title">Development case study</h2>
            <p>{drownedBell.intro}</p>
          </div>
          <div className="case-highlights">
            {drownedBell.highlights.map((highlight) => (
              <section key={highlight.title}>
                <img
                  src={`/media/projects/drowned-bell/${highlight.image}`}
                  alt={highlight.alt}
                  width="960"
                  height="540"
                  loading="lazy"
                />
                <h3>{highlight.title}</h3>
                <p>{highlight.text}</p>
              </section>
            ))}
          </div>
          <p className="case-playtest">{drownedBell.playtest}</p>
          <p className="case-playtest">
            {drownedBell.qaSummary} <a className="case-source" href={drownedBell.qaReport}>Read the Windows QA report</a>.
          </p>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<DrownedBellPage />)
