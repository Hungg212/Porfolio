export type Project = {
  title: string;
  technologies: string[];
  description: string;
  githubUrl: string;
  demoUrl?: string;
  highlights?: string[];
};

export const profile = {
  name: "Nguyễn Lê Hưng",
  nativeName: "Nguyễn Lê Hưng",
  role: "Software Developer",
  shortRole: "Backend-focused Software Developer",
  location: "Da Nang, Vietnam",
  phone: "(+84) 398 669 212",
  email: "lohungnguyen223@gmail.com",
  address: "32 Ngo Gia Tu, Hai Chau Ward, Da Nang",
  githubLabel: "Hungg212",
  githubUrl: "https://github.com/Hungg212",
  linkedInLabel: "lehungnguyen223",
  linkedInUrl: "https://www.linkedin.com/in/lehungnguyen223",
};

export const heroStats = [
  { value: "2025", label: "Internship at Lisod" },
  { value: "3", label: "Featured projects" },
  { value: "B1", label: "English level" },
];

export const aboutLines: string[] = [
  "Information Technology student with a strong focus on backend development, API design, and data processing.",
  "I enjoy building practical systems with clean code, clear architecture, and reliable error handling while steadily growing toward Microservices, Cloud-native, and DevOps.",
];

export const summaryPoints: string[] = [
  "Backend-oriented developer with hands-on experience in Node.js, MongoDB, RESTful APIs, and Docker.",
  "Comfortable working with Java, Python, Express.js, Django, and SQL-based databases.",
  "Interested in scalable backend services, system integration, and production-ready engineering practices.",
];

export const experience = {
  title: "Backend Developer Intern",
  company: "Lisod Vietnam Co., Ltd",
  period: "06/2025 - 07/2025",
  bullets: [
    "Participated in developing and maintaining backend features for enterprise web systems.",
    "Assisted in building APIs for data processing between frontend and backend services.",
    "Worked with databases to store, query, and optimize data based on business requirements.",
    "Performed debugging, error handling, and data flow testing during feature development.",
    "Collaborated with the team to complete features on schedule and according to coding standards.",
  ],
};

export const projects: Project[] = [
  {
    title: "E-Commerce Web Application",
    technologies: ["Node.js", "Express.js", "MongoDB", "Razorpay", "bcrypt"],
    description:
      "Built the backend for an e-commerce platform with authentication, shopping cart, order processing, and online payment integration.",
    githubUrl: "https://github.com/Hungg212",
    highlights: [
      "Designed RESTful APIs for user management, login/register, shopping cart, and orders.",
      "Integrated Razorpay payment flow and encrypted passwords with bcrypt.",
      "Applied validation, layered structure, and error handling for maintainable backend code.",
    ],
  },
  {
    title: "Django Sales Website",
    technologies: ["Python", "Django", "SQLite", "MySQL"],
    description:
      "Developed a sales website using Django with product listing, detail pages, add-to-cart flow, and order management.",
    githubUrl: "https://github.com/Hungg212",
    highlights: [
      "Implemented backend logic, routing, template rendering, and database connectivity.",
      "Built practical CRUD features around products and customer ordering flows.",
      "Strengthened understanding of Django application structure and backend fundamentals.",
    ],
  },
  {
    title: "Dockerized Fullstack System",
    technologies: ["React", "Node.js", "MongoDB", "Docker"],
    description:
      "Dockerized a multi-component fullstack system including frontend, backend, and database services.",
    githubUrl: "https://github.com/Hungg212",
    highlights: [
      "Containerized services for consistent local development and deployment setup.",
      "Improved understanding of service communication in a multi-service architecture.",
      "Practiced system organization, environment configuration, and deployment workflow.",
    ],
  },
];

export const skills: string[] = [
  "JavaScript",
  "Python",
  "Java",
  "Node.js",
  "Express.js",
  "Django",
  "RESTful API",
  "MongoDB",
  "MySQL",
  "SQL",
  "JWT",
  "Docker",
  "Git",
  "GitHub",
  "Postman",
];

export const skillGroups: Array<{ title: string; items: string[] }> = [
  {
    title: "Programming",
    items: ["JavaScript", "Python", "Java"],
  },
  {
    title: "Backend & API",
    items: ["Node.js", "Express.js", "Django", "RESTful API", "JWT", "Error Handling"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "SQL", "Schema Design", "Data Querying"],
  },
  {
    title: "Tools",
    items: ["Docker", "Git", "GitHub", "Postman", "VS Code"],
  },
];

export const strengths: string[] = [
  "Able to build and deploy backend services and APIs for web applications.",
  "Hands-on with Node.js, Python, MongoDB, and SQL/NoSQL databases.",
  "Strong focus on clean code, modular structure, and reliable debugging.",
  "Interested in Docker, Git/GitHub workflows, and backend architecture.",
];

export const education = {
  school: "Dong A University",
  degree: "Bachelor of Information Technology",
  period: "2023 - 2027",
  ranking: "Academic ranking: Good",
  focus: "Specialization focus: Backend Development / Software Engineering",
  english: "English level: B1",
};

export const interests: string[] = [
  "Backend Development",
  "System Design",
  "API Integration",
  "Cloud-native",
  "DevOps Practices",
  "Problem Solving",
];

export const contact = {
  email: profile.email,
  phone: profile.phone,
  address: profile.address,
  githubUrl: profile.githubUrl,
  githubLabel: profile.githubLabel,
  linkedInUrl: profile.linkedInUrl,
  linkedInLabel: profile.linkedInLabel,
};

