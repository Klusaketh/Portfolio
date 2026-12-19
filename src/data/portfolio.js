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
 * summary appears first in the dialog. details contains short [heading, text] pairs.
 */
export const projects = [
  {
    title: 'LuminaLearn AI',
    subtitle: 'Adaptive learning',
    color: '#ff7a1a',
    thumbWord: 'LuminaLearn AI',
    cover: 0,
    summary: 'LuminaLearn helps students solve coding problems through guided questions. They can ask for help by voice or text and run Python code in the browser.',
    details: [
      ['A tutoring example', 'If a countdown function keeps calling itself, the tutor asks what should happen at zero and whether the code ever reaches it.'],
      ['My role', 'I led a team of four and built the AI tutor and student dashboard. The dashboard tracks progress by topic after each quiz.'],
    ],
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'Gemini', 'Docker'],
    github: 'https://github.com/Klusaketh/luminalearn',
    live: '',
    image: '',
  },
  {
    title: 'PrepWise AI',
    subtitle: 'Interview practice',
    color: '#e11d2e',
    thumbWord: 'PrepWise AI',
    cover: 1,
    summary: 'PrepWise lets candidates practise mock interviews across nine tracks. They can speak or type an answer and see exactly what they missed.',
    details: [
      ['Feedback', 'The report highlights missing technical concepts. For behavioural answers, it checks for a clear situation, task, action and result.'],
      ['Follow-up practice', 'Candidates can compare their answers with examples. PrepWise schedules weak answers and bookmarked questions for review.'],
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express'],
    github: 'https://github.com/Klusaketh/PREPWISE-AI-INTERVIEW-PRACTICE-PLATFORM',
    live: 'https://prepwise-ai-xuh9.onrender.com',
    image: '',
  },
  {
    title: 'RIDO',
    subtitle: 'Vehicle rental management',
    color: '#4f46e5',
    thumbWord: 'RIDO',
    cover: 2,
    summary: 'RIDO helps rental staff find an available vehicle, book it for a customer and manage the rental through payment and return.',
    details: [
      ['Availability', 'The dashboard checks bookings and maintenance dates before showing a vehicle as available. Staff can review suggested vehicles and prices.'],
      ['Preventing double bookings', 'If two staff members try to reserve the same vehicle for overlapping dates, PostgreSQL blocks the second booking.'],
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Gemini', 'Tailwind CSS'],
    github: 'https://github.com/Klusaketh/RIDO',
    live: 'https://rido-rentals.vercel.app/',
    image: 'projects/rido.webp',
  },
  {
    title: 'Credit Pre-Screening Engine',
    subtitle: 'Loan application review',
    color: '#2f6b4f',
    thumbWord: 'Credit Screening',
    cover: 3,
    summary: 'This tool helps loan analysts prioritise applications for review based on credit scores and the ability to repay.',
    details: [
      ['How it works', 'The engine combines a logistic regression model trained on 12,000 applications with a credit score check. It also compares fixed monthly payments with income.'],
      ['Review and fairness', 'I tested how the cutoff changed which applications the tool flagged for review. I also compared outcomes across gender groups.'],
    ],
    stack: ['Python', 'scikit-learn', 'pandas'],
    github: '',
    live: '',
    image: '',
  },
  {
    title: 'Telecom Churn & Threshold Optimization',
    subtitle: 'Customer retention',
    color: '#4f9be8',
    thumbWord: 'Telecom Churn',
    metric: '0.43',
    summary: 'The model predicts which customers are likely to leave a telecom provider and helps the team target retention offers.',
    details: [
      ['Finding the cutoff', 'I trained a random forest on 7,043 customer records and tested 99 cutoffs to balance the cost of offers against the cost of losing customers.'],
      ['Test results', 'Lowering the cutoff from 0.50 to 0.43 cut the estimated cost by $1,800 on the test data, from $125,650 to $123,850.'],
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'Matplotlib'],
    github: 'https://github.com/Klusaketh/Paramkusam_Saketha_Sreevatsa_Logistic_Regression_Assignment_06-10-2026',
    live: '',
    image: '',
    notebook: 'logisticregression.ipynb',
  },
  {
    title: 'Quick-Commerce Delivery Intelligence',
    subtitle: 'Hack Horizon · Delivery operations',
    color: '#c2410c',
    thumbWord: 'Delivery Intelligence',
    cover: 4,
    summary: 'Our hackathon team built a dashboard that lets operations managers review delivery predictions for quick-commerce orders.',
    details: [
      ['From model to dashboard', 'A Python model generates predictions with scikit-learn. Streamlit displays them in a browser so managers can review the results without running Python themselves.'],
    ],
    stack: ['Python', 'scikit-learn', 'Streamlit'],
    github: '',
    live: '',
    image: '',
  },
  {
    title: 'NETRUNNER',
    subtitle: 'Web security',
    color: '#334155',
    thumbWord: 'NETRUNNER',
    cover: 5,
    summary: 'NETRUNNER helps developers review potential security issues in their web applications. It runs 12 checks based on OWASP guidance in the background.',
    details: [
      ['Reviewing findings', 'A confidence score shows how strongly the evidence supports each finding. Developers can use it to prioritise issues for manual verification.'],
    ],
    stack: ['PHP 8', 'MySQL'],
    github: '',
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
