import { asset, isSet } from '../lib/utils.js'

// Shared by the orbit, gallery, list and detail view. Artwork tiles share one request.
export default function Artwork({ project: p }) {
  if (isSet(p.image)) {
    return <img className="art" src={asset(p.image)} alt="" draggable="false" />
  }
  if (!Number.isInteger(p.cover)) {
    return <span className="art poster" style={{ background: p.color }}>{p.thumbWord}</span>
  }
  return (
    <span className="art" aria-hidden="true" style={{
      backgroundImage: 'url(' + asset('projects/covers.webp') + ')',
      backgroundPosition: (p.cover % 2 ? '99.7%' : '.3%') + ' ' + [0.15, 50, 99.85][Math.floor(p.cover / 2)] + '%',
    }} />
  )
}
