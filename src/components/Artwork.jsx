import { asset, isSet } from '../lib/utils.js'

// Covers identify the projects in the gallery. Show real product evidence where available.
export default function Artwork({ project: p, detail = false }) {
  if (isSet(p.image) && (detail || (!Number.isInteger(p.cover) && !p.metric))) {
    return <img className="art" src={asset(p.image)} alt={p.imageAlt || p.title + ' dashboard'} draggable="false" />
  }
  const illustrated = Number.isInteger(p.cover)
  const background = illustrated ? {
    backgroundImage: 'url(' + asset('projects/covers.webp') + ')',
    backgroundPosition: (p.cover % 2 ? '99.5%' : '.5%') + ' ' + [.25, 50, 99.75][Math.floor(p.cover / 2)] + '%',
  } : { backgroundColor: p.color }
  return (
    <span className="art cover" aria-hidden="true" style={background}>
      {p.metric && <span className="threshold"><b>{p.metric}</b>Optimal threshold</span>}
      <span className="cover-name">{p.thumbWord || p.title}</span>
    </span>
  )
}
