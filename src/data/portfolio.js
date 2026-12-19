/**
 * ALL site content lives in this file. Components only read from here.
 *
 * Placeholders: any value written as [SQUARE_BRACKETS] (or an empty string '')
 * is treated as "not set yet" and the matching button, link, image or line is hidden.
 *
 * Files in /public are referenced WITHOUT a leading slash, e.g. 'projects/rido.webp'
 * or 'resume/Saketh_Resume.pdf'. That keeps them working on Vercel and on GitHub Pages.
 */

export const site = {
  // Used for <title>, meta description and Open Graph tags (injected at build time).
  title: 'Saketh | Aspiring AI/ML Engineer',
  description:
    'Paramkusam Saketha Sreevatsa (Saketh): aspiring AI/ML engineer and B.Tech CSE student at KL University. ML models, AI-powered web apps and data projects.',
  // Full public URL of the deployed site, ending with a slash. Change it if you move to Vercel.
  url: 'https://klusaketh.github.io/Portfolio/',
  ogImage: 'og-image.jpg',
  // Starting colour palette: 'midnight', 'ember', 'redline', 'meadow' or 'viridia'.
  defaultPalette: 'midnight',
}

export const profile = {
  name: 'Paramkusam Saketha Sreevatsa',
  displayName: 'Saketh',
  giantWord: 'SAKETH', // the huge word behind your photo
  headline: 'Aspiring AI/ML Engineer | B.Tech CSE, KL University',
  tagline:
    'I build AI tutors, interview tools and machine learning models for business decisions.',
  statusChip: 'Open to AI/ML and Data roles',
  // Your photo with the background removed (transparent PNG works best), e.g. 'photo/saketh.png'.
  // While this is a placeholder, the illustrated figure (public/me.svg) is shown instead.
  photo: 'photo/saketh.webp',
  resumePdf: '[RESUME_PDF_PATH]', // e.g. 'resume/Saketh_Resume.pdf'
}

export const hero = {
  eyebrow: ['B.Tech CSE', 'KL University', 'Class of 2027'],
  role: ['Aspiring', 'AI/ML', 'Engineer'],
  roleNote: 'Trainee at Calibo AI Academy.',
  stats: [
    { label: 'Status', value: 'Open to roles', live: true },
    { label: 'CGPA', value: '9.14' },
  ],
  card: { lines: ['Hiring for AI/ML', 'or Data roles?'], small: "Let's talk" },
}

export const contact = {
  email: 'saketh.paramkusam5@outlook.com',
  phone: '+91 87909 94241',
  linkedin: 'https://www.linkedin.com/in/paramkusamsakethasreevatsa',
  github: 'https://github.com/Klusaketh',
}

// Navbar / floating dock labels and section headings.
export const sections = {
  projects: { id: 'work', nav: 'Work', tag: 'Top projects', title: 'Selected work' },
  skills: { id: 'skills', nav: 'Skills', tag: 'Skills', title: ['What I', 'work with'] },
  journey: { id: 'journey', nav: 'Journey', tag: 'Journey', title: ['Experience', '& education'] },
  about: { id: 'about', nav: 'About', tag: 'About' },
  contact: { id: 'contact', nav: 'Contact', tag: 'Contact', title: ["Let's work", 'together'] },
}

// Scrolling strip under the hero.
export const marquee = ['Machine Learning', 'Python', 'LangChain + RAG', 'React', 'FastAPI', 'Power BI', 'Data Analysis']

/**
 * Top projects, shown in this order. cover indexes the 2 by 3 artwork atlas, starting at zero.
 * color: card colour when there is no screenshot. thumbWord: big word on that card.
 * image: screenshot inside /public (e.g. 'projects/luminalearn.webp'), '' for the coloured card.
 * problem / approach / result / myRole / badge: any of them can be '' and it is hidden.
 */
