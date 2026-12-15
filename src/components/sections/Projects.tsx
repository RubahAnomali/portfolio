import { memo, useState } from 'react'
import { isFeatured, projects } from '../../data/site'
import Clip from '../Clip'
import Slide from '../Slide'
import Gallery from './Gallery'

const tools = projects.filter((project) => !isFeatured(project))

function Projects() {
  const [showPhotos, setShowPhotos] = useState(() => window.location.hash === '#gallery')

  return (
    <Slide id="projects" title="Other Projects" className="slide-pale slide-other-projects">
      <div className="other-projects enter" data-enter="up">
        <p className="library-title" aria-hidden="true">Other Projects</p>
        <div className="tabs" role="group" aria-label="Other project categories">
          <button type="button" aria-pressed={!showPhotos} onClick={() => setShowPhotos(false)}>Tools</button>
          <button type="button" aria-pressed={showPhotos} onClick={() => setShowPhotos(true)}>Photography</button>
        </div>
        {showPhotos ? <Gallery /> : (
          <div className="tool-cards">
            {tools.map((tool) => (
              <article key={tool.title}>
                <div className="tool-cover" style={{ background: tool.cover }}>
                  {tool.image && <img src={tool.image} alt="" width="960" height="540" />}
                  {tool.video && <Clip slide="projects" src={tool.video} poster={tool.image} className="feature-video" />}
                </div>
                <p className="mini-title">{tool.kind} · {tool.year}</p>
                <h3>{tool.title}</h3>
                <p>{tool.summary}</p>
                <ul className="tags">{tool.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <div className="case-actions">
                  {tool.links.map((link) => (
                    <a key={link.label} className="case-source" href={link.href} target="_blank" rel="noreferrer">
                      {link.label}<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Slide>
  )
}

export default memo(Projects)
