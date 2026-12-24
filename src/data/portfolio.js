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
}

export const profile = {
  name: 'Paramkusam Saketha Sreevatsa',
  displayName: 'Saketh',
  headline: 'Aspiring AI/ML Engineer | B.Tech CSE, KL University',
  // Your photo with the background removed. While this is a placeholder, public/me.svg is shown instead.
  photo: 'photo/saketh.webp',
  // Same photo in colour, same size and crop. It shows through where the visitor moves the pointer.
  photoColor: 'photo/saketh-color.webp',
  resumePdf: 'resume/Saketh-Resume.pdf',
  timeZone: 'Asia/Kolkata',
}

export const hero = {
  tag: 'Final-year CSE student',
  greeting: "Hi, I'm Saketh.",
  lead: 'I am an aspiring',
  // One calendar page each. Keep them short enough for a phone.
  roles: ['AI/ML Engineer', 'Data Scientist', 'GenAI Developer', 'Web Developer'],
  strip: ['Open to AI/ML and Data roles', 'KL University, Vijayawada'],
}

export const contact = {
  email: 'saketh.paramkusam5@outlook.com',
  phone: '+91 87909 94241',
  linkedin: 'https://www.linkedin.com/in/paramkusamsakethasreevatsa',
  github: 'https://github.com/Klusaketh',
}

export const sections = {
  work: { id: 'work', title: 'Open a door, see my work' },
  story: { id: 'story', nav: 'My story', title: "Let's go back in time." },
  contact: { id: 'contact', nav: 'Contact' },
}

/**
 * The doors. Each one opens a room (its own page) with the projects whose room matches the id.
 * plate: two short lines on the brass sign. color: the door. points: shown beside the door on hover.
 */
export const rooms = [
  {
    id: 'ai-products',
    nav: 'AI Products',
    plate: ['AI', 'Builder'],
    color: '#2767a8',
    kicker: 'Tutors and interview practice',
    points: ['Tutoring with RAG', 'Voice and text input', 'Routing to four tutor specialists', 'Topic mastery tracking', 'Question-level feedback'],
    intro: 'AI tools for students and job seekers. They guide people to the next step and show them what to practise.',
  },
  {
    id: 'machine-learning',
    nav: 'Machine Learning',
    plate: ['ML', 'Engineer'],
    color: '#5b5068',
    kicker: 'Models for business decisions',
    points: ['Credit risk scoring', 'Customer churn prediction', 'Threshold optimization', 'Cost comparison', 'Fairness checks'],
    intro: 'Models that help teams decide. I look at what each wrong prediction costs before choosing a cutoff.',
  },
  {
    id: 'full-stack',
    nav: 'Full Stack',
    plate: ['Web', 'Developer'],
    color: '#83b584',
    kicker: 'From database to dashboard',
    points: ['React and TypeScript', 'FastAPI services', 'PostgreSQL booking rules', 'PHP and MySQL', 'OWASP-aligned checks'],
    intro: 'Web applications built end to end, from the rules in the database to the screen people use.',
  },
  {
    id: 'hackathon',
    nav: 'Hackathon',
    plate: ['Hack', 'Horizon'],
    color: '#c8622c',
    kicker: 'Built with a team',
    points: ['Delivery predictions', 'scikit-learn model', 'Streamlit dashboard'],
    intro: 'A delivery dashboard our team built for operations managers at Hack Horizon.',
  },
]

/**
 * Projects, shown in this order inside each room. room: a door id from above. cover indexes the 2 by 3 artwork atlas, starting at zero.
 * color: the small initial tile on the card.
 * image: screenshot inside /public (e.g. 'projects/luminalearn.webp'), '' to show the cover illustration.
 * summary appears first in the dialog. details contains short [heading, text] pairs.
 */
