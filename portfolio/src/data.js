// ── Portfolio Data ── //
// Edit this file to personalise your portfolio

export const PERSONAL = {
  name: 'Sachin M',
  firstName: 'Sachin',
  lastName: 'M',
  initials: 'SM',
  title: 'Full Stack MERN Developer | AI & Machine Learning Enthusiast',
  tagline:
    'Building intelligent systems that bridge the gap between cutting-edge AI research and production-ready applications.',
  email: 'sachinsachii783@gmail.com',
  linkedin: 'https://linkedin.com/in/sachin-m-8a7224256',
  github: 'https://github.com/Sachinm783',
  status: 'Available for Opportunities',
}

export const ABOUT = {
  paragraphs: [
    "I'm a <cyan>Final-Year MCA student</cyan> specialising in Artificial Intelligence & Data Science, passionate about creating systems that think, learn, and adapt.",
    'My work spans the full spectrum — from training deep learning models for computer vision tasks to architecting scalable MERN stack applications that serve real-world users.',
    "I'm particularly drawn to the intersection of <purple>Generative AI</purple>, OCR systems, and intelligent web interfaces — places where research meets practical impact.",
  ],
  stats: [
    { num: '3+', label: 'AI Projects' },
    { num: '3+', label: 'Tech Stacks' },
    { num: '1', label: 'Internship' },
  ],
}

export const SKILLS = [
  {
    category: 'Programming',
    icon: '{ }',
    items: [
      { name: 'Python', pct: 82 },
      { name: 'JavaScript', pct: 85 },
    ],
  },
  {
    category: 'AI / ML',
    icon: 'AI',
    items: [
      { name: 'Machine Learning', pct: 88 },
      { name: 'Deep Learning', pct: 82 },
      { name: 'Computer Vision / OpenCV', pct: 85 },
    ],
  },
  {
    category: 'Web Dev',
    icon: 'WB',
    items: [
      { name: 'React', pct: 83 },
      { name: 'Node.js / Express', pct: 80 },
      { name: 'MongoDB', pct: 78 },
    ],
  },
  {
    category: 'Tools',
    icon: '⚙',
    items: [
      { name: 'Git / GitHub', pct: 90 },
      { name: 'VS Code', pct: 95 },
    ],
  },
]

export const PROJECTS = [
  {
    category: 'COMPUTER VISION',
    accentColor: '#00f5ff',
    title: 'AI Traffic Light Optimization using Computer Vision',
    description:
      'An intelligent traffic management system that uses CNN-based vehicle detection and real-time OpenCV processing to dynamically optimize signal timings, reducing average wait times significantly.',
    tech: ['Python', 'CNN', 'OpenCV', 'Deep Learning'],
    github: '#',
  },
  {
    category: 'GENERATIVE AI',
    accentColor: '#bf00ff',
    title: 'Generative AI for Synthetic Document Creation for Low-Resource OCR',
    description:
      'A generative pipeline that synthesises realistic document images to augment training data for OCR systems in low-resource language settings, achieving measurable accuracy improvements.',
    tech: ['Python', 'Deep Learning', 'GANs', 'OCR'],
    github: '#',
  },
  {
    category: 'FULL STACK',
    accentColor: '#ff6b00',
    title: 'E-commerce website',
    description:
      'Production-grade web applications built with the MERN stack featuring real-time data, JWT authentication, RESTful APIs, and responsive React frontends deployed to cloud infrastructure.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Sachinm783/E-commerce',
  },
  {
    category: 'FULL STACK',
    accentColor: '#ff6b00',
    title: 'Task Management',
    description:
      'Production-grade web applications built with the MERN stack featuring real-time data, JWT authentication, RESTful APIs, and responsive React frontends deployed to cloud infrastructure.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Sachinm783/Task-Management',
  },
  {
    category: 'FULL STACK',
    accentColor: '#ff6b00',
    title: 'Book Management',
    description:
      'Production-grade web applications built with the MERN stack featuring real-time data, JWT authentication, RESTful APIs, and responsive React frontends deployed to cloud infrastructure.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Sachinm783/Book-Management',
  },
]

export const EXPERIENCE = [
  {
    //date: '2024 — 2024',
    role: 'Frontend Developer Intern',
    company: 'WIN Research Center',
    description:
      'Collaborated on the "Color Fuse" project, developing interactive UI components and implementing responsive design patterns. Worked with React to build modular, reusable components while maintaining high code quality and performance standards. Gained hands-on experience in agile development workflows and cross-team collaboration.',
    tech: ['React', 'JavaScript', 'CSS', 'Git'],
    highlight: 'Color Fuse',
  },
]

export const RESEARCH = [
  {
    icon: '🤖',
    title: 'Generative AI & Synthetic Data Pipelines',
    description:
      'Exploring the use of diffusion models and GANs to generate high-fidelity synthetic document images for training data augmentation in data-scarce environments.',
  },
  {
    icon: '📄',
    title: 'Low-Resource OCR Systems',
    description:
      'Investigating how synthetic document generation can improve optical character recognition accuracy for Indic and low-resource scripts with limited real-world training samples.',
  },
  {
    icon: '👁',
    title: 'Computer Vision for Smart Infrastructure',
    description:
      'Research into real-time vehicle detection, density estimation, and adaptive control systems using convolutional neural networks applied to traffic management scenarios.',
  },
]

export const LOADING_LINES = [
  { text: 'Initializing Developer Portfolio...', color: 'var(--cyan)' },
  { text: 'Loading MERN Stack Modules...', color: 'var(--green)' },
  { text: 'Activating Artificial Intelligence Systems...', color: 'var(--cyan)' },
  { text: 'Importing Machine Learning Libraries...', color: 'var(--green)' },
  { text: 'Loading Computer Vision Engine...', color: 'var(--cyan)' },
  { text: 'Preparing User Interface...', color: 'var(--green)' },
  { text: '[ALL SYSTEMS ONLINE] Launching Portfolio...', color: 'var(--orange)' },
]
