// ==================== PERSONAL INFORMATION ====================
export const personalInfo = {
  name: "Satria Ibnu Pamungkas",
  title: "Full Stack Developer",
  bio: "Recent Informatics graduate with experience in full-stack development and backend systems. Passionate about clean architecture, secure backend workflows, and building systems that are efficient, maintainable, and scalable.",
  email: "satria0ibnu@gmail.com",
  phone: "0895-4229-78948",
  whatsapp: "0895-4229-78948",
  location: "Jakarta, Indonesia",
};

// ==================== SOCIAL LINKS ====================
export const socialLinks = [
  {
    id: 1,
    name: "GitHub",
    url: "https://github.com/Satria0ibnu",
    username: "Satria0ibnu",
  },
  {
    id: 2,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/satriaibnu-pamungkas/",
    username: "satriaibnu-pamungkas",
  },
  {
    id: 3,
    name: "Email",
    url: "mailto:satria0ibnu@gmail.com",
    username: "satria0ibnu@gmail.com",
  },
];

// ==================== EDUCATION ====================
export const education = {
  institution: "President University",
  location: "Cikarang, Indonesia",
  degree: "Undergraduate in Information Technology",
  gpa: "3.83/4.00",
  period: "2022 - 2025",
  startYear: 2022,
  endYear: 2025,
};

// ==================== TECHNICAL SKILLS ====================
export const technicalSkills = [
  {
    id: 1,
    category: "Programming Languages",
    skills: ["Python", "Java", "C++", "PHP", "JavaScript"],
  },
  {
    id: 2,
    category: "Web Technologies",
    skills: ["React.js", "Flask", "Laravel", "Vue.js", "Tailwind CSS"],
  },
  {
    id: 3,
    category: "Mobile Development",
    skills: ["Android (Java)"],
  },
  {
    id: 4,
    category: "Databases",
    skills: ["MySQL", "SQLite"],
  },
  {
    id: 5,
    category: "Development Tools",
    skills: ["Git", "VS Code", "Android Studio", "NetBeans", "Postman"],
  },
];

// ==================== SOFT SKILLS ====================
export const softSkills = ["Teamwork", "Problem Solving", "Adaptability", "Quick Learner"];

// ==================== WORK EXPERIENCE ====================
export const experiences = [
  {
    id: 1,
    title: "Full Stack Developer Intern",
    company: "PT. Omron Manufacturing of Indonesia",
    location: "Kawasan Ejip Plot 5C, Bekasi, Jawa Barat",
    period: "March 2025 – July 2025",
    startDate: "2025-03",
    endDate: "2025-07",
    description: [
      "Proposed and rebuilt legacy candidate and uniform management system",
      "Refactored database schema for scalability and improved authentication flow",
      "Added features like certificate uploads and dynamic uniform type/size creation",
    ],
    technologies: ["Vanilla PHP", "jQuery", "DataTables", "Chart.js"],
    companyUrl: null,
  },
  {
    id: 2,
    title: "Web Developer Intern",
    company: "CV. Seven Inc",
    location: "Jalan Janti, Banguntapan, Yogyakarta",
    period: "September 2024 – January 2025",
    startDate: "2024-09",
    endDate: "2025-01",
    description: [
      "Led project coordination using Trello's kanban board for task management",
      "Built user interfaces for the UMKM module in the Ambil Paket web Application",
      "Developed admin side UI for merchandise management features",
    ],
    technologies: ["Laravel", "Blade", "Tailwind CSS", "Alpine.js"],
    companyUrl: null,
  },
];

// ==================== PROJECTS ====================
export const projects = [
  {
    id: 1,
    title: "Automated Defect Product Detection",
    slug: "deftection",
    year: "2025",
    description: [
      "Developed backend features using Laravel, integrating real-time image analysis via Flask API and connecting to Vue.js frontend",
      "Developed secure image threat scanning module: magic byte inspection, hash comparison, EXIF metadata validation, and YARA-based anomaly detection included with entropy scoring",
      "Implemented PDF report generation using SnappyPDF with annotated results and performance metrics",
    ],
    technologies: ["Laravel", "PHP", "Flask", "Python", "Vue.js", "Inertia.js", "SnappyPDF"],
    image: null, // Add image URL here when available
    url: null, // Add project URL here when available
    github: null, // Add GitHub URL here when available
    featured: true,
  },
  {
    id: 2,
    title: "Simple React Poster Web Application",
    slug: "projectzero",
    year: "2024",
    description: [
      "Developed a single-webpage application for write and view posts",
      "The web application has clean user interface, client-side routing, and integration with a RESTful API for data management",
    ],
    technologies: ["React.js", "RESTful API", "CSS Modules"],
    image: null, // Add image URL here when available
    url: null, // Add project URL here when available
    github: null, // Add GitHub URL here when available
    featured: true,
  },
];

// ==================== THEMES ====================
export const themes = {
  dark: {
    name: "Dark",
    bg: "#0a192f",
    bgSecondary: "#112240",
    text: "#ccd6f6",
    textSecondary: "#e6f1ff",
    accent: "#64ffda",
  },
  pastel: {
    name: "Pastel",
    bg: "#ffffff",
    bgSecondary: "#c8e7e0",
    text: "#4a4a4a",
    textSecondary: "#4a4a4a",
    accent: "#fec8d8",
    accentAlt: "#fffac8",
  },
};

// ==================== ANIMATION SETTINGS ====================
export const animationSettings = {
  splashScreenDuration: 3000, // in milliseconds
  particleCount: 20,
  enableAnimations: true,
};
