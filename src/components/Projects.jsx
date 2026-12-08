import { featuredProjects, sections } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'
import Section from './Section.jsx'

export default function Projects() {
  return (
    <Section meta={sections.projects}>
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </Section>
  )
}
