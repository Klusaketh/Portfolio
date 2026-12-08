/**
 * ALL site content lives in this file. Components only read from here.
 *
 * Placeholders: any value written as [SQUARE_BRACKETS] (or an empty string '')
 * is treated as "not set yet" and the matching button, link, image or line is hidden.
 *
 * Files in /public are referenced WITHOUT a leading slash, e.g. 'projects/luminalearn.webp'
 * or 'resume/Saketh_Resume.pdf'. That keeps them working on Vercel and on GitHub Pages.
 */

export const site = {
  // Used for <title>, meta description and Open Graph tags (injected at build time).
  title: 'Saketh | Aspiring AI/ML Engineer',
  description:
    'Paramkusam Saketha Sreevatsa (Saketh): aspiring AI/ML engineer and B.Tech CSE student at KL University. ML models, AI-powered web apps and data projects.',
  // Full public URL of the deployed site, ending with a slash. Change it if you move to Vercel.
  url: 'https://klusaketh.github.io/Portfolio/',
  ogImage: 'og-image.png',
  themeColor: '#0B0F19',
}

export const profile = {
  name: 'Paramkusam Saketha Sreevatsa',
  displayName: 'Saketh',
  headline: 'Aspiring AI/ML Engineer | B.Tech CSE, KL University',
  tagline:
    'I build ML models and AI-powered web apps, from data analysis in Python to deployed full-stack products.',
  statusChip: 'Open to AI/ML and Data roles',
  photo: '[PHOTO_PATH]', // e.g. 'photo/saketh.webp' (put the file in public/photo/)
  resumePdf: '[RESUME_PDF_PATH]', // e.g. 'resume/Saketh_Resume.pdf' (put the file in public/resume/)
  // Small "model card" under the hero buttons. Only numbers you can back up.
  modelCard: [
    { key: 'degree', value: 'B.Tech CSE' },
    { key: 'cgpa', value: '9.14' },
    { key: 'graduating', value: '2027' },
    { key: 'focus', value: 'AI/ML, Data' },
  ],
}

export const contact = {
  email: '[EMAIL]',
  linkedin: 'https://www.linkedin.com/in/paramkusamsakethasreevatsa',
  github: 'https://github.com/Klusaketh',
}

// Navbar + section headings. "id" is the anchor, "nav" is the navbar text ('' keeps it out of the navbar),
// "label" is the training-log style tag shown above each heading.
export const sections = {
  about: { id: 'about', nav: 'About', label: '// 01 about', title: 'About me' },
  skills: { id: 'skills', nav: 'Skills', label: '// 02 skills', title: 'Skills' },
  projects: { id: 'projects', nav: 'Projects', label: '// 03 featured_projects', title: 'Featured projects' },
  moreWork: { id: 'more-work', nav: '', label: '// 04 more_work', title: 'More work' },
  experience: { id: 'training-log', nav: 'Experience', label: '// 05 training_log', title: 'Training log' },
  education: { id: 'education', nav: 'Education', label: '// 06 education', title: 'Education & certifications' },
  contact: { id: 'contact', nav: 'Contact', label: '// 07 contact', title: "Let's talk" },
}

export const about = {
  text:
    "I'm a final-year B.Tech Computer Science student at KL University (CGPA 9.14) and a trainee at Calibo AI Academy. I work on machine learning and AI-powered applications: an adaptive learning platform with an AI tutor, a live interview practice app, and ML models for credit risk, churn and delivery operations. I like building things end to end, from cleaning the data to deploying the app.",
  facts: [
    { label: 'Studying', value: 'B.Tech CSE, KL University (2023 - 2027)' },
    { label: 'Currently', value: 'Trainee, Calibo AI Academy' },
    { label: 'Focus', value: 'Machine learning, AI apps, data analysis' },
  ],
}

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

/**
 * Featured projects (shown in this order).
 * image: screenshot path inside /public, e.g. 'projects/luminalearn.webp'. Leave '' for the styled placeholder.
 * problem / approach / result / myRole: any of them can be '' and that line is hidden.
 */
export const featuredProjects = [
  {
    title: 'LuminaLearn AI',
    subtitle: 'Adaptive learning platform',
    badge: 'Team Lead (4 members)',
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
    title: 'Credit Pre-Screening Engine',
    subtitle: 'Loan application triage',
    badge: '',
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
    title: 'Quick-Commerce Delivery Intelligence',
    subtitle: 'Delivery operations ML',
    badge: 'Hackathon (team Hack Horizon)',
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
    title: 'Telecom Churn & Threshold Optimization',
    subtitle: 'Cost-aware churn prediction',
    badge: '',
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
    title: 'NETRUNNER',
    subtitle: 'Web vulnerability scanner',
    badge: '',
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

// Compact cards: title + one line + link. "tag" is a short category label ('' hides it).
export const moreWork = [
  {
    title: 'Retail Category Intelligence EDA',
    line: '6 months of sales across 12 stores.',
    tag: 'EDA',
    link: 'https://github.com/Klusaketh/CaliboUseCase_individual_Saketh_Sreevatsa',
  },
  {
    title: 'Hospital Patient Care Data Pipeline',
    line: 'Data engineering case study on hospital patient-care data.',
    tag: 'Data engineering',
    link: 'https://github.com/Klusaketh/hospital_casestudy_dataengineering_PARAMKUSAMSAKETHASREEVATSA',
  },
  {
    title: 'Home Tutor Finder',
    line: '[ONE_LINE]',
    tag: '',
    link: 'https://github.com/Klusaketh/HOMETUTORFINDER',
  },
  {
    title: 'Walmart Sales Forecasting',
    line: 'SARIMA forecasting across 45 stores.',
    tag: 'Forecasting',
    link: '[REPO_URL]',
  },
  {
    title: 'AgriSense AI',
    line: 'Multi-agent crop advisory.',
    tag: 'AI agents',
    link: '[REPO_URL]',
  },
  {
    title: 'CART Decision Tree',
    line: '[ONE_LINE]',
    tag: 'ML',
    link: 'https://github.com/Klusaketh/PARAMKUSAM_SAKETHA_SREEVATSA_03-11-2026_CART_DECISION_TREE',
  },
  {
    title: 'Power BI Sales Dashboard',
    line: '[ONE_LINE]',
    tag: 'BI',
    link: 'https://github.com/Klusaketh/PARAMKUSAMSAKETHASREEVATSA_2026-09-27-_PowerBI_Assignment_Dashboard',
  },
  {
    title: 'EV Adoption Forecasting',
    line: '[ONE_LINE]',
    tag: 'Forecasting',
    link: 'https://github.com/Klusaketh/Edunet',
  },
]

// "Training log" timeline, newest first. Placeholder dates/orgs are hidden.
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

export const contactSection = {
  intro: 'Hiring for an AI/ML or data role, or want to build something together? Reach out through any of these.',
  command: 'contact --saketh',
}

export const footer = {
  status: 'Model status: open to opportunities',
}
