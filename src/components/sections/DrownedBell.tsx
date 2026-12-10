import { drownedBell } from '../../data/site'
import Slide from '../Slide'

export default function DrownedBell() {
  return (
    <Slide id={drownedBell.id} title={drownedBell.title} className="slide-pale">
      <article className="case-study">
        <header className="case-lead">
          <div>
            <p className="case-kicker">{drownedBell.label}</p>
            <p className="case-title" aria-hidden="true">{drownedBell.title}</p>
            <p className="case-platform">{drownedBell.platform}</p>
            <p>{drownedBell.intro}</p>
            <div className="case-actions">
              <a className="case-source" href={drownedBell.download}>Download 1.0 for Windows (ZIP)</a>
              <a className="case-source" href={drownedBell.source}>Source on GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <img src={drownedBell.cover} alt={drownedBell.coverAlt} width="960" height="540" />
        </header>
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
      </article>
    </Slide>
  )
}
