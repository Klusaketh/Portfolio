import { sections, skills } from '../data/portfolio.js'
import SectionHead from './SectionHead.jsx'

import { asset } from '../lib/utils.js'

const marks = {
  'Python': 'python',
  'JavaScript': 'javascript',
  'C': 'c',
  'scikit-learn': 'scikitlearn',
  'pandas': 'pandas',
  'NumPy': 'numpy',
  'LangChain': 'langchain',
  'Gemini API': 'googlegemini',
  'OpenAI API': 'openai',
  'React': 'react',
  'Next.js': 'nextdotjs',
  'Node.js': 'nodedotjs',
  'Express': 'express',
  'FastAPI': 'fastapi',
  'Streamlit': 'streamlit',
  'Power BI': 'powerbi',
  'Excel': 'microsoftexcel',
  'PostgreSQL': 'postgresql',
  'MySQL': 'mysql',
  'AWS': 'amazonwebservices',
  'Docker': 'docker',
  'Git': 'git',
  'GitHub': 'github',
  'Jupyter': 'jupyter',
  'Render': 'render',
}

export default function Skills() {
  return (
    <section className="section" id={sections.skills.id}>
      <SectionHead {...sections.skills} />
      <div className="skill-list">
        {skills.map((g, i) => (
          <div className="skill-row reveal" key={g.group}>
            <span className="skill-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map(s => (
                <li key={s}>
                  {marks[s] && <svg width="18" height="18" fill="currentColor" aria-hidden="true">
                    <use href={asset('skills.svg#' + marks[s])} />
                  </svg>}
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
