// ─────────────────────────────────────────────
// PORTFOLIO DATA — Edit this file to update
// all content across the site in one place.
// ─────────────────────────────────────────────

export const siteConfig = {
  name: 'Aparna',         // REPLACE
  initials: 'AP',                 // REPLACE
  role: 'Aspiring Software Engineer',   // REPLACE
  tagline: 'Building scalable systems and intelligent solutions for real-world impact.', // REPLACE
  status: 'Available for hire',   // REPLACE: e.g. "Open to opportunities" / "Currently employed"
  location: ',Kaithal,Haryana', // REPLACE
  email: 'aparnasaluja22@gmail.com',         // REPLACE
  github: 'https://github.com/xxaparna',     // REPLACE
  linkedin: 'https://www.linkedin.com/in/aparna-saluja-72078528b/', // REPLACE
  twitter: 'https://x.com/saluja_apa75566',    // REPLACE
  resumeUrl: 'https://drive.google.com/file/d/1z7WX5NYuHpC7RLwS5xhYUG6VsSCsbucR/view?usp=sharing',                 // REPLACE: Link to your PDF resume
};

export const typewriterRoles = [
  'Software Engineer',
  'Backend & Distributed Systems Developer',
  'API & System Design Enthusiast',
  'DSA & Problem Solving Expert',
  'AI-Integrated Systems Builder',
];

export const aboutBio = {
  short: "I'm a software engineer focused on building scalable backend systems and real-world solutions.", // REPLACE
  long: "I am a Computer Science student with strong foundations in Data Structures, Algorithms, and Object-Oriented Programming. I build scalable backend systems, REST APIs, and AI-integrated solutions using Java and Python. I enjoy solving complex problems and designing efficient, reliable systems.", // REPLACE
};

export const skills = [
  'Java', 'Python', 'JavaScript', 'TypeScript',
  'Node.js', 'React', 'SQL', 'MongoDB',
  'REST APIs', 'Microservices', 'System Design', 'DSA',
  'Docker', 'AWS', 'Git', 'CI/CD'
];// REPLACE with your actual skills

export const skillGroups = [
  {
    category: 'Frontend',
    items: [
      { name: 'React / Next.js', active: true },
      { name: 'TypeScript', active: true },
      { name: 'CSS / Tailwind', active: true },
      { name: 'Vue.js', active: false },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js / Express', active: true },
      { name: 'Python / FastAPI', active: true },
      { name: 'REST APIs', active: true },
      { name: 'Microservices', active: true },
    ],
  },
  {
    category: 'Data & Cloud',
    items: [
      { name: 'PostgreSQL', active: true },
      { name: 'MongoDB', active: true },
      { name: 'AWS', active: true },
      { name: 'Docker / K8s', active: false },
      { name: 'SQL (PostgreSQL/MySQL)', active: true },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git / GitHub', active: true },
      { name: 'CI/CD Pipelines', active: true },
      { name: 'Figma', active: true },
      { name: 'Linux / Shell', active: false },
    ],
  },
]; // REPLACE with your actual skill groups

export const projects = [
  {
  id: 1,
  num: '01 / 03',
  title: 'AI Sign Language Video Extension',
  description: 'Built an AI-powered backend system using FastAPI and TensorFlow to convert speech into sign language, enabling accessibility for deaf users.',
  tech: ['Python', 'FastAPI', 'TensorFlow'],
  link: 'https://github.com/xxaparna/Sign_language_Accessibilty_Final',
},
{
  id: 2,
  num: '02 / 03',
  title: 'MediConnect',
  description: 'Developed a full-stack healthcare platform with secure role-based access, improving system workflows and user experience.',
  tech: ['Node.js', 'Express', 'MongoDB', 'React'],
  link: 'https://github.com/xxaparna/mediconnect',
},
{
  id: 3,
  num: '03 / 03',
  title: 'AutoCoach',
  description: 'Built an AI assistant using RAG and Gemini API to provide resume analysis and personalized study recommendations.',
  tech: ['Python', 'RAG', 'LLM'],
  link: 'https://github.com/xxaparna/autocoach',
}
]; // REPLACE all project data

export const achievements = [
  { year: '2024', title: '1st Prize — Code and Connect (GDSC)', badge: 'Hackathon' },
  { year: '2023', title: 'Best UI/UX Award — ACM Event', badge: 'Award' },
  { year: '2023', title: 'Technical Blog Winner — TechHacks 4.0', badge: 'Achievement' },
  { year: '2024', title: '5-Star Coder — HackerRank', badge: 'Coding' },
]; // REPLACE with your real achievements

export const blogPosts = [
  {
    id: 1,
    tag: 'Deep Dive',
    date: '2025',
    title: 'Understanding Distributed Systems Basics',
    excerpt: 'Explored key concepts like scalability, consistency, and fault tolerance while building backend systems.',
    link: '#',
  },
  {
    id: 2,
    tag: 'Learning',
    date: '2025',
    title: 'Building Scalable REST APIs with Node.js',
    excerpt: 'Learned how to design efficient APIs with proper routing, middleware, and performance optimization.',
    link: '#',
  },
  {
    id: 3,
    tag: 'AI/ML',
    date: '2025',
    title: 'Introduction to RAG and LLM Applications',
    excerpt: 'Implemented Retrieval-Augmented Generation to build intelligent applications using modern AI models.',
    link: '#',
  },
];