export const projects = [
  {
    title: 'LuminaLearn AI',
    room: 'ai-products',
    subtitle: 'Adaptive learning',
    color: '#ff7a1a',
    cover: 0,
    summary: 'LuminaLearn helps students solve coding problems through guided questions. They can ask for help by voice or text and run Python code in the browser.',
    problem: 'A complete solution can take the learning out of a coding exercise. Students need a useful next step.',
    flow: [
      ['Next.js', 'Accept a spoken question, text or Python code.'],
      ['FastAPI + RAG', 'Retrieve relevant course material with keyword and vector search, then route the question to one of four tutor specialists.'],
      ['Learning dashboard', 'Update topic mastery after quizzes with Bayesian knowledge tracing.'],
    ],
    details: [
      ['A tutoring example', 'If a countdown function keeps calling itself, the tutor asks what should happen at zero and whether the code ever reaches it.'],
      ['My role', 'I led a team of four and built the AI tutor and student dashboard. The dashboard tracks progress by topic after each quiz.'],
    ],
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'RAG', 'Docker'],
    github: 'https://github.com/Klusaketh/luminalearn',
    live: 'https://luminalearn-saketh.vercel.app/',
    image: 'projects/luminalearn.jpg',
    imageAlt: 'LuminaLearn voice tutor demonstration on the home page',
  },
  {
    title: 'PrepWise AI',
    room: 'ai-products',
    subtitle: 'Interview practice',
    color: '#e11d2e',
    cover: 1,
    summary: 'PrepWise lets candidates practise mock interviews across nine tracks. They can speak or type an answer and see exactly what they missed.',
    problem: 'A single interview score leaves candidates guessing what to practise next.',
    flow: [
      ['React', 'Capture a spoken or typed answer in one of nine tracks.'],
      ['Node.js + Express', 'Check key concepts or answer structure, with optional AI feedback.'],
      ['Revision queue', 'Return question-level feedback and schedule weak answers for practice.'],
    ],
    details: [
      ['Feedback', 'The report highlights missing technical concepts. For behavioural answers, it checks for a clear situation, task, action and result.'],
      ['Follow-up practice', 'Candidates can compare their answers with examples. PrepWise schedules weak answers and bookmarked questions for review.'],
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express'],
    github: 'https://github.com/Klusaketh/PREPWISE-AI-INTERVIEW-PRACTICE-PLATFORM',
    live: 'https://prepwise-ai-xuh9.onrender.com',
    image: 'projects/prepwise.jpg',
    imageAlt: 'PrepWise interview practice home page with a sample frontend interview',
  },
  {
    title: 'RIDO',
    room: 'full-stack',
    subtitle: 'Vehicle rental management',
    color: '#4f46e5',
    cover: 2,
    summary: 'RIDO helps rental staff find an available vehicle, book it for a customer and manage the rental through payment and return.',
    problem: 'A vehicle can appear free while another employee books it or schedules maintenance.',
    flow: [
      ['React + TypeScript', 'Send the vehicle and rental dates selected by staff.'],
      ['FastAPI', 'Check maintenance and existing reservations before confirming.'],
      ['PostgreSQL', 'Enforce non-overlapping reservations even when requests arrive together.'],
    ],
    details: [
      ['Availability', 'The dashboard checks bookings and maintenance dates before showing a vehicle as available. Staff can review suggested vehicles and prices.'],
      ['Preventing double bookings', 'If two staff members try to reserve the same vehicle for overlapping dates, PostgreSQL blocks the second booking.'],
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Tailwind CSS'],
    github: 'https://github.com/Klusaketh/RIDO',
    live: 'https://rido-rentals.vercel.app/',
    image: 'projects/rido.webp',
  },
  {
    title: 'Credit Pre-Screening Engine',
    room: 'machine-learning',
    subtitle: 'Loan application review',
    color: '#2f6b4f',
    cover: 3,
    summary: 'This tool helps loan analysts prioritise applications for review based on credit scores and the ability to repay.',
    problem: 'Analysts need a consistent way to decide which applications deserve a closer look.',
    flow: [
      ['Application data', 'Compare income, fixed payments and credit score.'],
      ['Risk scoring', 'Estimate risk using a model trained on 12,000 applications.'],
      ['Analyst review', 'Use the cutoff to flag applications for human review.'],
    ],
    details: [
      ['How it works', 'The engine combines a model trained on 12,000 applications with a credit score check. It also compares fixed monthly payments with income.'],
      ['Review and fairness', 'I tested how the cutoff changed which applications the tool flagged for review. I also compared outcomes across gender groups.'],
    ],
    stack: ['Python', 'scikit-learn', 'pandas'],
    github: '',
    live: '',
    image: '',
  },
  {
    title: 'Telecom Churn & Threshold Optimization',
    room: 'machine-learning',
    subtitle: 'Customer retention',
    color: '#4f9be8',
    summary: 'The model predicts which customers are likely to leave a telecom provider and helps the team target retention offers.',
    problem: 'Retention offers cost money, but missing a customer who is about to leave can cost more.',
    flow: [
      ['Customer records', 'Encode customer data and separate training and test sets.'],
      ['Random forest', 'Estimate the probability that each customer will leave.'],
      ['Cost comparison', 'Evaluate 99 cutoffs against the cost of incorrect decisions.'],
    ],
    details: [
      ['Finding the cutoff', 'I trained a random forest on 7,043 customer records and tested 99 cutoffs to balance the cost of offers against the cost of losing customers.'],
      ['Test results', 'Lowering the cutoff from 0.50 to 0.43 cut the estimated cost by $1,800 on the test data, from $125,650 to $123,850.'],
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'Matplotlib'],
    github: 'https://github.com/Klusaketh/Paramkusam_Saketha_Sreevatsa_Logistic_Regression_Assignment_06-10-2026',
    live: '',
    image: 'projects/threshold.png',
    imageAlt: 'Notebook chart showing minimum estimated cost at a threshold of 0.43',
    notebook: 'logisticregression.ipynb',
  },
  {
    title: 'Quick-Commerce Delivery Intelligence',
    room: 'hackathon',
    subtitle: 'Hack Horizon · Delivery operations',
    color: '#c2410c',
    cover: 4,
    summary: 'Our hackathon team built a dashboard that lets operations managers review delivery predictions for quick-commerce orders.',
    problem: 'Operations staff need access to model predictions during daily planning.',
    flow: [
      ['Delivery data', 'Use order information as the input for prediction.'],
      ['Python + scikit-learn', 'Generate delivery predictions from the input data.'],
      ['Streamlit', 'Present the predictions in a browser for operations managers.'],
    ],
    details: [
      ['Solution', 'We connected a scikit-learn model to a Streamlit dashboard.'],
      ['Outcome', 'Managers can review predictions in their browser without running Python themselves.'],
    ],
    stack: ['Python', 'scikit-learn', 'Streamlit'],
    github: '',
    live: '',
    image: '',
  },
  {
    title: 'NETRUNNER',
    room: 'full-stack',
    subtitle: 'Web security',
    color: '#334155',
    cover: 5,
    summary: 'NETRUNNER helps developers review potential security issues in their web applications. It runs 12 checks based on OWASP guidance in the background.',
    problem: 'Developers need a way to decide which potential issues merit manual review first.',
    flow: [
      ['PHP application', 'Start a review of an authorised web application.'],
      ['Background processing', 'Organise the results of 12 OWASP-aligned checks.'],
      ['Review', 'Display confidence scores alongside findings for manual verification.'],
    ],
    details: [
      ['Solution', 'Each finding includes a confidence score based on the evidence behind it.'],
      ['Outcome', 'Developers can prioritise the findings that need manual verification.'],
    ],
    stack: ['PHP 8', 'MySQL'],
    github: '',
    live: '',
    image: '',
  },
]

// Shown on the ability card.
export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript'] },
  {
    group: 'AI/ML',
    items: [
      'scikit-learn', 'pandas', 'NumPy', 'Matplotlib', 'EDA', 'Feature Engineering',
      'Random Forest', 'Model Evaluation', 'Threshold Optimization',
    ],
  },
  { group: 'Generative AI', items: ['RAG', 'Hybrid Retrieval', 'Agent Routing'] },
  { group: 'Web', items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Streamlit'] },
  { group: 'Cloud & Tools', items: ['AWS', 'Docker', 'Git', 'GitHub', 'Jupyter', 'Render'] },
  { group: 'Fundamentals', items: ['DSA', 'OOP', 'DBMS', 'OS'] },
]

// Newest first. year is the big number; leave it out for current work and it shows this year.
export const story = [
  {
    when: 'Now',
    title: 'AI and Data Science Trainee',
    org: 'Calibo AI Academy',
    points: [
      'I use Python, SQL and Power BI to explore data, train models and present findings.',
      'Case studies cover telecom, retail, banking and healthcare.',
    ],
  },
  {
    when: 'Final year',
    title: 'Team lead, LuminaLearn AI',
    org: 'Capstone project, KL University',
    points: [
      'I led a team of four to build a tutor that guides students through coding problems one question at a time.',
      'I built the AI tutor and the student dashboard.',
    ],
  },
  {
    year: '2023',
    when: '2023 – 2027',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'KL University, Vijayawada',
    points: ['Where it started. I graduate in 2027.'],
  },
]

export const about = {
  lead: 'I build AI tools that help people learn, practise for interviews and make decisions with data.',
  stats: [
    { value: projects.length, label: 'Projects' },
    { value: 4, label: 'People on the LuminaLearn team' },
    { value: 22, label: 'Subjects in LuminaLearn' },
  ],
}

export const closing = {
  tag: 'Open to AI/ML and Data roles',
  title: ['Hiring for AI/ML or Data?', "Let's talk."],
  text: 'Email is the best way to reach me. My resume and code are here too.',
}