export const projects = [
  {
    title: 'LuminaLearn AI',
    subtitle: 'Socratic tutoring and adaptive learning',
    badge: 'Team lead · 4 members',
    color: '#ff7a1a',
    thumbWord: 'LuminaLearn AI',
    cover: 0,
    problem: 'Students who get stuck on a coding problem need a useful hint without losing the chance to solve it themselves.',
    approach: 'The tutor routes each question to one of four specialists. A knowledge-tracing model updates topic mastery after each quiz.',
    result: 'Students can ask for a hint by voice or text, test their Python code and see which topics need review.',
    myRole: 'Led a four-person team and built the AI tutor and student dashboard.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'Gemini', 'Docker'],
    github: 'https://github.com/Klusaketh/luminalearn',
    live: '[LUMINALEARN_LIVE_URL]',
    image: '',
  },
  {
    title: 'PrepWise AI',
    subtitle: 'Interview practice platform',
    badge: 'Live',
    color: '#e11d2e',
    thumbWord: 'PrepWise AI',
    cover: 1,
    problem: 'A practice score alone gives candidates little guidance on what to improve.',
    approach:
      'Candidates answer by voice or text across nine tracks. The evaluator checks key concepts, answer structure and filler words. OpenAI feedback is optional.',
    result: 'A question-by-question report shows missed concepts and adds weak answers to a spaced revision queue.',
    myRole: '',
    stack: ['React', 'Vite', 'Node.js', 'Express'],
    github: 'https://github.com/Klusaketh/PREPWISE-AI-INTERVIEW-PRACTICE-PLATFORM',
    live: 'https://prepwise-ai-xuh9.onrender.com',
    image: '',
  },
  {
    title: 'RIDO',
    subtitle: 'Vehicle rentals and fleet operations',
    badge: '',
    color: '#4f46e5',
    thumbWord: 'RIDO',
    cover: 2,
    problem: '',
    approach:
      'A React dashboard brings bookings, payments and maintenance together. A rules engine ranks vehicles and suggests prices that staff can review.',
    result: 'Availability checks and a PostgreSQL exclusion constraint prevent overlapping bookings for the same vehicle.',
    myRole: '',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Gemini', 'Tailwind CSS'],
    github: 'https://github.com/Klusaketh/RIDO',
    live: 'https://rido-rentals.vercel.app/',
    image: 'projects/rido.webp',
  },
  {
    title: 'Credit Pre-Screening Engine',
    subtitle: 'Loan application triage',
    badge: '',
    color: '#2f6b4f',
    thumbWord: 'Credit Screening',
    cover: 3,
    problem: 'Loan analysts spend time on applications with clear outcomes.',
    approach:
      'Logistic regression on 12,000 loan applications with an affordability (FOIR) check, credit-score gating, a fairness check by gender and threshold tuning.',
    result: 'Auto-flags applications with clear outcomes to save analyst time.',
    myRole: '',
    stack: ['Python', 'scikit-learn', 'pandas'],
    github: '[CREDIT_REPO_URL]',
    live: '',
    image: '',
  },
  {
    title: 'Telecom Churn & Threshold Optimization',
    subtitle: 'Cost-aware churn prediction',
    badge: '',
    color: '#4f9be8',
    thumbWord: 'Telecom Churn',
    metric: '0.43',
    problem: '',
    approach:
      'I trained a random forest on a dataset of 7,043 telecom customers and compared 99 decision thresholds using the cost of retention offers and missed churners.',
    result: 'Under the notebook’s assumptions, a threshold of 0.43 lowered expected test-set cost from $125,650 to $123,850, a modeled difference of $1,800.',
    myRole: '',
    stack: ['Python', 'scikit-learn', 'pandas', 'Matplotlib'],
    github: 'https://github.com/Klusaketh/Paramkusam_Saketha_Sreevatsa_Logistic_Regression_Assignment_06-10-2026',
    live: '',
    image: '',
    notebook: 'logisticregression.ipynb',
  },
  {
    title: 'Quick-Commerce Delivery Intelligence',
    subtitle: 'Delivery operations dashboard',
    badge: 'Hackathon · Hack Horizon',
    color: '#c2410c',
    thumbWord: 'Delivery Intelligence',
    cover: 4,
    problem: '',
    approach: 'A Streamlit dashboard presents delivery model predictions to operations managers.',
    result: '',
    myRole: '',
    stack: ['Python', 'scikit-learn', 'Streamlit'],
    github: '[QUICKCOMMERCE_REPO_URL]',
    live: '',
    image: '',
  },
  {
    title: 'NETRUNNER',
    subtitle: 'Web vulnerability scanner',
    badge: '',
    color: '#334155',
    thumbWord: 'NETRUNNER',
    cover: 5,
    problem: '',
    approach:
      'A PHP application runs 12 OWASP-aligned checks in the background and assigns each finding a confidence score for review.',
    result: '',
    myRole: '',
    stack: ['PHP 8', 'MySQL'],
    github: '[NETRUNNER_REPO_URL]',
    live: '',
    image: '',
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'C'] },
  {
    group: 'ML / AI',
    items: [
      'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'Regression', 'Classification', 'EDA',
      'Time-series forecasting (SARIMA)', 'LangChain', 'RAG', 'ChromaDB', 'Gemini API', 'OpenAI API',
    ],
  },
  { group: 'Web', items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Streamlit'] },
  { group: 'Data & BI', items: ['Power BI', 'Excel', 'PostgreSQL', 'MySQL'] },
  { group: 'Cloud & Tools', items: ['AWS', 'Docker', 'Git', 'GitHub', 'Jupyter', 'Render'] },
  { group: 'Fundamentals', items: ['DSA', 'OOP', 'DBMS', 'OS'] },
]

// Experience, newest first. Placeholder dates/orgs are hidden.
export const experience = [
  {
    role: 'Trainee',
    org: 'Calibo AI Academy',
    dates: '[DATES]',
    text: 'Supervised learning, EDA, SQL, Power BI and data engineering case studies on industry use cases (banking, retail, telecom, healthcare).',
  },
  {
    role: 'Assistant Supervisor',
    org: '[AGENCY_NAME]',
    dates: '[DATES]',
    text: 'Led and guided a team of 10.',
  },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science and Engineering',
    school: 'KL University, Vijayawada',
    years: '2023 - 2027',
    score: 'CGPA 9.14',
  },
]

export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', link: '[CREDENTIAL_LINK]' },
  { name: 'Certification in AI and Data Science', issuer: 'IIT Indore', link: '[CREDENTIAL_LINK]' },
]

export const about = {
  title: "Hi, I'm Saketh.",
  lead: "I'm Paramkusam Saketha Sreevatsa, a final-year computer science student at KL University and a trainee at Calibo AI Academy.",
  body:
    'I like working on the decisions behind an application. In LuminaLearn, that means choosing a hint that helps a student keep going. In my telecom project, it meant working out when a retention offer was worth its cost.',
  tools: ['Python', 'scikit-learn', 'pandas', 'LangChain', 'React', 'FastAPI', 'PostgreSQL', 'Power BI', 'Docker', 'AWS'],
  badge: 'Open to AI/ML and Data roles',
}

export const footer = {
  note: 'Open to AI/ML and Data roles',
}
