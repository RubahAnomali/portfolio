import { memo, useState } from 'react'
import { games, gameLibrary, type Project } from '../../data/site'
import GameCoverGrid from '../GameCoverGrid'
import GameShowcase from '../GameShowcase'
import Slide from '../Slide'

const featuredGames = games.slice(0, 6)

function Games() {
  const [selected, setSelected] = useState<Project | null>(() =>
    window.location.hash === '#drowned-bell' ? games[0] : null,
  )

  return (
    <Slide id="games" title="Games" className="slide-pale slide-games">
      <div className="game-library enter" data-enter="up">
        <header className="game-library-heading">
          <p className="library-title" aria-hidden="true">Games</p>
          <a className="case-primary" href={gameLibrary.href}>{gameLibrary.linkLabel} <span aria-hidden="true">›</span></a>
        </header>
        <GameCoverGrid entries={featuredGames} onSelect={setSelected} />
      </div>
      {selected && <GameShowcase initialGame={selected} onClose={() => setSelected(null)} />}
    </Slide>
  )
}

export default memo(Games)
