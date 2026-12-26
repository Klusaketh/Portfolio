import { profile } from '../data/portfolio.js'
import { useLocalTime } from '../hooks/useLocalTime.js'

export default function Header({ onSection }) {
  const { time, date } = useLocalTime()
  return (
    <header className="header">
      <a className="logo" href="#top" onClick={e => { e.preventDefault(); onSection('top') }}>{profile.displayName}</a>
      <p className="clock-chip"><span>My time</span> <b>{time}</b> <span className="clock-date">{date}</span></p>
    </header>
  )
}
