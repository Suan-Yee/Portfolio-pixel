// Portfolio content supplied by Suan Yee Aung and his CV.
export const profile = {
  name: "Suan Yee Aung", firstName: "Suan Yee Aung", role: "Software Engineer", focus: "Java Backend Developer",
  introduction: "I’m a software engineer with 2+ years of experience maintaining and enhancing existing Java applications for Japanese trading and enterprise systems. I work on customer-requested modifications, defect resolution, batch processing, SQL queries, and business reporting, and build backend applications and automation tools. I quickly learn unfamiliar codebases, debug across frontend, backend, and database layers, and turn operational requirements into maintainable modules. I’m comfortable using AI-assisted and agentic coding workflows to speed up repository analysis, implementation planning, debugging, and documentation.",
  introductionParts: [
    "I’m a software engineer with 2+ years of experience maintaining and enhancing existing Java applications for Japanese trading and enterprise systems.",
    "I work on customer-requested modifications, defect resolution, batch processing, SQL queries, and business reporting, and build backend applications and automation tools.",
    "I quickly learn unfamiliar codebases, debug across frontend, backend, and database layers, and turn operational requirements into maintainable modules.",
    "I’m comfortable using AI-assisted and agentic coding workflows to speed up repository analysis, implementation planning, debugging, and documentation.",
  ],
  location: "", availability: "2+ years of experience", email: "mgsuansyeey@gmail.com", phone: "+95 9 442502737",
  github: "https://github.com/Suan-Yee", linkedin: "https://www.linkedin.com/in/suan-yee-aung-3100b8243",
  cv: "/cv/Suan_Yee_Aung_CV.docx", sample: false,
};
export type AppId = "browser" | "snake" | "about" | "projects" | "resume" | "skills" | "experience" | "education" | "github" | "contact" | "settings" | "trash";
export const apps: { id: AppId; name: string; file: string }[] = [
  { id: "about", name: "About me", file: "about_me.exe" }, { id: "projects", name: "Projects", file: "projects.app" },
  { id: "resume", name: "My résumé", file: "resume.cv" }, { id: "skills", name: "Skills", file: "skills.pkg" },
  { id: "experience", name: "Experience", file: "experience.log" }, { id: "education", name: "Education", file: "education.edu" },
  { id: "github", name: "GitHub", file: "source_terminal" }, { id: "contact", name: "Contact", file: "hello.mail" },
  { id: "browser", name: "Browser", file: "showcase.browser" }, { id: "snake", name: "Snake", file: "snake.game" },
  { id: "settings", name: "Settings", file: "preferences.sys" }, { id: "trash", name: "Recycle bin", file: "recycle_bin" },
];
export const projects = [
  {
    id: "secure-document-management", name: "Secure Document Management System", category: "SECURE BACKEND", year: "PERSONAL",
    logo: "", screenshot: "", icon: "▤", color: "#91c9cb",
    description: "A Spring Boot backend for document search, access permissions, and audit history, built with PostgreSQL and JPA.",
    details: ["Token-based authentication with refresh-token renewal and email activation.", "Login lockout and TOTP multi-factor authentication to secure accounts."],
    tech: ["Java", "Spring Boot", "PostgreSQL", "JPA", "TOTP"], github: "", live: "", sample: false,
  },
  {
    id: "blog-management-api", name: "Blog Management API", category: "REST API", year: "PERSONAL",
    logo: "", screenshot: "", icon: "{ }", color: "#cfb3d9",
    description: "A versioned REST API for blog posts and user accounts, with role-based permissions controlling who can view drafts.",
    details: ["Access and refresh tokens, input validation, sanitization, and rate limiting protect API requests.", "Integrated logging and Cloudinary media uploads."],
    tech: ["TypeScript", "Node.js", "Express", "MongoDB", "Cloudinary"], github: "", live: "", sample: false,
  },
  {
    id: "nihongo-trainer", name: "Nihongo Trainer", category: "JAPANESE STUDY APP", year: "PERSONAL",
    logo: "", screenshot: "", icon: "あ", color: "#e7ba9a",
    description: "A Japanese study app for kana, JLPT vocabulary, kanji, and grammar, with definitions in English and Burmese.",
    details: ["Pronunciation and conjugation views, multilingual search, and bookmarks.", "Animated kanji strokes for studying character writing."],
    tech: ["TypeScript", "React"], github: "", live: "", sample: false,
  },
  {
    id: "moss-ledger", name: "Moss Ledger", category: "FINANCE APPLICATION", year: "PERSONAL",
    logo: "", screenshot: "", icon: "$", color: "#b5c79a",
    description: "A personal finance tracker for recording income and expenses, comparing spending against monthly category budgets, and tracking savings goals.",
    details: ["REST APIs with JWT authentication and a React dashboard for analyzing spending trends.", "Transaction filtering and CSV or PDF report exports."],
    tech: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "JWT"], github: "", live: "", sample: false,
  },
];
export const skillGroups = [
  { name: "Programming languages", label: "Core development", items: ["Java", "Go (Golang)", "TypeScript", "JavaScript", "SQL"] },
  { name: "Automation & scripting", label: "Everyday workflows", items: ["Excel VBA", "VBScript", "PowerShell", "Windows batch scripting"] },
  { name: "Backend", label: "Services & APIs", items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Node.js", "Express"] },
  { name: "Databases & caching", label: "Persistence & data", items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Redis"] },
  { name: "Frontend", label: "Application interfaces", items: ["React", "Thymeleaf", "JSP", "Tailwind CSS"] },
  { name: "Tools", label: "Build & delivery", items: ["Git", "SVN", "Apache Ant", "Maven", "Jenkins", "Docker"] },
];
export const experience = [
  { date: "July 2024 — Present", title: "Software Engineer", place: "DIR-ACE Technology Ltd. (DAT)", description: "Maintain four Financial Plate applications for Japanese securities clients: internet trading (WB4), electronic document delivery (LBX), sales support (SFA), and data management (EPM2). Implement client requests and resolve defects in JSP screens, JavaBeans server logic, and SQL queries. Walk through manual processes with Japanese team leads, then build PowerShell or Excel VBA tools that run the steps with one click. Maintain batch jobs, reports, and ad hoc data extracts for securities operations. Manage source code with SVN and compile and package Java applications with Apache Ant." },
  { date: "February 2024 — June 2024", title: "On-the-Job Trainee", place: "ACE Inspiration", description: "Contributed to Community Hub, an employee platform built with Java, Spring Boot, MySQL, and Thymeleaf, where staff could publish posts, share media, search discussions, comment, and save bookmarks. Developed membership workflows, polls, announcements, and WebSocket chat. Integrated Cloudinary for media uploads and Excel for employee imports." },
];
export const education = [
  { date: "26 December 2022", title: "Diploma in System Creator", place: "Metro IT and Business College", description: "Diploma in System Creator, awarded on 26 December 2022." },
  { date: "23 October 2022", title: "Fundamental Information Technology Engineer (FE) Examination", place: "ITPEC", description: "Fundamental Information Technology Engineer (FE) examination, 23 October 2022." },
];
