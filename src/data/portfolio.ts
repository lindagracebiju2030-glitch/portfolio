export interface SkillItem {
  name: string;
  level: number; // 0 - 100 (editable)
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "globe" | "wrench" | "sparkles";
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  accent: "violet" | "indigo" | "sky";
  tag: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category:
    | "Technical Certification"
    | "Workshop"
    | "Hackathon"
    | "Academic Achievement"
    | "Online Course"
    | "Participation";
  issuer: string;
  date: string;
  description: string;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  icon: "cpu" | "code" | "lightbulb" | "book" | "rocket" | "trending";
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Linda Grace Biju",
    shortName: "Linda",
    initials: "LGB",
    roleSubtitle:
      "B.Tech Computer Science Student | Aspiring Software Developer | Tech Enthusiast",
    heroIntro:
      "Exploring the world of technology, turning ideas into reality, and continuously learning to build meaningful digital experiences.",
    aboutBio: [
      "I'm Linda Grace Biju, a Computer Science and Engineering student at Amal Jyothi College of Engineering, Kerala. I am passionate about technology, programming, and exploring innovative solutions to real-world problems.",
      "I enjoy learning new technologies, improving my problem-solving abilities, and developing my technical and creative skills. My goal is to grow as a computer science professional while creating impactful projects and meaningful experiences.",
    ],
    location: "Kerala, India",
    institution: "Amal Jyothi College of Engineering",
    email: "lindagracebiju@example.com", // Replace with your actual email
    resumeUrl: "#contact", // Replace with "/resume.pdf" once you add your PDF to public/
    socials: {
      github: "https://github.com/lindagracebiju",
      linkedin: "https://linkedin.com/in/lindagracebiju",
      instagram: "https://instagram.com/lindagracebiju",
    },
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],

  education: [
    {
      id: "btech-cse",
      degree: "Bachelor of Technology (B.Tech)",
      department: "Computer Science and Engineering",
      institution: "Amal Jyothi College of Engineering",
      location: "Kerala, India",
      status: "Currently Pursuing",
      highlights: [
        "Building strong foundations in Data Structures, Algorithms, Object-Oriented Programming, and Web Technologies.",
        "Actively participating in coding challenges, technical workshops, and collaborative software projects.",
      ],
    },
    {
      id: "higher-secondary",
      degree: "Higher Secondary Education (Class XII)",
      department: "Computer Science & Mathematics Stream",
      institution: "Higher Secondary School (Editable Placeholder)",
      location: "Kerala, India",
      status: "Completed",
      highlights: [
        "Developed early interest in logical problem-solving, programming fundamentals, and computing.",
      ],
    },
  ],

  // All skills are structured as editable placeholders — add, remove, or adjust levels freely.
  skillCategories: [
    {
      id: "programming",
      title: "Programming Languages",
      description: "Core languages for problem solving and software logic.",
      icon: "code",
      skills: [
        { name: "C", level: 85 },
        { name: "Python", level: 82 },
        { name: "Java", level: 78 },
        { name: "C++", level: 75 },
      ],
    },
    {
      id: "web",
      title: "Web Development",
      description: "Crafting responsive, accessible, modern interfaces.",
      icon: "globe",
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 86 },
        { name: "JavaScript", level: 80 },
      ],
    },
    {
      id: "tools",
      title: "Tools & Technologies",
      description: "Everyday workflow, version control, and developer setup.",
      icon: "wrench",
      skills: [
        { name: "Git", level: 82 },
        { name: "GitHub", level: 84 },
        { name: "VS Code", level: 92 },
      ],
    },
    {
      id: "personal",
      title: "Personal Skills",
      description: "Collaboration, mindset, and creative execution.",
      icon: "sparkles",
      skills: [
        { name: "Problem Solving", level: 90 },
        { name: "Communication", level: 88 },
        { name: "Teamwork", level: 90 },
        { name: "Creativity", level: 87 },
        { name: "Adaptability", level: 88 },
        { name: "Time Management", level: 85 },
      ],
    },
  ] as SkillCategory[],

  // Sample placeholder projects — replace with your actual repositories and live links.
  projects: [
    {
      id: "campus-connect",
      title: "CampusConnect Hub",
      tag: "Full-Stack Web App",
      description:
        "A centralized student companion platform for sharing academic notes, event updates, and club announcements with an intuitive glassmorphic interface.",
      technologies: ["HTML", "CSS", "JavaScript", "Python"],
      githubUrl: "https://github.com/lindagracebiju",
      liveUrl: "https://example.com",
      accent: "violet",
    },
    {
      id: "algo-visualizer",
      title: "AlgoPulse Visualizer",
      tag: "Interactive Learning Tool",
      description:
        "An interactive sorting and pathfinding algorithm visualizer designed to help computer science students understand time complexity and step-by-step execution.",
      technologies: ["JavaScript", "CSS", "Data Structures"],
      githubUrl: "https://github.com/lindagracebiju",
      liveUrl: "https://example.com",
      accent: "indigo",
    },
    {
      id: "smart-task-flow",
      title: "TaskFlow Studio",
      tag: "Productivity App",
      description:
        "A clean, distraction-free study and project planner with priority tagging, Pomodoro focus sessions, and progress tracking.",
      technologies: ["Python", "JavaScript", "Git"],
      githubUrl: "https://github.com/lindagracebiju",
      liveUrl: "https://example.com",
      accent: "sky",
    },
    {
      id: "code-snippet-vault",
      title: "DevVault Snippets",
      tag: "Developer Utility",
      description:
        "A lightweight personal snippet manager to organize reusable C, C++, Java, and Python algorithms with instant search and syntax highlighting.",
      technologies: ["HTML", "CSS", "JavaScript", "GitHub"],
      githubUrl: "https://github.com/lindagracebiju",
      liveUrl: "https://example.com",
      accent: "violet",
    },
  ] as ProjectItem[],

  // Editable achievements & certifications placeholders
  achievements: [
    {
      id: "ach-1",
      title: "Python & Problem Solving Certification",
      category: "Technical Certification",
      issuer: "Online Learning Platform (Editable)",
      date: "2025",
      description:
        "Completed foundational coursework covering Python programming, data structures, and algorithmic problem solving.",
    },
    {
      id: "ach-2",
      title: "Full-Stack Web Development Workshop",
      category: "Workshop",
      issuer: "Amal Jyothi College of Engineering Tech Chapter",
      date: "2025",
      description:
        "Hands-on workshop focused on modern responsive web design, semantic HTML, CSS layouts, and JavaScript interactivity.",
    },
    {
      id: "ach-3",
      title: "Campus Innovation Hackathon",
      category: "Hackathon",
      issuer: "IEEE / IEDC Student Chapter (Editable)",
      date: "2025",
      description:
        "Collaborated in a team to ideate and prototype a student-focused digital solution under a 24-hour sprint.",
    },
    {
      id: "ach-4",
      title: "Academic Excellence in Core Computing",
      category: "Academic Achievement",
      issuer: "Department of CSE (Editable)",
      date: "2024 – 2025",
      description:
        "Consistent academic performance across core Computer Science and Engineering coursework.",
    },
    {
      id: "ach-5",
      title: "Git, GitHub & Version Control Essentials",
      category: "Online Course",
      issuer: "Developer Learning Track (Editable)",
      date: "2024",
      description:
        "Mastered branching, pull requests, collaborative workflows, and open-source contribution best practices.",
    },
    {
      id: "ach-6",
      title: "Inter-Collegiate Coding & Tech Fest",
      category: "Participation",
      issuer: "Technical Symposium (Editable)",
      date: "2024",
      description:
        "Participated in competitive programming and UI/UX ideation events alongside fellow engineering students.",
    },
  ] as AchievementItem[],

  interests: [
    {
      id: "int-1",
      title: "Exploring New Technologies",
      description:
        "Staying curious about emerging frameworks, AI tools, and modern software architectures.",
      icon: "cpu",
    },
    {
      id: "int-2",
      title: "Coding & Programming",
      description:
        "Writing clean, logical code and turning abstract algorithms into tangible applications.",
      icon: "code",
    },
    {
      id: "int-3",
      title: "Creative Thinking",
      description:
        "Blending aesthetic design sensibilities with engineering to craft memorable user experiences.",
      icon: "lightbulb",
    },
    {
      id: "int-4",
      title: "Learning New Skills",
      description:
        "Continuously expanding my toolkit through documentation, courses, and hands-on building.",
      icon: "book",
    },
    {
      id: "int-5",
      title: "Innovation",
      description:
        "Reimagining everyday student and real-world challenges through thoughtful technology.",
      icon: "rocket",
    },
    {
      id: "int-6",
      title: "Technology Trends",
      description:
        "Following developer ecosystems, cloud computing, and the future of human-computer interaction.",
      icon: "trending",
    },
  ] as InterestItem[],
};
