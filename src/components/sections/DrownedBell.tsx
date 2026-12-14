import { downloadLibrary, drownedBell } from '../../data/site'
import Slide from '../Slide'

export default function DrownedBell() {
  return (
    <Slide id={drownedBell.id} title={drownedBell.title} className="slide-pale slide-case">
      <div className="case-study case-lead">
        <div className="enter" data-enter="left">
          <p className="case-kicker">{drownedBell.label}</p>
          <p className="case-title" aria-hidden="true">{drownedBell.title}</p>
          <p className="case-platform">{drownedBell.platform}</p>
          <p>{drownedBell.summary}</p>
          <a className="case-primary" href={downloadLibrary.href} target="_blank" rel="noreferrer">
            {downloadLibrary.linkLabel} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <img className="enter" data-enter="right" src={drownedBell.cover} alt={drownedBell.coverAlt} width="960" height="540" />
      </div>
    </Slide>
  )
}
