import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.js'

const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: profile.timeZone })
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: profile.timeZone })

// The clock in Saketh's time zone, not the visitor's.
export function useLocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  return { time: time.format(now), date: date.format(now) }
}
