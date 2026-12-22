import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import GameCoverGrid from './components/GameCoverGrid'
import GameShowcase from './components/GameShowcase'
import { downloadLibrary, gameLibrary, games, type Project } from './data/site'
import './lib/observability'
import './styles/index.css'

function GameLibraryPage() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)
  const search = query.trim().toLowerCase()
  const results = games.filter((game) =>
    [game.title, game.kind, ...game.tags].some((value) => value.toLowerCase().includes(search)),
  )

  return (
    <div className="full-library">
      <header className="game-header">
        <a className="case-source" href="/#games">← Back to portfolio</a>
        <a className="case-source" href={downloadLibrary.href}>{downloadLibrary.title}</a>
      </header>
      <main>
        <div className="full-library-heading">
          <h1 className="library-title">{gameLibrary.title}</h1>
          <label className="library-search">
            <span>Search games</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, genre, or technology" />
          </label>
        </div>
        <div className="full-library-layout">
          <aside className="full-library-index" aria-labelledby="game-index-heading">
            <h2 id="game-index-heading">Titles</h2>
            <ul>
              {results.map((game) => (
                <li key={game.title}>
                  <button type="button" aria-haspopup="dialog" onClick={() => setSelected(game)}>{game.title}</button>
                </li>
              ))}
            </ul>
          </aside>
          <section className="full-library-results" aria-label="Game collection">
            <p role="status" className={results.length ? 'sr-only' : 'library-empty'}>
              {results.length ? `${results.length} ${results.length === 1 ? 'game' : 'games'}` : 'No games match your search.'}
            </p>
            {results.length > 0 && <GameCoverGrid entries={results} onSelect={setSelected} />}
          </section>
        </div>
      </main>
      {selected && <GameShowcase initialGame={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<GameLibraryPage />)
