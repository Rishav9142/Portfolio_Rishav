export interface Skill {
  name: string;
  cat: 'languages' | 'backend' | 'ai' | 'databases' | 'cloud' | 'frontend' | 'testing';
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  label: string;
}

export interface Stat {
  num: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  date: string;
  company: string;
  bullets: string[];
}

export interface CardItem {
  index: number;
  title: string;
  tech: string;
  bullets: string[];
  link?: string;
  label?: string;
  repoLink?: string | null;
}

export const RESUME_SUMMARY =
  'Computer Science undergraduate with internship experience in software development and hands-on work building backend and AI-powered applications. Skilled in Java, Spring Boot, Python, and SQL, with experience developing REST APIs, integrating databases, and implementing application workflows. Good understanding of object-oriented programming, data structures and algorithms, database management systems, and software development practices.';

export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'databases', label: 'Databases' },
  { id: 'cloud', label: 'DevOps & Cloud' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'testing', label: 'Testing & Tools' },
];

export const SKILLS: Skill[] = [
  { name: 'Java', cat: 'languages', featured: true },
  { name: 'Python', cat: 'languages', featured: true },
  { name: 'SQL', cat: 'languages', featured: true },
  { name: 'JavaScript', cat: 'languages', featured: false },
  { name: 'TypeScript', cat: 'languages', featured: true },

  { name: 'Spring Boot', cat: 'backend', featured: true },
  { name: 'RESTful APIs', cat: 'backend', featured: true },
  { name: 'Node.js', cat: 'backend', featured: true },
  { name: 'Express.js', cat: 'backend', featured: false },
  { name: 'Microservices', cat: 'backend', featured: false },
  { name: 'Kafka', cat: 'backend', featured: true },

  { name: 'Spring AI', cat: 'ai', featured: true },
  { name: 'RAG', cat: 'ai', featured: true },
  { name: 'LLMs', cat: 'ai', featured: false },
  { name: 'LangChain', cat: 'ai', featured: true },
  { name: 'LangGraph', cat: 'ai', featured: true },
  { name: 'Deepeval', cat: 'ai', featured: false },
  { name: 'Agentic AI', cat: 'ai', featured: false },

  { name: 'MySQL', cat: 'databases', featured: false },
  { name: 'PostgreSQL', cat: 'databases', featured: true },
  { name: 'MongoDB', cat: 'databases', featured: false },
  { name: 'Redis', cat: 'databases', featured: false },

  { name: 'AWS (S3, Lambda)', cat: 'cloud', featured: false },
  { name: 'Git', cat: 'cloud', featured: false },
  { name: 'GitHub', cat: 'cloud', featured: false },
  { name: 'CI/CD', cat: 'cloud', featured: true },
  { name: 'Docker', cat: 'cloud', featured: true },
  { name: 'Kubernetes', cat: 'cloud', featured: false },

  { name: 'React.js', cat: 'frontend', featured: true },
  { name: 'Next.js', cat: 'frontend', featured: false },
  { name: 'HTML', cat: 'frontend', featured: false },
  { name: 'Tailwind CSS', cat: 'frontend', featured: false },

  { name: 'JUnit 5', cat: 'testing', featured: false },
  { name: 'GitHub Actions', cat: 'testing', featured: false },
  { name: 'Jenkins', cat: 'testing', featured: false },
  { name: 'Postman', cat: 'testing', featured: false },
];

export const STATS: Stat[] = [
  { num: '200+', label: 'DSA Problems Solved' },
  { num: '20%', label: 'Page-Load Time Cut' },
  { num: '87.5%', label: 'Agent Eval Pass Rate' },
];

export interface EducationInfo {
  period: string;
  school: string;
  degree: string;
  location?: string;
  gpa?: number;
  gpaScale?: string;
  coursework: string[];
}

export const EDUCATION_DATA: EducationInfo = {
  period: '[EXPECTED 2027]',
  school: 'Sikkim Manipal Institute of Technology',
  degree: 'Bachelor of Technology in Computer Science',
  location: 'Sikkim, India',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Operating Systems',
    'Database Management Systems',
    'Computer Networks',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Development Engineer Intern',
    date: 'Jun 2026 — Aug 2026',
    company: 'ByteWave Technology · Ahmedabad, India',
    bullets: [
      'Developed and optimized React.js components and Node.js application features, improving frontend performance and contributing to a 20% reduction in page-load time.',
      'Integrated RESTful APIs using JSON-based data exchange and HTTP status codes, debugging API errors and troubleshooting frontend-backend integration issues to improve application reliability.',
      'Built reusable, responsive UI components using React.js and Tailwind CSS, implemented error handling, and supported CI/CD workflows to improve code maintainability and streamline application releases.',
    ],
  },
];

