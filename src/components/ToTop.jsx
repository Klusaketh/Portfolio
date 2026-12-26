import { useState } from 'react'
import { useScrollFrame } from '../hooks/useScrollFrame.js'

export default function ToTop() {
  const [shown, setShown] = useState(false)
  useScrollFrame(() => setShown(document.getElementById('story')?.getBoundingClientRect().top < innerHeight - 90))
  return (
    <button className={'to-top' + (shown ? ' is-shown' : '')} aria-label="Back to top" tabIndex={shown ? undefined : -1}
      onClick={() => window.scrollTo({ top: 0 })}>↑</button>
  )
}
