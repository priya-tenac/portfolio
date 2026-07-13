// Central content source — every section pulls from here.
// Keeping copy and data separate from components makes the site easy to update.

export const profile = {
  name: "Priya Chauhan",
  role: "Software Development Engineer",
  affiliation: "Dual Degree Student, NIT Hamirpur",
  tagline:
    "Building scalable web applications, AI-powered products, and solving complex problems.",
  email: "22dcs015@nith.ac.in",
  phone: "+91-6307617897",
  location: "Hamirpur, Himachal Pradesh, India",
  resumeUrl: "/Priya_Chauhan_Resume.pdf",
  socials: {
    github: "https://github.com/priya-tenac",
    linkedin: "https://www.linkedin.com/in/priya-chauhan-b7981726b/",
    leetcode: "https://leetcode.com/u/chauhanpriya6307/",
    gfg: "https://www.geeksforgeeks.org/profile/chauhanpredgj",
  },
};

export const aboutStats = [
  { label: "CGPA", value: "8.04", suffix: "/10" },
  { label: "JEE Main Percentile", value: "98", suffix: "+" },
  { label: "DSA Problems Solved", value: "800", suffix: "+" },
];

export const aboutParagraphs = [
  "I'm a Software Development Engineer passionate about full-stack development, artificial intelligence, and scalable backend systems.",
  "Currently pursuing a Dual Degree in Computer Science at NIT Hamirpur, I enjoy turning ambiguous problems into clean, working software.",
  "Outside of coursework, I solve DSA problems, ship AI-powered applications, and contribute to open-source projects that real people use.",
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { category: "Languages", items: ["Python","C","C++", "JavaScript"] },
  { category: "Frontend", items: ["React", "Next.js", "Redux", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js"] },
  { category: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code"] },
  {
    category: "Concepts",
    items: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineering Intern",
    org: "Cantiliever",
    period: "Aug 2025 – Sept 2025",
    points: [
      "Developed interactive React applications with authentication and CRUD operations for responsive, dynamic UIs.",
      "Built RESTful APIs using Node.js and Express.js, focused on scalable backend logic and optimized performance.",
      "Used MongoDB for real-time database management, enabling fast retrieval and seamless data updates.",
    ],
  },
];

export const openSource = {
  program: "GirlScript Summer of Code 2024",
  org: "Chrome Gaming Organization",
  period: "May 2024 – Jul 2024",
  sourceUrl: "https://github.com/ChromeGaming/Community-Page/tree/main",
  points: [
    "Improved the event registration workflow — an estimated 80% increase in participation through optimized user flows.",
    "Built real-time chatrooms using Socket.io for seamless user communication and collaboration.",
    "Integrated a live event calendar to improve visibility, scheduling, and overall user experience.",
  ],
  badges: ["Open Source Contributor", "GSSoC 2024", "Socket.io", "Community Impact"],
};

export type Project = {
  title: string;
  period: string;
  description: string;
  tech: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "AI Study Buddy",
    period: "Dec 2025 – Jan 2026",
    description:
      "An AI-powered learning assistant delivering real-time summarization, contextual Q&A, and concept explanations.",
    tech: ["Next.js", "React", "Tailwind CSS", "LLM APIs"],
    features: [
      "AI summarization",
      "Question answering",
      "Concept explanation",
      "Responsive UI",
    ],
    githubUrl: "https://github.com/priya-tenac/Ai-Study_Buddy",
  },
  {
    title: "Blog App",
    period: "Aug 2025 – Sep 2025",
    description:
      "A full-stack blog platform with an admin dashboard, JWT auth, comment moderation, and AI content generation.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind", "JWT", "Gemini API"],
    features: [
      "Admin dashboard",
      "Full CRUD",
      "JWT authentication",
      "AI blog generator",
      "Comment moderation",
    ],
    githubUrl: "https://github.com/priya-tenac/Quick_blog",
  },
  {
    title: "InterviewHub",
    period: "2026",
    description:
      "An interview preparation platform focused on structured practice, learning flow, and a polished experience for technical interview prep.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    features: [
      "Structured interview prep",
      "Practice-focused experience",
      "Responsive UI",
    ],
    githubUrl: "https://github.com/priya-tenac/InterviewHub-",
  },
  {
    title: "Real Estate House Price Prediction",
    period: "2026",
    description:
      "A machine learning project focused on predicting house prices using data-driven models and predictive analytics.",
    tech: ["Python", "Machine Learning", "Scikit-learn"],
    features: [
      "Price prediction model",
      "Data preprocessing",
      "Regression-based analysis",
    ],
    githubUrl: "https://github.com/priya-tenac/Real_State_House_Price_Predication",
  },
  {
    title: "AI-Powered Potato Leaf Disease Detection",
    period: "2026",
    description:
      "A deep learning solution for detecting and classifying potato leaf diseases from images with high accuracy.",
    tech: ["Python", "TensorFlow", "Deep Learning"],
    features: [
      "Image classification",
      "Disease detection",
      "Deep learning pipeline",
    ],
    githubUrl: "https://github.com/priya-tenac/AI-Powered-Potato-Leaf-Disease-Detection-and-Classification-Using-Deep-Learning",
  },
  {
    title: "CODE REVIEW",
    period: "2026",
    description:
      "A project centered around code review workflows and collaborative software quality improvement.",
    tech: ["React", "Node.js", "MongoDB"],
    features: [
      "Review workflow",
      "Collaboration focused",
      "Software quality support",
    ],
    githubUrl: "https://github.com/priya-tenac/CODE-REVIEW",
  },
];

export const achievementHighlights = [
  "Amazon ML School 2026 Shortlisted",
];

export const codingProfiles = [
  { name: "GitHub", url: profile.socials.github, handle: "priya-tenac" },
  { name: "LinkedIn", url: profile.socials.linkedin, handle: "priya-chauhan" },
  { name: "LeetCode", url: profile.socials.leetcode, handle: "chauhanpriya6307" },
  { name: "GeeksforGeeks", url: profile.socials.gfg, handle: "chauhanpredgj" },
];

// A snippet used in the hero's signature "terminal" panel — reflects her
// actual DSA / backend focus rather than a generic decorative code block.
export const heroSnippetLines = [
  "const engineer = {",
  '  name: "Priya Chauhan",',
  '  focus: ["Full-Stack", "AI", "DSA"],',
  "  solved: 500,",
  "  status: () => 'shipping',",
  "};",
];
