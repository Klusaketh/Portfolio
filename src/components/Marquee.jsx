import { Fragment } from 'react'
import { marquee } from '../data/portfolio.js'

export default function Marquee() {
  const row = (k) => marquee.map((m) => (
    <Fragment key={`${k}${m}`}><span>{m}</span><b>✦</b></Fragment>
  ))
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{row('a')}{row('b')}</div>
    </div>
  )
}
