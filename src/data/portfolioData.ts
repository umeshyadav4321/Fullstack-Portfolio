export interface Project {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend" | "Web Apps";
  description: string;
  points?: string[];
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; icon?: string; level?: string }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  certificateUrl?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Umesh Yadav",
    title: "Full Stack Developer | 3+ Years Experience",
    headline: "React.js | Next.js | TypeScript | Node.js | PostgreSQL | Docker | GenAI",
    bio: "Full Stack Developer with 3+ years of experience building scalable web applications, SaaS platforms, dashboards, and workflow-driven systems using React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and MongoDB. Experienced in developing responsive frontend applications, REST APIs, authentication, role-based access, complex workflows, and database-driven systems. Strong understanding of MERN and PERN stacks with a focus on scalable architecture, performance, and maintainable code.",
    status: "Available for full-time roles & high-impact projects",
    location: "Mumbai, Maharashtra, India",
    email: "umeshyadav3190@gmail.com",
    phone: "+91 8356857569",
    avatar: "/profile-pro-v2.jpg",
    resumeUrl: "https://drive.google.com/file/d/1g_QSPjQkM2ZAICenSptlZpAFtrXl_B7i/view?usp=drive_link",
    socials: {
      github: "https://github.com/umeshyadav4321",
      linkedin: "https://www.linkedin.com/in/umesh-yadav-developer",
      email: "mailto:umeshyadav3190@gmail.com",
    },
  },

  stats: [
    { label: "Years Experience", value: "3+" },
    { label: "Production Platforms", value: "10+" },
    { label: "Load Time Reduction", value: "30%" },
    { label: "Manual Overhead Saved", value: "40%" },
  ],

  skillCategories: [
    {
      title: "Frontend Engineering",
      skills: [
        { name: "React.js", level: "Expert" },
        { name: "Next.js (SSR/Dynamic)", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Redux Toolkit", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "React Hook Form", level: "Advanced" },
        { name: "Material UI", level: "Advanced" },
        { name: "HTML5 & CSS3", level: "Expert" },
      ],
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Node.js", level: "Expert" },
        { name: "Express.js", level: "Expert" },
        { name: "RESTful APIs", level: "Expert" },
        { name: "GraphQL", level: "Advanced" },
        { name: "JWT Authentication & RBAC", level: "Expert" },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "MongoDB", level: "Advanced" },
        { name: "SQL", level: "Advanced" },
      ],
    },
    {
      title: "DevOps, Cloud & Tools",
      skills: [
        { name: "Docker & Compose", level: "Advanced" },
        { name: "Linux Server Management", level: "Advanced" },
        { name: "PM2 Process Manager", level: "Advanced" },
        { name: "Bash Scripting", level: "Intermediate" },
        { name: "Git & GitHub", level: "Expert" },
        { name: "Postman & pgAdmin", level: "Advanced" },
        { name: "GenAI & AI-Assisted Dev", level: "Advanced" },
        { name: "VS Code", level: "Expert" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "media-asset-workflow",
      title: "Media Asset & Subtitle Workflow Platform",
      category: "Full Stack",
      description: "End-to-end media management platform using the PERN stack to automate media ingestion, monitor asset pipelines, and streamline subtitling operations.",
      points: [
        "Built role-based asset portal with JWT authentication across 4 tiers: Superuser, Admin, Subtitler, and Viewer.",
        "Automated file ingestion using a Linux file-watcher daemon to validate paired MP4/SRT files before unlocking task assignments.",
        "Containerized multi-service architecture using Docker Compose for consistent local staging and production Linux deployments with PM2."
      ],
      tags: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Docker Compose", "JWT", "Linux"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      liveUrl: "#",
      githubUrl: "https://github.com/umeshyadav4321",
      featured: true,
    },
    {
      id: "investek-dashboard",
      title: "Investek Dashboard (Management Application)",
      category: "Web Apps",
      description: "Comprehensive financial management system featuring real-time investment metrics, robust authentication, and high-performance forms.",
      points: [
        "Built 10+ investment dashboards displaying real-time portfolio metrics, serving 500+ active users.",
        "Implemented 20+ dynamic forms using React Hook Form, cutting manual processing overhead by 40%.",
        "Resolved cross-origin (CORS) and security challenges with streamlined JWT authentication flows."
      ],
      tags: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "React Hook Form"],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      liveUrl: "#",
      githubUrl: "https://github.com/umeshyadav4321",
      featured: true,
    },
    {
      id: "tara-mind-admin",
      title: "Tara Mind Admin (Healthcare Platform)",
      category: "Full Stack",
      description: "Enterprise healthcare administrative portal featuring role-based dashboards, appointment scheduling, and scalable clinical record workflows.",
      points: [
        "Built a role-based healthcare platform featuring appointment scheduling, dynamic multi-step forms, and data visualization.",
        "Integrated GraphQL and REST APIs with scalable state architecture for efficient data handling across patient modules.",
        "Mentored junior developers and conducted code reviews to enforce maintainable frontend standards."
      ],
      tags: ["React.js", "Redux", "TypeScript", "GraphQL", "Node.js", "Express.js", "MongoDB"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
      liveUrl: "#",
      githubUrl: "https://github.com/umeshyadav4321",
      featured: true,
    },
  ] as Project[],

  experiences: [
    {
      role: "Full Stack Developer",
      company: "Digital Roundabout Solutions Pvt. Ltd.",
      period: "July 2026 – Present",
      location: "Mumbai, India",
      description: [
        "Automated Asset Ingestion: Engineered a background file watcher service on Linux to scan, parse metadata, and sync media assets (MP4 and SRT files) securely across remote servers.",
        "Full-Stack Asset Dashboard: Built an end-to-end media management platform using the PERN stack (PostgreSQL, Express.js, React/Next.js, Node.js) to monitor asset pipelines and streamline subtitling operations.",
        "Role-Based Access Control (RBAC): Integrated secure JWT authentication supporting 4 user roles (Superuser, Admin, Subtitler, Viewer) to enforce granular permissions and data security.",
        "Task Assignment Engine: Developed conditional workflow logic to automatically validate paired MP4 and SRT files before unlocking task assignments for subtitlers.",
        "Lifecycle Tracking: Created bi-directional status tracking dashboards enabling Admins to delegate tasks and Subtitlers to update workflows in real time.",
        "Containerization & Deployment: Containerized frontend, backend, and PostgreSQL services using Docker and Docker Compose; managed Linux production deployments and process stability via PM2.",
      ],
      skills: ["PERN Stack", "Next.js", "Node.js", "PostgreSQL", "Docker Compose", "Linux", "JWT", "PM2"],
    },
    {
      role: "Software Engineer (Frontend)",
      company: "Shertech Information Solutions Pvt Ltd",
      period: "Dec 2022 – April 2026",
      location: "Mumbai, India",
      description: [
        "Built and optimized frontend architecture using React.js, Next.js, and TypeScript.",
        "Built reusable TypeScript-based components, enhancing code quality and reducing production bugs.",
        "Improved application performance, reducing load time by 30%.",
        "Developed healthcare platform with role-based dashboards (RBAC) and GraphQL integration.",
        "Created investment management application with complex forms and validation workflows.",
        "Built SEO-friendly applications using Next.js SSR and dynamic routing.",
        "Managed complex application state using Redux Toolkit, improving data consistency across modules.",
        "Developed backend APIs using Node.js and Express.",
      ],
      skills: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "GraphQL", "Tailwind CSS", "Node.js", "Express.js"],
    },
  ] as Experience[],

  education: [
    {
      degree: "Full Stack Web Development",
      institution: "Masai School",
      location: "Bengaluru, India",
      period: "Oct 2021 – Sep 2022",
      certificateUrl: "https://drive.google.com/file/d/1oQGUHyd07JHUOoz6MDibHLhcK-ukhe2d/view?usp=sharing",
    },
    {
      degree: "BSC IT",
      institution: "SN College of Science & Commerce, University of Mumbai",
      location: "Bhayander, Mumbai",
      period: "Jul 2017 – Jul 2020",
      certificateUrl: "https://drive.google.com/file/d/1K7TbtmfRXabYVhmaPeentAR_2RMmJ_A_/view?usp=sharing",
    },
    {
      degree: "HSC",
      institution: "Thakur College of Science & Commerce, Maharashtra Board",
      location: "Kandivali, Mumbai",
      period: "Jun 2015 – Jun 2017",
    },
  ] as Education[],
};
