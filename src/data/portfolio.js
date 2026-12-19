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
    'I build ML models and AI-powered web apps, from data analysis in Python to deployed full-stack products.',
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
  email: '[EMAIL]',
  linkedin: 'https://www.linkedin.com/in/paramkusamsakethasreevatsa',
  github: 'https://github.com/Klusaketh',
}

// Navbar / floating dock labels and section headings.
export const sections = {
  projects: { id: 'work', nav: 'Work', tag: 'Top projects', title: ["Things I've", 'built lately'] },
  skills: { id: 'skills', nav: 'Skills', tag: 'Skills', title: ['What I', 'work with'] },
  journey: { id: 'journey', nav: 'Journey', tag: 'Experience & education', title: ['Where I', 'learned it'] },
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
    subtitle: 'Adaptive learning platform',
    badge: 'Team Lead (4 members)',
    color: '#ff7a1a',
    thumbWord: 'LUMINA',
    cover: 0,
    problem: 'Students get the same content regardless of their level.',
    approach: 'A personalized learning track per student, an AI tutor (Gemini) and a personalized dashboard.',
    result: 'Every student gets a personalized learning track instead of just having doubts answered.',
    myRole: 'Built the AI tutor and the personalized dashboard modules.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'LangChain', 'ChromaDB', 'Gemini', 'Docker'],
    github: 'https://github.com/Klusaketh/luminalearn',
    live: '[LUMINALEARN_LIVE_URL]',
    image: '',
  },
  {
    title: 'PrepWise AI',
    subtitle: 'Interview practice platform',
    badge: 'Live',
    color: '#e11d2e',
    thumbWord: 'PREPWISE',
    cover: 1,
    problem: 'Students lack realistic, on-demand interview practice.',
    approach:
      'Mock interviews by voice or typing, coding practice and lessons, with scored feedback (rule-based, with optional OpenAI evaluation).',
    result: 'Live on Render.',
    myRole: '',
    stack: ['React', 'Vite', 'Node.js', 'Express'],
    github: 'https://github.com/Klusaketh/PREPWISE-AI-INTERVIEW-PRACTICE-PLATFORM',
    live: 'https://prepwise-ai-xuh9.onrender.com',
    image: '',
  },
  {
    title: 'RIDO',
    subtitle: 'AI-powered vehicle rental management system',
    badge: '',
    color: '#4f46e5',
    thumbWord: 'RIDO',
    problem: '',
    approach:
      'Three-tier app for vehicles, customers, rentals, payments and maintenance, with five AI features: rental assistant, recommendations, smart search, dynamic pricing and business insights.',
    result: 'No double bookings: a row lock, an availability check and a PostgreSQL exclusion constraint.',
    myRole: '',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Gemini', 'Tailwind CSS'],
    github: 'https://github.com/Klusaketh/rido',
    live: 'https://rido-rentals.vercel.app/',
    image: 'projects/rido.webp',
  },
  {
    title: 'Credit Pre-Screening Engine',
    subtitle: 'Loan application triage',
    badge: '',
    color: '#2f6b4f',
    thumbWord: 'CREDIT',
    cover: 2,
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
    thumbWord: 'CHURN',
    cover: 3,
    problem: '',
    approach:
      'Predicts churn for 7,043 customers and picks the decision threshold that minimizes retention cost instead of using 0.5.',
    result: '',
    myRole: '',
    stack: ['Python', 'scikit-learn', 'pandas'],
    github: 'https://github.com/Klusaketh/Paramkusam_Saketha_Sreevatsa_Logistic_Regression_Assignment_06-10-2026',
    live: '',
    image: '',
  },
  {
    title: 'Quick-Commerce Delivery Intelligence',
    subtitle: 'Delivery operations ML',
    badge: 'Hackathon (team Hack Horizon)',
    color: '#c2410c',
    thumbWord: 'DELIVERY',
    cover: 4,
    problem: '',
    approach: 'An ML model for delivery operations with a Streamlit dashboard for managers.',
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
      '12 OWASP-aligned scanning modules (SQLi, XSS, CSRF and more), a custom MVC framework, confidence scoring and background scanning.',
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
  lead: "I'm a final-year B.Tech Computer Science student at KL University (CGPA 9.14) and a trainee at Calibo AI Academy.",
  body:
    'I work on machine learning and AI-powered applications: an adaptive learning platform with an AI tutor, a live interview practice app, and ML models for credit risk, churn and delivery operations. I like building things end to end, from cleaning the data to deploying the app.',
  tools: ['Python', 'scikit-learn', 'pandas', 'LangChain', 'React', 'FastAPI', 'PostgreSQL', 'Power BI', 'Docker', 'AWS'],
  badge: 'Open to AI/ML and Data roles',
}

export const footer = {
  note: 'Open to AI/ML and Data roles',
}
