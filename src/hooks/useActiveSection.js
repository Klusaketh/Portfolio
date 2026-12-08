import { useEffect, useState } from 'react'

// Id of the section in the middle of the screen, and whether the hero is out of view.
export function useScrollState(ids) {
  const [active, setActive] = useState('')
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    const heroWatch = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.25 })
    if (hero) heroWatch.observe(hero)

    const sectionWatch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) sectionWatch.observe(el)
    })
    return () => {
      heroWatch.disconnect()
      sectionWatch.disconnect()
    }
  }, [ids])

  return { active, pastHero }
}
