import { useEffect, useState } from 'react'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')

export function useReducedMotion() {
  const [reduced, setReduced] = useState(query.matches)
  useEffect(() => {
    const sync = () => setReduced(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  return reduced
}