export const PROJECTS: CardItem[] = [
  {
    index: 1,
    title: 'AI Powered Code Assistant for GitHub Repositories',
    tech: 'JAVA 21 // SPRING BOOT // SPRING AI // POSTGRESQL // OPENAI API // NEXT.JS // TYPESCRIPT',
    bullets: [
      'Built a RAG-based application that lets developers ask questions about GitHub repositories, retrieving relevant code chunks through pgvector similarity search to ground LLM responses and providing source file references for verification.',
      'Developed an asynchronous indexing pipeline using the GitHub REST API, token-based chunking, embeddings, and pgvector for semantic search, indexing a 29-file repository into 97 chunks with progress tracking.',
      'Implemented GitHub OAuth 2.0 authentication, encrypted token storage, and repository-level access control, with JUnit 5 and Mockito tests validating core backend logic.',
    ],
    link: 'https://github.com/Rishav9142/devPilot', 
    label: 'VIEW ON GITHUB',
  },
  {
    index: 2,
    title: 'URL Shortener & Link Analytics Platform',
    tech: 'REACT // TYPESCRIPT // NODE.JS // EXPRESS.JS // POSTGRESQL // DRIZZLE ORM // FIREBASE',
    bullets: [
      'Developed a URL shortening platform with custom aliases, configurable link expiration, and a dashboard for creating, managing, and organizing shortened URLs through a responsive interface.',
      'Implemented secure Firebase authentication with Google sign-in and guest access, integrating backend token verification and authenticated REST APIs.',
      'Integrated PostgreSQL with Drizzle ORM for persistent URL storage, implementing alias-conflict validation and error handling to prevent duplicate short links and handle invalid URL creation requests reliably.',
    ],
    link: 'https://github.com/Rishav9142/ShortIQ', 
    label: 'VIEW ON GITHUB',
  },
  {
    index: 3,
    title: 'Customer Support Agent Evaluation Platform',
    tech: 'PYTHON // LANGCHAIN // LANGGRAPH // DEEPEVAL // GROQ // PYDANTIC',
    bullets: [
      'Developed a customer-support refund agent handling customer verification, purchase-history retrieval, refund eligibility checks, partial refund calculations, and simulated ticket creation.',
      'Built an automated evaluation pipeline with 8 golden test scenarios and 7 metrics to assess task completion, tool selection, argument correctness, plan adherence, and response quality.',
      'Recorded 0.92 task-completion, 0.97 step-efficiency, and 0.88 plan-adherence scores, with an 87.5% overall evaluation pass rate.',
    ],
    link: 'https://github.com/Rishav9142/Langchain_Agent_Evaluation_System', 
    label: 'VIEW ON GITHUB',
  },
];

export const ACHIEVEMENTS: CardItem[] = [
  {
    index: 1,
    title: 'Coding Portfolio',
    tech: 'LEETCODE // GEEKSFORGEEKS // HACKERRANK',
    bullets: [
      'Solved 200+ DSA problems across platforms like LeetCode, GeeksForGeeks and HackerRank.',
    ],
  },
  {
    index: 2,
    title: 'Dell Devopia Hackathon',
    tech: 'SEMIFINALIST // 100+ TEAMS // AI EVENT MANAGEMENT',
    bullets: [
      'Semifinalist among 100+ teams, built an AI-assisted event management prototype.',
    ],
  },
  {
    index: 3,
    title: 'Meta Back-End Developer Professional Certificate',
    tech: 'META // COURSERA // PYTHON // DJANGO // REST APIS // GIT',
    bullets: [
      'Completed coursework covering Python, Django, REST APIs, Git, and relational databases.',
    ],
  },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/rishav9142',
  linkedin: 'https://linkedin.com/in/rishav9142',
  email: 'mailto:rishavsharma6811@gmail.com',
  rawEmail: 'rishavsharma6811@gmail.com',
  phone: '+91 8797001988',
  resume: '/assets/Rishav_Kumar_Resume.pdf',
};
