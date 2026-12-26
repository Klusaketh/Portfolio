import { asset, isSet } from '../lib/utils.js'

// A screenshot when there is one, otherwise the project's illustration from the cover atlas.
export default function Artwork({ project: p }) {
  if (isSet(p.image)) {
    return <img className="art" src={asset(p.image)} alt={p.imageAlt || p.title + ' dashboard'} draggable="false" />
  }
  return (
    <span className="art cover" aria-hidden="true" style={{
      backgroundImage: 'url(' + asset('projects/covers.webp') + ')',
      backgroundPosition: (p.cover % 2 ? '99.5%' : '.5%') + ' ' + [.25, 50, 99.75][Math.floor(p.cover / 2)] + '%',
    }} />
  )
}
