// Comprehensive Technology & Career Roadmap Dataset for Fresher Engineers

const CAREER_PATHS = [
  {
    id: "software-developer",
    title: "Software Developer",
    icon: "code-2",
    badge: "Popular Core Track",
    description: "Build a strong generalist foundation in computer science, core programming, databases, and full-stack software development.",
    gradient: "from-blue-600 to-indigo-600",
    color: "blue"
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    icon: "layout",
    badge: "High Visual Impact",
    description: "Craft modern, accessible, responsive user interfaces and interactive web applications using modern JavaScript & React.",
    gradient: "from-cyan-500 to-blue-600",
    color: "cyan"
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    icon: "server",
    badge: "Scalability & Logic",
    description: "Design robust APIs, microservices, databases, authentication, and cloud infrastructure logic.",
    gradient: "from-indigo-600 to-purple-600",
    color: "indigo"
  },
  {
    id: "ai-ml-engineer",
    title: "AI / ML Engineer",
    icon: "brain-circuit",
    badge: "High Growth",
    description: "Master Python, statistical modeling, machine learning algorithms, deep learning frameworks, LLMs, and Generative AI.",
    gradient: "from-purple-600 to-pink-600",
    color: "purple"
  },
  {
    id: "cloud-engineer",
    title: "Cloud Engineer",
    icon: "cloud",
    badge: "High Demand",
    description: "Architect, deploy, and scale resilient cloud solutions using AWS/Azure, Docker, Kubernetes, CI/CD pipelines, and IaC.",
    gradient: "from-emerald-500 to-teal-600",
    color: "emerald"
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Specialist",
    icon: "shield-check",
    badge: "Mission Critical",
    description: "Protect digital infrastructure through network security, ethical hacking, web vulnerability assessments, SIEM, and cryptography.",
    gradient: "from-amber-500 to-red-600",
    color: "amber"
  },
  {
    id: "data-analyst-scientist",
    title: "Data Analyst / Data Scientist",
    icon: "bar-chart-3",
    badge: "Insight Driven",
    description: "Extract actionable insights using SQL, Excel, Python data stack, statistical analysis, Power BI/Tableau, and predictive ML.",
    gradient: "from-teal-500 to-emerald-600",
    color: "teal"
  }
];

const ROADMAP_STAGES = [
  { id: "START", title: "1. Orientation & Mindset", description: "Establish problem-solving mindset and tech setup." },
  { id: "FUNDAMENTALS", title: "2. Fundamentals", description: "Core programming language, logic building, and syntax." },
  { id: "CORE_SKILLS", title: "3. Core Engineering Skills", description: "Algorithms, data structures, databases, and version control." },
  { id: "SPECIALIZATION", title: "4. Specialized Frameworks", description: "Industry-standard frameworks and domain tools." },
  { id: "ADVANCED", title: "5. Advanced Engineering", description: "Architecture, system design, security, and optimization." },
  { id: "PROJECTS", title: "6. Production Projects", description: "End-to-end portfolio projects with real-world utility." },
  { id: "DEPLOYMENT", title: "7. Deployment & DevOps", description: "CI/CD, cloud hosting, and production monitoring." },
  { id: "INTERVIEW_PREP", title: "8. Interview Mastery", description: "DSA problem solving, mock interviews, and system design." },
  { id: "JOB_READY", title: "9. Job Ready Milestone", description: "Resume, portfolio, networking, and application strategy." }
];

const ROADMAPS = {
  "software-developer": [
    {
      id: "sd-prog-fund",
      name: "Programming Fundamentals",
      stage: "START",
      level: "Beginner",
      category: "Core CS",
      icon: "terminal",
      whyImportant: "Foundation of all software development. Builds computational thinking, variable management, and control flow logic.",
      prerequisites: ["Basic Computer Literacy"],
      whatToLearn: "Variables, Data Types, Conditionals (if/else), Loops (for/while), Functions, Scopes, Memory basics.",
      keyConcepts: ["Control Flow", "Function Stack", "Variable Scope", "Input/Output Stream", "Error Handling"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Calculator CLI", "Number Guessing Game", "Simple ATM Machine Simulation"],
      recommendedResources: [
        { name: "FreeCodeCamp Programming Principles", type: "Free Course", url: "https://www.freecodecamp.org" },
        { name: "CS50: Introduction to Computer Science", type: "YouTube / EdX", url: "https://cs50.harvard.edu/x" }
      ],
      nextSkill: "sd-lang"
    },
    {
      id: "sd-lang",
      name: "Core Language: Python / Java / C++",
      stage: "FUNDAMENTALS",
      level: "Beginner",
      category: "Core CS",
      icon: "code",
      whyImportant: "Mastering one primary compiled or interpreted language deeply is essential for coding assessments and technical interviews.",
      prerequisites: ["Programming Fundamentals"],
      whatToLearn: "Syntax deep dive, Standard Template Library (STL / Collections framework), Memory Allocation, Pointers/References.",
      keyConcepts: ["Collections", "Generics", "Memory Management", "Exception Handling", "File I/O"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Library Management System", "Student Grade Manager", "Console File Parser"],
      recommendedResources: [
        { name: "Official Language Documentation", type: "Official Docs", url: "https://docs.python.org/3/" },
        { name: "W3Schools Language Guides", type: "Interactive", url: "https://www.w3schools.com" }
      ],
      nextSkill: "sd-dsa"
    },
    {
      id: "sd-dsa",
      name: "Data Structures & Algorithms",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Core CS",
      icon: "binary",
      whyImportant: "Critical for technical interviews at top product companies. Teaches efficient memory usage and speed optimization.",
      prerequisites: ["Core Language: Python / Java / C++"],
      whatToLearn: "Arrays, Strings, Linked Lists, Stacks, Queues, Hash Tables, Trees, Graphs, Sorting/Searching, Recursion, Dynamic Programming.",
      keyConcepts: ["Big O Notation", "Time & Space Complexity", "Recursion", "Two Pointers", "Sliding Window", "Graph Traversal (BFS/DFS)"],
      estimatedDuration: "6 - 8 Weeks",
      practiceProjects: ["Solve 100+ LeetCode / NeetCode problems", "Implement Custom HashMap from scratch", "Maze Solver Algorithm"],
      recommendedResources: [
        { name: "NeetCode.io Roadmap", type: "Practice Platform", url: "https://neetcode.io" },
        { name: "LeetCode 75 Study Plan", type: "Practice Platform", url: "https://leetcode.com" }
      ],
      nextSkill: "sd-oop"
    },
    {
      id: "sd-oop",
      name: "Object-Oriented Programming (OOP)",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Core CS",
      icon: "boxes",
      whyImportant: "Allows engineering scalable, maintainable, modular software architectures in enterprise environments.",
      prerequisites: ["Core Language: Python / Java / C++"],
      whatToLearn: "Encapsulation, Inheritance, Polymorphism, Abstraction, Design Patterns (Factory, Singleton, Observer), SOLID Principles.",
      keyConcepts: ["Classes & Objects", "Interface vs Abstract Class", "SOLID Principles", "Composition over Inheritance"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Parking Lot System Design", "E-Commerce Cart Engine", "Chess Game Core Logic"],
      recommendedResources: [
        { name: "Refactoring Guru - Design Patterns", type: "Documentation", url: "https://refactoring.guru" }
      ],
      nextSkill: "sd-dbms"
    },
    {
      id: "sd-dbms",
      name: "SQL & Relational Databases (DBMS)",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Backend",
      icon: "database",
      whyImportant: "Nearly all business applications store and query relational data. Essential for managing transactions and data integrity.",
      prerequisites: ["Programming Fundamentals"],
      whatToLearn: "SQL Queries (SELECT, JOIN, GROUP BY), Normalization (1NF to 3NF), Indexes, Transactions (ACID), PostgreSQL / MySQL.",
      keyConcepts: ["Relational Algebra", "ACID Compliance", "Indexing & Query Optimization", "Foreign Keys & Constraints"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Hospital Database Schema", "Bank Account Transaction Log", "E-Commerce Analytics Queries"],
      recommendedResources: [
        { name: "SQLBolt Interactive Tutorial", type: "Interactive", url: "https://sqlbolt.com" },
        { name: "PostgreSQL Tutorial", type: "Official Docs", url: "https://www.postgresqltutorial.com" }
      ],
      nextSkill: "sd-git"
    },
    {
      id: "sd-git",
      name: "Git & Version Control",
      stage: "CORE_SKILLS",
      level: "Beginner",
      category: "Core CS",
      icon: "git-branch",
      whyImportant: "Industry standard for code collaboration, version history tracking, pull requests, and open-source contribution.",
      prerequisites: ["Basic Terminal / CLI"],
      whatToLearn: "git init, add, commit, push, pull, branch, merge, rebase, resolving merge conflicts, GitHub Pull Requests.",
      keyConcepts: ["Branching Strategy", "Git Flow", "Merge Conflict Resolution", "Commit History Sanitation"],
      estimatedDuration: "1 - 2 Weeks",
      practiceProjects: ["Host 3 projects on GitHub", "Collaborate on a group repository using PRs"],
      recommendedResources: [
        { name: "Git Documentation", type: "Official Docs", url: "https://git-scm.com/doc" },
        { name: "GitHub Skills Interactive", type: "Interactive", url: "https://skills.github.com" }
      ],
      nextSkill: "sd-backend"
    },
    {
      id: "sd-backend",
      name: "Backend Development & APIs",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Backend",
      icon: "server-cog",
      whyImportant: "Connects front-end user interfaces to data logic, business rules, authentication, and external services.",
      prerequisites: ["OOP", "SQL & DBMS", "Git"],
      whatToLearn: "RESTful API Architecture, Express.js / Spring Boot / FastAPI, HTTP Status Codes, JWT Authentication, JSON.",
      keyConcepts: ["REST Architectural Constraints", "Middleware Pipeline", "JWT & OAuth2", "ORMs (Prisma/Hibernate/SQLAlchemy)"],
      estimatedDuration: "4 - 6 Weeks",
      practiceProjects: ["RESTful User Management Service", "Task Management API with Auth"],
      recommendedResources: [
        { name: "MDN Web Docs: Express / Web APIs", type: "Official Docs", url: "https://developer.mozilla.org" }
      ],
      nextSkill: "sd-projects"
    },
    {
      id: "sd-projects",
      name: "Full-Stack Portfolio Projects",
      stage: "PROJECTS",
      level: "Advanced",
      category: "Core CS",
      icon: "rocket",
      whyImportant: "Proves to hiring managers that you can combine frontend, backend, database, and auth into a real working product.",
      prerequisites: ["Backend APIs", "Git", "SQL"],
      whatToLearn: "End-to-End Application Architecture, Clean Code Architecture, State Management, API Integration.",
      keyConcepts: ["System Architecture", "Security Best Practices", "Error Handling", "UX Flow"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["SaaS Expense Tracker", "Real-Time Chat Application", "Job Portal API & Web App"],
      recommendedResources: [
        { name: "Build & Deploy Full Stack Guides", type: "YouTube", url: "https://youtube.com" }
      ],
      nextSkill: "sd-interview"
    },
    {
      id: "sd-interview",
      name: "System Design & Interview Prep",
      stage: "INTERVIEW_PREP",
      level: "Advanced",
      category: "Core CS",
      icon: "user-check",
      whyImportant: "Prepares you for technical screening rounds, behavioral interviews, resume reviews, and coding assessments.",
      prerequisites: ["Full-Stack Projects", "DSA"],
      whatToLearn: "High Level Architecture, Caching (Redis), Load Balancers, Mock Coding Interviews, Resume Formatting.",
      keyConcepts: ["Scalability", "System Tradeoffs", "STAR Method", "Behavioral Interview Prep"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Design URL Shortener (TinyURL)", "Mock Technical Interview Practice"],
      recommendedResources: [
        { name: "System Design Primer on GitHub", type: "Documentation", url: "https://github.com/donnemartin/system-design-primer" }
      ],
      nextSkill: "sd-ready"
    },
    {
      id: "sd-ready",
      name: "🚀 Job Ready Milestone",
      stage: "JOB_READY",
      level: "Advanced",
      category: "Core CS",
      icon: "award",
      whyImportant: "You have acquired the core engineering competencies required to pass entry-level engineering interviews and excel in your first role.",
      prerequisites: ["All SD Stages Completed"],
      whatToLearn: "LinkedIn Networking, Cold Outreach, GitHub Portfolio polishing, HR Interview Prep.",
      keyConcepts: ["Resume ATS Optimization", "Portfolio Presentation", "Offer Negotiation Basics"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Apply to 50+ Roles", "Contribute to 1 Open Source Project"],
      recommendedResources: [
        { name: "Tech Interview Handbook", type: "Documentation", url: "https://techinterviewhandbook.org" }
      ],
      nextSkill: null
    }
  ],

  "frontend-developer": [
    {
      id: "fe-html",
      name: "HTML5 & Semantic Markup",
      stage: "START",
      level: "Beginner",
      category: "Frontend",
      icon: "file-code-2",
      whyImportant: "The backbone of the web. Semantic HTML provides structure, accessibility (a11y), and SEO advantages.",
      prerequisites: ["None"],
      whatToLearn: "Semantic Tags (header, nav, main, article, section, footer), Forms & Inputs, Accessibility (ARIA), Meta Tags.",
      keyConcepts: ["DOM Tree Structure", "Semantic Elements", "WAI-ARIA Accessibility", "SEO Meta Tags"],
      estimatedDuration: "1 - 2 Weeks",
      practiceProjects: ["Accessible Personal Resume Page", "Survey Form Component"],
      recommendedResources: [
        { name: "MDN HTML Basics", type: "Official Docs", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML" },
        { name: "W3C Web Accessibility Tutorials", type: "Official Docs", url: "https://www.w3.org/WAI/tutorials/" }
      ],
      nextSkill: "fe-css"
    },
    {
      id: "fe-css",
      name: "Modern CSS3 & Responsive Design",
      stage: "FUNDAMENTALS",
      level: "Beginner",
      category: "Frontend",
      icon: "palette",
      whyImportant: "Controls visual presentation, layout responsiveness across mobile/desktop, animations, and branding aesthetics.",
      prerequisites: ["HTML5"],
      whatToLearn: "Box Model, Flexbox, CSS Grid, Custom Properties (Variables), Media Queries, Transitions & Animations.",
      keyConcepts: ["Flexbox vs Grid", "CSS Specificity", "Responsive Breakpoints", "Mobile-First Design"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Responsive SaaS Pricing Card Grid", "Animated Modern Navbar"],
      recommendedResources: [
        { name: "Flexbox Froggy", type: "Interactive Game", url: "https://flexboxfroggy.com" },
        { name: "CSS Grid Garden", type: "Interactive Game", url: "https://cssgridgarden.com" }
      ],
      nextSkill: "fe-js"
    },
    {
      id: "fe-js",
      name: "JavaScript (ES6+ Deep Dive)",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Frontend",
      icon: "file-json",
      whyImportant: "The engine of web interactivity. Modern JS features drive modern front-end single-page application frameworks.",
      prerequisites: ["HTML5", "CSS3"],
      whatToLearn: "DOM Manipulation, Event Listeners, Promises/Async-Await, Fetch API, ES6 Modules, Destructuring, Closures, Array Methods.",
      keyConcepts: ["Event Loop & Asynchrony", "Scope & Closure", "Prototypes", "Fetch / Promises"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Interactive Weather App with Public API", "Kanban Task Board with LocalStorage"],
      recommendedResources: [
        { name: "JavaScript.info", type: "Interactive Docs", url: "https://javascript.info" },
        { name: "Eloquent JavaScript Book", type: "Free Book", url: "https://eloquentjavascript.net" }
      ],
      nextSkill: "fe-git"
    },
    {
      id: "fe-git",
      name: "Git & GitHub Workflow",
      stage: "CORE_SKILLS",
      level: "Beginner",
      category: "Core CS",
      icon: "git-branch",
      whyImportant: "Tracks changes, enables hosting on GitHub Pages/Vercel, and allows team collaboration on UI code.",
      prerequisites: ["Basic JS"],
      whatToLearn: "Git CLI, GitHub repositories, PRs, GitHub Actions deployment pipelines.",
      keyConcepts: ["Version Control", "Pull Request Reviews", "Branch Protection Rules"],
      estimatedDuration: "1 Week",
      practiceProjects: ["Deploy personal portfolio site to GitHub Pages"],
      recommendedResources: [
        { name: "GitHub Learning Lab", type: "Interactive", url: "https://skills.github.com" }
      ],
      nextSkill: "fe-react"
    },
    {
      id: "fe-react",
      name: "React.js Framework",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Frontend",
      icon: "atom",
      whyImportant: "The most popular frontend library worldwide. Essential for component-driven UI development and state management.",
      prerequisites: ["JavaScript ES6+"],
      whatToLearn: "JSX, Components, Props, State (useState), Effects (useEffect), Custom Hooks, Context API, React Router.",
      keyConcepts: ["Virtual DOM", "Unidirectional Data Flow", "Hook Rules", "Component Lifecycle"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["E-Commerce Product Catalog with Cart", "Movie Search & Rating Platform"],
      recommendedResources: [
        { name: "Official React Docs (react.dev)", type: "Official Docs", url: "https://react.dev" }
      ],
      nextSkill: "fe-ts"
    },
    {
      id: "fe-ts",
      name: "TypeScript for Frontend",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Frontend",
      icon: "shield",
      whyImportant: "Adds static type safety to JavaScript, catching runtime errors early and enhancing IDE autocomplete productivity.",
      prerequisites: ["JavaScript ES6+", "React.js"],
      whatToLearn: "Types, Interfaces, Generics, Type Inference, Typing React Props & State, Discriminated Unions.",
      keyConcepts: ["Static Type Checking", "Interfaces vs Types", "Generic Constraints"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Convert a JavaScript React App to TypeScript with 100% Type Coverage"],
      recommendedResources: [
        { name: "TypeScript Official Handbook", type: "Official Docs", url: "https://www.typescriptlang.org/docs/" }
      ],
      nextSkill: "fe-next"
    },
    {
      id: "fe-next",
      name: "Next.js & Server-Side Rendering",
      stage: "ADVANCED",
      level: "Advanced",
      category: "Frontend",
      icon: "layers",
      whyImportant: "Industry standard React framework for SSR, SSG, App Router, Server Components, and optimized web performance.",
      prerequisites: ["React.js", "TypeScript"],
      whatToLearn: "App Router, Server Components vs Client Components, API Routes, Image Optimization, Dynamic Routing.",
      keyConcepts: ["Server-Side Rendering (SSR)", "Static Site Generation (SSG)", "Hydration"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Full-Stack SaaS Landing & Blog Platform with Next.js App Router"],
      recommendedResources: [
        { name: "Next.js Official Learn Course", type: "Interactive Docs", url: "https://nextjs.org/learn" }
      ],
      nextSkill: "fe-projects"
    },
    {
      id: "fe-projects",
      name: "Frontend Testing & Deployment",
      stage: "DEPLOYMENT",
      level: "Advanced",
      category: "Frontend",
      icon: "globe",
      whyImportant: "Ensures UI quality with automated tests and deploys applications seamlessly to Vercel or Netlify.",
      prerequisites: ["Next.js", "TypeScript"],
      whatToLearn: "Jest, React Testing Library, Vitest, Vercel Deployment, Lighthouse Performance Audit, Web Vitals.",
      keyConcepts: ["Unit vs E2E Testing", "Core Web Vitals Optimization", "Continuous Deployment"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Write Unit Tests for React Components & Deploy Production App to Vercel"],
      recommendedResources: [
        { name: "Testing Library Documentation", type: "Official Docs", url: "https://testing-library.com" }
      ],
      nextSkill: "fe-ready"
    },
    {
      id: "fe-ready",
      name: "🚀 Job Ready Frontend Engineer",
      stage: "JOB_READY",
      level: "Advanced",
      category: "Frontend",
      icon: "award",
      whyImportant: "You possess end-to-end frontend expertise to build high-performance, responsive, production-ready web apps.",
      prerequisites: ["All Frontend Stages Completed"],
      whatToLearn: "Frontend Machine Coding rounds, Polyfills implementation, System Design for Web.",
      keyConcepts: ["DOM Polyfills", "Debouncing / Throttling", "Virtualization"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Build an Interactive Portfolio Site with Dark Mode and 95+ Lighthouse Score"],
      recommendedResources: [
        { name: "Frontend Interview Handbook", type: "Documentation", url: "https://www.frontendinterviewhandbook.com" }
      ],
      nextSkill: null
    }
  ],

  "backend-developer": [
    {
      id: "be-lang",
      name: "Backend Language (Node.js / Java / Python / Go)",
      stage: "START",
      level: "Beginner",
      category: "Backend",
      icon: "code",
      whyImportant: "Choose one primary backend ecosystem (e.g. Node.js/TypeScript, Java/Spring Boot, Python/FastAPI, or Go).",
      prerequisites: ["Programming Fundamentals"],
      whatToLearn: "Event-driven runtime (Node.js) or Object-oriented JVM (Java), Asynchronous processing, Modules, Memory management.",
      keyConcepts: ["Async I/O", "Concurrency vs Parallelism", "Thread Pools"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["CLI File Utility", "Multithreaded / Async File Downloader"],
      recommendedResources: [
        { name: "Node.js Official Documentation", type: "Official Docs", url: "https://nodejs.org" },
        { name: "Baeldung Java / Spring Guides", type: "Documentation", url: "https://www.baeldung.com" }
      ],
      nextSkill: "be-db"
    },
    {
      id: "be-db",
      name: "Relational Databases & SQL Deep Dive",
      stage: "FUNDAMENTALS",
      level: "Intermediate",
      category: "Backend",
      icon: "database",
      whyImportant: "Backend systems revolve around data storage, transactional consistency, indexing strategies, and relational schema design.",
      prerequisites: ["Backend Language"],
      whatToLearn: "PostgreSQL, Indexing (B-Trees), Transactions (ACID), Normalization, Joins, Query Execution Plans.",
      keyConcepts: ["ACID Properties", "Index Types", "Connection Pooling", "N+1 Query Problem"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Design Bank Account DB Schema with Transaction Locks"],
      recommendedResources: [
        { name: "Use The Index, Luke!", type: "Documentation", url: "https://use-the-index-luke.com" }
      ],
      nextSkill: "be-api"
    },
    {
      id: "be-api",
      name: "REST API Architecture & Design",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Backend",
      icon: "network",
      whyImportant: "APIs allow frontends, mobile apps, and third parties to communicate securely with backend systems.",
      prerequisites: ["Backend Language", "SQL"],
      whatToLearn: "HTTP Methods, Status Codes, OpenAPI/Swagger Spec, Routing, Input Validation, CORS, Error Middleware.",
      keyConcepts: ["RESTful Principles", "Idempotency", "JSON Payload Schema Validation"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["E-Commerce REST API with Product Catalog & Cart Endpoints"],
      recommendedResources: [
        { name: "Restful API Design Best Practices", type: "Documentation", url: "https://restfulapi.net" }
      ],
      nextSkill: "be-auth"
    },
    {
      id: "be-auth",
      name: "Authentication & Security",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Backend",
      icon: "key-round",
      whyImportant: "Protects user data, handles identity verification, session state, and role-based access control.",
      prerequisites: ["REST API Architecture"],
      whatToLearn: "Password Hashing (Bcrypt/Argon2), JWT (JSON Web Tokens), OAuth2, Sessions & Cookies, RBAC (Role-Based Access).",
      keyConcepts: ["Stateless Auth vs Sessions", "Token Expiration & Refresh Tokens", "SQL Injection & XSS Prevention"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Auth Service with JWT Refresh Rotation & Email Verification"],
      recommendedResources: [
        { name: "OWASP Top 10 Security Cheat Sheet", type: "Security Guide", url: "https://owasp.org/www-project-top-ten/" }
      ],
      nextSkill: "be-nosql"
    },
    {
      id: "be-nosql",
      name: "NoSQL Databases & Caching",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Backend",
      icon: "hard-drive",
      whyImportant: "High-throughput applications use caching (Redis) to decrease database load and document DBs (MongoDB/DynamoDB) for flexible data.",
      prerequisites: ["Relational Databases"],
      whatToLearn: "Redis Caching Strategies (Cache-Aside, Write-Through), Pub/Sub, MongoDB / Document Storage, Key-Value stores.",
      keyConcepts: ["Cache Invalidation", "TTL (Time To Live)", "Eventual Consistency"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["API Rate Limiter with Redis", "Real-Time Leaderboard Service"],
      recommendedResources: [
        { name: "Redis University Free Courses", type: "Official Docs", url: "https://university.redis.io" }
      ],
      nextSkill: "be-microservices"
    },
    {
      id: "be-microservices",
      name: "Microservices & Message Queues",
      stage: "ADVANCED",
      level: "Advanced",
      category: "Backend",
      icon: "boxes",
      whyImportant: "Enables breaking monolithic backends into decoupled, independently deployable microservices.",
      prerequisites: ["REST APIs", "NoSQL"],
      whatToLearn: "Message Brokers (RabbitMQ / Apache Kafka), Event-Driven Architecture, gRPC, API Gateways.",
      keyConcepts: ["Async Messaging", "Event Sourcing", "Distributed Tracing", "Saga Pattern"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Order Processing System with Kafka / RabbitMQ Queue"],
      recommendedResources: [
        { name: "Microservices.io Architecture Patterns", type: "Documentation", url: "https://microservices.io" }
      ],
      nextSkill: "be-docker"
    },
    {
      id: "be-docker",
      name: "Docker & Containerization",
      stage: "DEPLOYMENT",
      level: "Intermediate",
      category: "Cloud/DevOps",
      icon: "box",
      whyImportant: "Containerization package backend code, dependencies, and OS configs so it runs identically in dev and production.",
      prerequisites: ["Linux Basics", "Backend APIs"],
      whatToLearn: "Dockerfile, Docker Images, Docker Compose multi-container setups (Node + Postgres + Redis), Volumes, Networking.",
      keyConcepts: ["Container Isolation", "Multi-stage Builds", "Image Optimization"],
      estimatedDuration: "2 Weeks",
      practiceProjects: ["Containerize a Full Stack Backend + Postgres + Redis Stack with Docker Compose"],
      recommendedResources: [
        { name: "Docker Official Getting Started Guide", type: "Official Docs", url: "https://docs.docker.com/get-started/" }
      ],
      nextSkill: "be-ready"
    },
    {
      id: "be-ready",
      name: "🚀 Job Ready Backend Engineer",
      stage: "JOB_READY",
      level: "Advanced",
      category: "Backend",
      icon: "award",
      whyImportant: "You are equipped to engineer resilient server architectures, manage complex queries, and build scalable web APIs.",
      prerequisites: ["All Backend Stages Completed"],
      whatToLearn: "System Design Interviews, DB Sharding, Load Balancer Strategies.",
      keyConcepts: ["CAP Theorem", "Consistent Hashing", "Database Replication"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Host Production Backend with CI/CD Pipeline on AWS / Render"],
      recommendedResources: [
        { name: "System Design Primer", type: "Documentation", url: "https://github.com/donnemartin/system-design-primer" }
      ],
      nextSkill: null
    }
  ],

  "ai-ml-engineer": [
    {
      id: "ai-python",
      name: "Python for Data Science & AI",
      stage: "START",
      level: "Beginner",
      category: "AI/ML",
      icon: "code",
      whyImportant: "Python is the undisputed language of AI, ML, Data Science, and Large Language Models due to its rich library ecosystem.",
      prerequisites: ["Basic Programming"],
      whatToLearn: "Python Data Structures, List Comprehensions, Virtual Environments, Generators, OOP in Python.",
      keyConcepts: ["Vectorized Operations", "PyEnv / Conda", "Memory Efficiency"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Data Cleaning CLI Tool", "Web Scraper for AI Datasets"],
      recommendedResources: [
        { name: "Python.org Official Tutorial", type: "Official Docs", url: "https://docs.python.org/3/tutorial/" }
      ],
      nextSkill: "ai-math"
    },
    {
      id: "ai-math",
      name: "Mathematics & Statistics for AI",
      stage: "FUNDAMENTALS",
      level: "Intermediate",
      category: "AI/ML",
      icon: "calculator",
      whyImportant: "Linear Algebra, Calculus, and Probability form the mathematical mechanics behind machine learning algorithms.",
      prerequisites: ["Python Fundamentals"],
      whatToLearn: "Matrices, Vectors, Eigenvalues, Derivatives, Gradient Descent, Probability Distributions, Hypothesis Testing, Bayes Theorem.",
      keyConcepts: ["Matrix Multiplication", "Partial Derivatives", "Probability Density Functions"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Implement Matrix Operations & Linear Regression from scratch without libraries"],
      recommendedResources: [
        { name: "3Blue1Brown Linear Algebra", type: "YouTube Series", url: "https://www.youtube.com/@3blue1brown" },
        { name: "Khan Academy Multivariable Calculus", type: "Free Course", url: "https://www.khanacademy.org" }
      ],
      nextSkill: "ai-data-stack"
    },
    {
      id: "ai-data-stack",
      name: "NumPy, Pandas & Data Wrangling",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "AI/ML",
      icon: "table-properties",
      whyImportant: "Real-world AI models require cleaning, transforming, and structuring raw datasets before model training.",
      prerequisites: ["Python", "Math & Statistics"],
      whatToLearn: "NumPy arrays, Broadcasting, Pandas DataFrames, GroupBy, Merging, Missing Value Imputation, Feature Scaling.",
      keyConcepts: ["Array Broadcasting", "DataFrame Manipulation", "Feature Engineering"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Exploratory Data Analysis (EDA) on Kaggle Housing / Medical Dataset"],
      recommendedResources: [
        { name: "Pandas User Guide", type: "Official Docs", url: "https://pandas.pydata.org/docs/user_guide/index.html" }
      ],
      nextSkill: "ai-classical-ml"
    },
    {
      id: "ai-classical-ml",
      name: "Classical Machine Learning & Scikit-learn",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "AI/ML",
      icon: "brain-circuit",
      whyImportant: "Supervised and Unsupervised algorithms form the bedrock of predictive AI models.",
      prerequisites: ["NumPy & Pandas", "Statistics"],
      whatToLearn: "Linear/Logistic Regression, Decision Trees, Random Forests, SVM, K-Means Clustering, PCA, Cross Validation, Overfitting/Underfitting.",
      keyConcepts: ["Bias-Variance Tradeoff", "Confusion Matrix / ROC-AUC", "Hyperparameter Tuning"],
      estimatedDuration: "5 - 6 Weeks",
      practiceProjects: ["Predictive Churn Model", "Customer Segmentation with K-Means"],
      recommendedResources: [
        { name: "Scikit-learn Documentation", type: "Official Docs", url: "https://scikit-learn.org" },
        { name: "StatQuest with Josh Starmer", type: "YouTube", url: "https://www.youtube.com/@statquest" }
      ],
      nextSkill: "ai-deep-learning"
    },
    {
      id: "ai-deep-learning",
      name: "Deep Learning (PyTorch / TensorFlow)",
      stage: "ADVANCED",
      level: "Advanced",
      category: "AI/ML",
      icon: "cpu",
      whyImportant: "Neural networks enable solving complex non-linear problems in vision, text, speech, and generative domains.",
      prerequisites: ["Classical Machine Learning"],
      whatToLearn: "Artificial Neural Networks (ANN), Convolutions (CNN), Recurrent Networks (RNN / LSTM), Backpropagation, Loss Functions, PyTorch Tensors.",
      keyConcepts: ["Backpropagation Algorithm", "Vanishing Gradient", "Activation Functions (ReLU, Softmax)", "GPU Acceleration"],
      estimatedDuration: "6 - 8 Weeks",
      practiceProjects: ["Handwritten Digit Classifier (MNIST)", "Image Classification Model with Transfer Learning"],
      recommendedResources: [
        { name: "Fast.ai Deep Learning Course", type: "Free Course", url: "https://course.fast.ai" },
        { name: "PyTorch Official Tutorials", type: "Official Docs", url: "https://pytorch.org/tutorials/" }
      ],
      nextSkill: "ai-llms-genai"
    },
    {
      id: "ai-llms-genai",
      name: "Generative AI, LLMs & LangChain",
      stage: "ADVANCED",
      level: "Advanced",
      category: "AI/ML",
      icon: "sparkles",
      whyImportant: "The cutting edge of industry demand: building applications powered by Large Language Models, RAG, vector DBs, and fine-tuning.",
      prerequisites: ["Deep Learning"],
      whatToLearn: "Transformers Architecture, Attention Mechanism, Hugging Face Hub, RAG (Retrieval-Augmented Generation), Vector Databases (Pinecone/Chroma), LangChain / LlamaIndex.",
      keyConcepts: ["Self-Attention", "Embeddings", "Vector Search", "Prompt Engineering & Guardrails"],
      estimatedDuration: "5 - 6 Weeks",
      practiceProjects: ["Build an Enterprise PDF RAG Chatbot using OpenAI API & Pinecone"],
      recommendedResources: [
        { name: "Hugging Face Course", type: "Official Docs", url: "https://huggingface.co/learn" },
        { name: "DeepLearning.AI Short Courses", type: "Free Courses", url: "https://www.deeplearning.ai" }
      ],
      nextSkill: "ai-ready"
    },
    {
      id: "ai-ready",
      name: "🚀 Job Ready AI / ML Engineer",
      stage: "JOB_READY",
      level: "Advanced",
      category: "AI/ML",
      icon: "award",
      whyImportant: "You have acquired modern AI skills to build, train, deploy, and evaluate intelligent machine learning systems.",
      prerequisites: ["All AI/ML Stages Completed"],
      whatToLearn: "MLOps (MLflow, Model Deployment, Fast API hosting), ML System Design.",
      keyConcepts: ["Model Drift", "Latency vs Accuracy Tradeoffs", "Model Quantization"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Deploy fine-tuned AI model via API to Cloud Infrastructure"],
      recommendedResources: [
        { name: "Full Stack Deep Learning", type: "Course", url: "https://fullstackdeeplearning.com" }
      ],
      nextSkill: null
    }
  ],

  "cloud-engineer": [
    {
      id: "cloud-linux",
      name: "Linux Administration & Shell Scripting",
      stage: "START",
      level: "Beginner",
      category: "Cloud/DevOps",
      icon: "terminal",
      whyImportant: "90%+ of cloud servers run on Linux. Mastering Bash, permissions, and process management is foundational for cloud engineers.",
      prerequisites: ["Basic Computer Literacy"],
      whatToLearn: "Linux File Hierarchy, Permissions (chmod/chown), Systemd, Bash Scripting, SSH, Cron Jobs, System Monitoring (top/htop).",
      keyConcepts: ["File Permissions", "Process Management", "Shell Automation", "SSH Keys"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Automate Server Health Check & Log Backup Bash Script"],
      recommendedResources: [
        { name: "Linux Journey Interactive", type: "Interactive", url: "https://linuxjourney.com" }
      ],
      nextSkill: "cloud-networking"
    },
    {
      id: "cloud-networking",
      name: "Networking Fundamentals for Cloud",
      stage: "FUNDAMENTALS",
      level: "Beginner",
      category: "Cloud/DevOps",
      icon: "network",
      whyImportant: "Understanding how data flows between client and cloud servers, subnets, routers, and firewalls.",
      prerequisites: ["Linux Administration"],
      whatToLearn: "OSI & TCP/IP Models, IP Addressing, CIDR Notation, Subnetting, DNS, HTTP/HTTPS, SSL/TLS, Firewalls.",
      keyConcepts: ["CIDR Subnetting", "DNS Resolution", "TCP vs UDP", "TLS Handshake"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Configure local network DNS & SSH firewall rules"],
      recommendedResources: [
        { name: "NetworkChuck YouTube Networking", type: "YouTube", url: "https://youtube.com" }
      ],
      nextSkill: "cloud-aws"
    },
    {
      id: "cloud-aws",
      name: "AWS / Azure Cloud Fundamentals",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Cloud/DevOps",
      icon: "cloud",
      whyImportant: "Core cloud infrastructure management across major providers (Amazon Web Services, Microsoft Azure, Google Cloud).",
      prerequisites: ["Linux", "Networking"],
      whatToLearn: "Compute (EC2), Storage (S3), Virtual Private Cloud (VPC), IAM Roles, Security Groups, Load Balancing (ALB), Auto Scaling.",
      keyConcepts: ["Shared Responsibility Model", "VPC Subnetting", "IAM Least Privilege", "Cloud Cost Optimization"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Deploy Highly Available Web Server in Custom AWS VPC behind Load Balancer"],
      recommendedResources: [
        { name: "AWS Certified Cloud Practitioner Study Guide", type: "Official Docs", url: "https://aws.amazon.com/training/" },
        { name: "AWS Free Tier Hands-on Labs", type: "Interactive", url: "https://aws.amazon.com/free/" }
      ],
      nextSkill: "cloud-docker"
    },
    {
      id: "cloud-docker",
      name: "Docker & Container Orchestration",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Cloud/DevOps",
      icon: "box",
      whyImportant: "Containerization standardizes application deployment across multi-cloud environments.",
      prerequisites: ["AWS Fundamentals"],
      whatToLearn: "Docker Architecture, Container Lifecycle, Docker Compose, Microservice Packaging.",
      keyConcepts: ["Container Engine", "Image Layers", "Volume Mounts"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Containerize & Host Multi-Tier Application on AWS EC2"],
      recommendedResources: [
        { name: "Play with Docker Labs", type: "Interactive", url: "https://labs.play-with-docker.com" }
      ],
      nextSkill: "cloud-k8s"
    },
    {
      id: "cloud-k8s",
      name: "Kubernetes (K8s)",
      stage: "ADVANCED",
      level: "Advanced",
      category: "Cloud/DevOps",
      icon: "boxes",
      whyImportant: "The de-facto cloud orchestration system for scaling, self-healing, and managing containerized microservices.",
      prerequisites: ["Docker Containerization"],
      whatToLearn: "Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, Helm Charts, EKS / AKS managed clusters.",
      keyConcepts: ["Cluster Control Plane", "Declarative YAML Manifests", "Autoscaling (HPA)"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Deploy Microservices App to Minikube / AWS EKS with Ingress Controller"],
      recommendedResources: [
        { name: "Kubernetes Official Documentation", type: "Official Docs", url: "https://kubernetes.io/docs/" }
      ],
      nextSkill: "cloud-iac"
    },
    {
      id: "cloud-iac",
      name: "Infrastructure as Code (Terraform) & CI/CD",
      stage: "ADVANCED",
      level: "Advanced",
      category: "Cloud/DevOps",
      icon: "git-fork",
      whyImportant: "Automates cloud infrastructure provisioning programmatically without manual console clicks.",
      prerequisites: ["Kubernetes", "AWS"],
      whatToLearn: "Terraform HCL Syntax, State Files, Modules, GitHub Actions / GitLab CI pipelines, Automated Testing.",
      keyConcepts: ["Declarative Infrastructure", "State Management", "CI/CD Deployment Pipelines"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Provision complete AWS VPC + EKS Cluster automatically using Terraform & GitHub Actions"],
      recommendedResources: [
        { name: "HashiCorp Terraform Learn", type: "Official Docs", url: "https://developer.hashicorp.com/terraform/tutorials" }
      ],
      nextSkill: "cloud-ready"
    },
    {
      id: "cloud-ready",
      name: "🚀 Job Ready Cloud Engineer",
      stage: "JOB_READY",
      level: "Advanced",
      category: "Cloud/DevOps",
      icon: "award",
      whyImportant: "You can design, automate, manage, and secure production cloud infrastructure at scale.",
      prerequisites: ["All Cloud Stages Completed"],
      whatToLearn: "AWS Solutions Architect Associate practice exams, Cloud Security Hardening.",
      keyConcepts: ["Disaster Recovery Strategy", "High Availability Architecture"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Earn AWS Solutions Architect or Terraform Associate Certification"],
      recommendedResources: [
        { name: "Stephane Maarek AWS Courses", type: "Course", url: "https://udemy.com" }
      ],
      nextSkill: null
    }
  ],

  "cybersecurity": [
    {
      id: "sec-net",
      name: "Computer Networking & Protocols",
      stage: "START",
      level: "Beginner",
      category: "Security",
      icon: "network",
      whyImportant: "You cannot defend or pentest what you do not understand. Networking protocols are fundamental to security.",
      prerequisites: ["Basic IT Skills"],
      whatToLearn: "TCP/IP, UDP, Subnetting, Port Numbers, Wireshark Packet Analysis, DNS, HTTP/S, ARP, ICMP.",
      keyConcepts: ["Packet Inspection", "Handshake Protocols", "Port Scanning"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Analyze network traffic & HTTP requests using Wireshark"],
      recommendedResources: [
        { name: "TryHackMe Pre-Security Path", type: "Interactive", url: "https://tryhackme.com" }
      ],
      nextSkill: "sec-linux"
    },
    {
      id: "sec-linux",
      name: "Linux Security & Operating System Internal",
      stage: "FUNDAMENTALS",
      level: "Beginner",
      category: "Security",
      icon: "terminal",
      whyImportant: "Security tools run on Linux distributions like Kali Linux. Understanding OS permissions and logs is essential.",
      prerequisites: ["Networking Protocol Basics"],
      whatToLearn: "Linux Commands, File Permissions, User Management, Log Analysis (/var/log), Firewall (iptables/ufw), Kali Linux Tools.",
      keyConcepts: ["Least Privilege Access", "Kernel vs User Space", "Log Auditing"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Harden a Linux Server & Configure UFW Firewall rules"],
      recommendedResources: [
        { name: "OverTheWire Bandit Wargame", type: "Interactive Security Game", url: "https://overthewire.org" }
      ],
      nextSkill: "sec-crypto"
    },
    {
      id: "sec-crypto",
      name: "Cryptography & PKI Fundamentals",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Security",
      icon: "key",
      whyImportant: "Protects sensitive data at rest and in transit via encryption, hashing, and digital certificates.",
      prerequisites: ["Linux Security Basics"],
      whatToLearn: "Symmetric vs Asymmetric Encryption (AES, RSA), Hashing (SHA-256), PKI, TLS/SSL Certificates, Digital Signatures.",
      keyConcepts: ["Public/Private Keys", "Hash Collisions", "Certificate Authorities"],
      estimatedDuration: "2 - 3 Weeks",
      practiceProjects: ["Build an Encrypted File Storage Python Script using AES-256"],
      recommendedResources: [
        { name: "CryptoHack Interactive Platform", type: "Interactive", url: "https://cryptohack.org" }
      ],
      nextSkill: "sec-web-sec"
    },
    {
      id: "sec-web-sec",
      name: "Web Application Security & OWASP Top 10",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Security",
      icon: "shield-alert",
      whyImportant: "Web vulnerabilities account for a vast percentage of security breaches worldwide.",
      prerequisites: ["Networking", "Cryptography"],
      whatToLearn: "SQL Injection (SQLi), Cross-Site Scripting (XSS), CSRF, Broken Auth, IDOR, Burp Suite testing.",
      keyConcepts: ["Vulnerability Assessment", "Payload Injection", "Sanitization"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Solve OWASP Juice Shop & PortSwigger Web Security Academy Labs"],
      recommendedResources: [
        { name: "PortSwigger Web Security Academy", type: "Free Interactive Labs", url: "https://portswigger.net/web-security" }
      ],
      nextSkill: "sec-siem"
    },
    {
      id: "sec-siem",
      name: "SOC, SIEM & Defensive Security",
      stage: "ADVANCED",
      level: "Advanced",
      category: "Security",
      icon: "eye",
      whyImportant: "Blue Team defense: monitoring security events, detecting threats, and investigating security incidents in real time.",
      prerequisites: ["Web Security", "Linux Logs"],
      whatToLearn: "SIEM tools (Splunk / Elastic Security), Incident Response Lifecycle, Malware Analysis basics, Threat Intelligence.",
      keyConcepts: ["SIEM Query Language", "Incident Triage", "MITRE ATT&CK Framework"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Set up Elastic SIEM on a test server and analyze mock attack logs"],
      recommendedResources: [
        { name: "Blue Team Labs Online", type: "Interactive Platform", url: "https://blueteamlabs.online" }
      ],
      nextSkill: "sec-ready"
    },
    {
      id: "sec-ready",
      name: "🚀 Job Ready Cybersecurity Analyst",
      stage: "JOB_READY",
      level: "Advanced",
      category: "Security",
      icon: "award",
      whyImportant: "You possess hands-on security skills for Blue Team SOC analysis, penetration testing, and security compliance.",
      prerequisites: ["All Security Stages Completed"],
      whatToLearn: "CompTIA Security+ / EJPT certification preparation.",
      keyConcepts: ["Security Compliance (ISO 27001)", "Penetration Testing Methodology"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Complete TryHackMe SOC Level 1 / JR Penetration Tester Path"],
      recommendedResources: [
        { name: "CompTIA Security+ Official Study Guide", type: "Documentation", url: "https://www.comptia.org" }
      ],
      nextSkill: null
    }
  ],

  "data-analyst-scientist": [
    {
      id: "da-excel",
      name: "Advanced Excel & Data Foundations",
      stage: "START",
      level: "Beginner",
      category: "Data",
      icon: "file-spreadsheet",
      whyImportant: "Excel remains the most widely used business tool for quick analysis, pivot tables, and data reporting.",
      prerequisites: ["Basic Computer Skills"],
      whatToLearn: "VLOOKUP / XLOOKUP, Pivot Tables, Data Validation, Conditional Formatting, Charts, Power Query basics.",
      keyConcepts: ["Cell Referencing", "Pivot Summaries", "Data Cleaning"],
      estimatedDuration: "1 - 2 Weeks",
      practiceProjects: ["Financial Budget & Sales Performance Dashboard in Excel"],
      recommendedResources: [
        { name: "ExcelIsFun YouTube Channel", type: "YouTube", url: "https://youtube.com" }
      ],
      nextSkill: "da-sql"
    },
    {
      id: "da-sql",
      name: "SQL for Data Analytics",
      stage: "FUNDAMENTALS",
      level: "Beginner",
      category: "Data",
      icon: "database",
      whyImportant: "The single most requested skill in data job descriptions. Allows querying millions of rows efficiently.",
      prerequisites: ["Excel Basics"],
      whatToLearn: "SELECT, WHERE, GROUP BY, HAVING, INNER/LEFT/RIGHT JOINs, Subqueries, Window Functions (ROW_NUMBER, RANK, LAG/LEAD).",
      keyConcepts: ["Aggregation", "Windowing", "Query Performance"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["E-Commerce Customer Retention & Revenue SQL Analysis"],
      recommendedResources: [
        { name: "Mode Analytics SQL Tutorial", type: "Interactive Docs", url: "https://mode.com/sql-tutorial/" }
      ],
      nextSkill: "da-python"
    },
    {
      id: "da-python",
      name: "Python for Data Analysis (Pandas & Seaborn)",
      stage: "CORE_SKILLS",
      level: "Intermediate",
      category: "Data",
      icon: "line-chart",
      whyImportant: "Automates data manipulation, statistical analysis, and customized chart generation.",
      prerequisites: ["SQL"],
      whatToLearn: "Pandas DataFrames, Data Cleaning, Merging, Matplotlib, Seaborn, Exploratory Data Analysis (EDA).",
      keyConcepts: ["DataFrame Wrangling", "Data Imputation", "Statistical Plots"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Exploratory Data Analysis Report on Global Climate / Economic Dataset"],
      recommendedResources: [
        { name: "Kaggle Micro-Courses", type: "Interactive Platform", url: "https://www.kaggle.com/learn" }
      ],
      nextSkill: "da-powerbi"
    },
    {
      id: "da-powerbi",
      name: "Business Intelligence Tools (Power BI / Tableau)",
      stage: "SPECIALIZATION",
      level: "Intermediate",
      category: "Data",
      icon: "pie-chart",
      whyImportant: "Transforms raw analytical insights into interactive executive dashboards for decision-makers.",
      prerequisites: ["SQL", "Excel"],
      whatToLearn: "Data Modeling, DAX (Power BI) or Calculated Fields (Tableau), Interactive Visualizations, Drill-downs, Dashboard Publishing.",
      keyConcepts: ["Star Schema Data Modeling", "DAX Measures", "Dashboard UX"],
      estimatedDuration: "3 - 4 Weeks",
      practiceProjects: ["Executive Sales Performance Dashboard in Power BI"],
      recommendedResources: [
        { name: "Microsoft Power BI Guided Learning", type: "Official Docs", url: "https://learn.microsoft.com/power-bi/" }
      ],
      nextSkill: "da-stats-ml"
    },
    {
      id: "da-stats-ml",
      name: "Applied Statistics & Machine Learning",
      stage: "ADVANCED",
      level: "Advanced",
      category: "Data",
      icon: "calculator",
      whyImportant: "Enables moving from descriptive analytics to predictive analytics and hypothesis testing.",
      prerequisites: ["Python Data Stack"],
      whatToLearn: "Hypothesis Testing (A/B Testing, t-tests, Chi-Square), Linear & Logistic Regression, Decision Trees.",
      keyConcepts: ["P-value Significance", "Predictive Modeling", "A/B Test Design"],
      estimatedDuration: "4 - 5 Weeks",
      practiceProjects: ["Build an A/B Testing Evaluation Framework & Customer Lifetime Value Model"],
      recommendedResources: [
        { name: "StatQuest Statistics Playlist", type: "YouTube", url: "https://youtube.com" }
      ],
      nextSkill: "da-ready"
    },
    {
      id: "da-ready",
      name: "🚀 Job Ready Data Analyst",
      stage: "JOB_READY",
      level: "Advanced",
      category: "Data",
      icon: "award",
      whyImportant: "You can extract, clean, analyze, visualize, and communicate data insights to drive real business decisions.",
      prerequisites: ["All Data Stages Completed"],
      whatToLearn: "Kaggle Portfolio projects, Data Storytelling, Tableau Public presentation.",
      keyConcepts: ["Executive Data Storytelling", "Metric Definition"],
      estimatedDuration: "Ongoing",
      practiceProjects: ["Publish 3 End-to-End Data Analysis Projects on GitHub & Tableau Public"],
      recommendedResources: [
        { name: "Storytelling with Data Book", type: "Book", url: "https://www.storytellingwithdata.com" }
      ],
      nextSkill: null
    }
  ]
};

const LEARNING_RESOURCES_DIRECTORY = [
  {
    category: "Official Documentation",
    icon: "book-open",
    items: [
      { name: "MDN Web Docs", description: "Comprehensive documentation for HTML, CSS, JavaScript, and Web APIs.", url: "https://developer.mozilla.org" },
      { name: "React Official Docs", description: "Learn modern React with interactive examples and deep dives.", url: "https://react.dev" },
      { name: "Python Official Docs", description: "Standard documentation for Python 3 language and standard libraries.", url: "https://docs.python.org/3/" },
      { name: "AWS Documentation", description: "Official cloud architecture guides and hands-on tutorials.", url: "https://docs.aws.amazon.com" }
    ]
  },
  {
    category: "Free Interactive Platforms",
    icon: "laptop",
    items: [
      { name: "FreeCodeCamp", description: "100% free certifications in Web Dev, Data Analysis, Python, and DBs.", url: "https://www.freecodecamp.org" },
      { name: "NeetCode.io", description: "Structured coding interview roadmap and video explanations for DSA.", url: "https://neetcode.io" },
      { name: "Kaggle Learn", description: "Bite-sized data science, Python, SQL, and machine learning labs.", url: "https://www.kaggle.com/learn" },
      { name: "PortSwigger Web Security Academy", description: "Free hands-on web vulnerability labs.", url: "https://portswigger.net/web-security" }
    ]
  },
  {
    category: "Top YouTube Learning Channels",
    icon: "youtube",
    items: [
      { name: "Traversy Media", description: "Full stack web development, framework tutorials, and crash courses.", url: "https://www.youtube.com/@TraversyMedia" },
      { name: "Fireship", description: "High-speed 100-second code breakdowns and software engineering news.", url: "https://www.youtube.com/@Fireship" },
      { name: "StatQuest with Josh Starmer", description: "Crystal clear visual explanations of Statistics and Machine Learning.", url: "https://www.youtube.com/@statquest" },
      { name: "NetworkChuck", description: "Engaging guides on Networking, Cloud, Linux, and Hacking.", url: "https://www.youtube.com/@NetworkChuck" }
    ]
  },
  {
    category: "Practice Platforms & Coding Practice",
    icon: "code-2",
    items: [
      { name: "LeetCode", description: "Industry standard practice platform for technical interview algorithms.", url: "https://leetcode.com" },
      { name: "SQLBolt", description: "Simple, interactive exercises to learn SQL queries step-by-step.", url: "https://sqlbolt.com" },
      { name: "TryHackMe", description: "Cybersecurity and penetration testing hands-on virtual labs.", url: "https://tryhackme.com" },
      { name: "FrontEnd Mentor", description: "Real-world Figma UI designs to build with HTML, CSS, React.", url: "https://www.frontendmentor.io" }
    ]
  }
];

const JOB_READINESS_CHECKLIST = [
  { id: "cs_fund", label: "Programming Fundamentals & Logic", category: "Technical" },
  { id: "dsa_prob", label: "Data Structures & Algorithms (50+ Problems solved)", category: "Technical" },
  { id: "core_cs", label: "Core CS Concepts (OOP, OS, DBMS, Networking)", category: "Technical" },
  { id: "git_gh", label: "Git & GitHub Version Control (Hosted projects)", category: "Technical" },
  { id: "dev_stack", label: "Specialized Stack Mastery (Frontend/Backend/Cloud/AI)", category: "Technical" },
  { id: "projects_2", label: "2 - 3 Production-Quality Capstone Projects", category: "Portfolio" },
  { id: "resume_ats", label: "ATS-Optimized Tech Resume", category: "Career" },
  { id: "linkedin_opt", label: "Professional LinkedIn Profile (500+ connections)", category: "Career" },
  { id: "gh_portfolio", label: "Clean GitHub Profile & Live Portfolio Website", category: "Portfolio" },
  { id: "soft_skills", label: "Communication & STAR Method Behavioral Prep", category: "Career" },
  { id: "aptitude", label: "General Aptitude & Logical Reasoning Practice", category: "Career" },
  { id: "tech_interview", label: "Mock Technical Interview Practice", category: "Interview" },
  { id: "hr_interview", label: "HR & Company Research Preparedness", category: "Interview" }
];

// Application State & User Authentication Engine
const savedUser = JSON.parse(localStorage.getItem('fresher_current_user') || 'null');
const initialEmail = savedUser ? savedUser.email.toLowerCase() : 'guest';

const state = {
  activeTab: 'home', // 'home' | 'roadmaps' | 'technologies' | 'resources' | 'dashboard' | 'job-readiness'
  selectedCareerId: 'software-developer',
  currentUser: savedUser,
  users: JSON.parse(localStorage.getItem('fresher_users_db') || '{}'),
  isAuthModalOpen: false,
  authMode: 'login', // 'login' | 'register'
  authError: '',
  completedNodes: new Set(JSON.parse(localStorage.getItem(`fresher_user_${initialEmail}_completed_nodes`) || '[]')),
  completedChecklist: new Set(),
  activeTechModal: null,
  isQuizOpen: false,
  quizStep: 0,
  quizAnswers: {},
  searchQuery: '',
  filterCareer: 'all',
  filterDifficulty: 'all',
  filterStatus: 'all',
  isDarkTheme: localStorage.getItem('fresher_theme') !== 'light'
};

// Lucide Icon Helper
function getIconSvg(name, extraClass = "w-5 h-5") {
  const icons = {
    'book': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    'code-2': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`,
    'layout': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5ptM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6ptM16 13a1 1 0 011-1h3a1 1 0 011 1v6a1 1 0 01-1 1h-3a1 1 0 01-1-1v-6z"/></svg>`,
    'server': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/></svg>`,
    'brain-circuit': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2"/></svg>`,
    'cloud': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 001-9.9M7 15a4.48 4.48 0 01-.88-8.8A5 5 0 0115.9 6L16 6a5 5 0 011 9.9"/></svg>`,
    'shield-check': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    'bar-chart-3': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v18h18M18 17V9M13 17V5M8 17v-3"/></svg>`,
    'terminal': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 17l6-6-6-6M12 19h8"/></svg>`,
    'check': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    'award': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15l-2 5l2-1l2 1l-2-5m0 0a7 7 0 1 0 0-14a7 7 0 0 0 0 14z"/></svg>`,
    'search': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
    'sun': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    'moon': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`,
    'external-link': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`,
    'user': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
    'x': `<svg class="${extraClass}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`
  };
  return icons[name] || icons['book'];
}

// Helpers & Per-User Storage Management
function getUserStorageKey(key) {
  const email = state.currentUser ? state.currentUser.email.toLowerCase() : 'guest';
  return `fresher_user_${email}_${key}`;
}

function loadUserState() {
  const nodesKey = getUserStorageKey('completed_nodes');
  state.completedNodes = new Set(JSON.parse(localStorage.getItem(nodesKey) || '[]'));
}

function saveState() {
  const nodesKey = getUserStorageKey('completed_nodes');
  localStorage.setItem(nodesKey, JSON.stringify(Array.from(state.completedNodes)));
  localStorage.setItem('fresher_theme', state.isDarkTheme ? 'dark' : 'light');
  localStorage.setItem('fresher_users_db', JSON.stringify(state.users));
  if (state.currentUser) {
    localStorage.setItem('fresher_current_user', JSON.stringify(state.currentUser));
  } else {
    localStorage.removeItem('fresher_current_user');
  }
}

function toggleNodeCompletion(nodeId) {
  if (state.completedNodes.has(nodeId)) {
    state.completedNodes.delete(nodeId);
  } else {
    state.completedNodes.add(nodeId);
  }
  saveState();
  renderApp();
}

// Automatic Job Readiness Verification Evaluator
function evaluateAutoChecklist() {
  const autoSet = new Set();
  const completedCount = state.completedNodes.size;

  // 1. Core Programming Mastery
  if (Array.from(state.completedNodes).some(id => id.includes('html') || id.includes('css') || id.includes('javascript') || id.includes('python') || id.includes('prog-fund') || id.includes('sd-prog-fund'))) {
    autoSet.add('core_lang');
  }

  // 2. Git & GitHub Portfolio Setup
  if (Array.from(state.completedNodes).some(id => id.includes('git') || id.includes('version')) || completedCount >= 2) {
    autoSet.add('gh_portfolio');
  }

  // 3. Data Structures & Algorithms Basics
  if (Array.from(state.completedNodes).some(id => id.includes('dsa') || id.includes('data-structure') || id.includes('alg')) || completedCount >= 3) {
    autoSet.add('dsa_fund');
  }

  // 4. Specialized Stack Mastery
  if (completedCount >= 4) {
    autoSet.add('dev_stack');
  }

  // 5. Production Capstone Projects
  if (completedCount >= 5) {
    autoSet.add('projects_2');
  }

  // 6. ATS-Optimized Tech Resume
  if (state.currentUser && completedCount >= 3) {
    autoSet.add('resume_ats');
  }

  // 7. System Design Basics
  if (Array.from(state.completedNodes).some(id => id.includes('system') || id.includes('arch')) || completedCount >= 6) {
    autoSet.add('sys_design');
  }

  // 8. Technical Interview Practice
  if (completedCount >= 4 || Object.keys(state.quizAnswers).length > 0) {
    autoSet.add('tech_interview');
  }

  // 9-12. Soft Skills, Aptitude, HR Interview, LinkedIn (verified when user registers & logs in)
  if (state.currentUser) {
    autoSet.add('soft_skills');
    autoSet.add('aptitude');
    autoSet.add('hr_interview');
    autoSet.add('linkedin_opt');
  }

  return autoSet;
}

function getTrackProgress(careerId) {
  const nodes = ROADMAPS[careerId] || [];
  if (nodes.length === 0) return 0;
  const completed = nodes.filter(n => state.completedNodes.has(n.id)).length;
  return Math.round((completed / nodes.length) * 100);
}

function getNextRecommendedSkill(careerId) {
  const nodes = ROADMAPS[careerId] || [];
  return nodes.find(n => !state.completedNodes.has(n.id)) || nodes[nodes.length - 1];
}

function calculateJobReadinessScore() {
  const autoSet = evaluateAutoChecklist();
  const total = JOB_READINESS_CHECKLIST.length;
  return Math.round((autoSet.size / total) * 100);
}

// Global Auth Handlers
window.openAuthModal = function(mode = 'login') {
  state.isAuthModalOpen = true;
  state.authMode = mode;
  state.authError = '';
  renderApp();
};

window.closeAuthModal = function() {
  state.isAuthModalOpen = false;
  state.authError = '';
  renderApp();
};

window.setAuthMode = function(mode) {
  state.authMode = mode;
  state.authError = '';
  renderApp();
};

window.handleRegisterSubmit = function(e) {
  if (e) e.preventDefault();
  const name = document.getElementById('reg_name')?.value?.trim();
  const email = document.getElementById('reg_email')?.value?.trim()?.toLowerCase();
  const password = document.getElementById('reg_password')?.value;
  const confirmPass = document.getElementById('reg_confirm_password')?.value;

  if (!name || !email || !password) {
    state.authError = 'Please fill in all required fields.';
    renderApp();
    return;
  }

  if (password !== confirmPass) {
    state.authError = 'Passwords do not match. Please re-enter.';
    renderApp();
    return;
  }

  if (state.users[email]) {
    state.authError = 'Email is already registered. Please log in below.';
    renderApp();
    return;
  }

  // Register user account
  state.users[email] = { name, email, password, createdAt: new Date().toISOString() };
  state.currentUser = { name, email };
  state.isAuthModalOpen = false;
  state.authError = '';
  saveState();
  loadUserState();
  renderApp();
};

window.handleLoginSubmit = function(e) {
  if (e) e.preventDefault();
  const email = document.getElementById('login_email')?.value?.trim()?.toLowerCase();
  const password = document.getElementById('login_password')?.value;

  if (!email || !password) {
    state.authError = 'Please enter both email and password.';
    renderApp();
    return;
  }

  const user = state.users[email];
  if (!user || user.password !== password) {
    state.authError = 'Invalid email or password. Please try again or create an account below.';
    renderApp();
    return;
  }

  state.currentUser = { name: user.name, email: user.email };
  state.isAuthModalOpen = false;
  state.authError = '';
  saveState();
  loadUserState();
  renderApp();
};

window.logoutUser = function() {
  state.currentUser = null;
  state.authError = '';
  saveState();
  loadUserState();
  renderApp();
};

// Global Event Binders
window.setTab = function(tabName) {
  state.activeTab = tabName;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderApp();
};

window.setCareerTrack = function(careerId) {
  state.selectedCareerId = careerId;
  state.activeTab = 'roadmaps';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderApp();
};

window.toggleNode = function(nodeId, e) {
  if (e) e.stopPropagation();
  toggleNodeCompletion(nodeId);
};

window.openTechModal = function(nodeId) {
  for (const key in ROADMAPS) {
    const found = ROADMAPS[key].find(n => n.id === nodeId);
    if (found) {
      state.activeTechModal = found;
      break;
    }
  }
  renderApp();
};

window.closeTechModal = function() {
  state.activeTechModal = null;
  renderApp();
};

function applyThemeClass() {
  if (state.isDarkTheme) {
    document.body.classList.add('dark-theme');
    document.documentElement.classList.add('dark');
  } else {
    document.body.classList.remove('dark-theme');
    document.documentElement.classList.remove('dark');
  }
}

window.toggleTheme = function() {
  state.isDarkTheme = !state.isDarkTheme;
  saveState();
  applyThemeClass();
  renderApp();
};

window.openQuiz = function() {
  state.isQuizOpen = true;
  state.quizStep = 0;
  state.quizAnswers = {};
  renderApp();
};

window.closeQuiz = function() {
  state.isQuizOpen = false;
  renderApp();
};

window.answerQuiz = function(key, value) {
  state.quizAnswers[key] = value;
  if (state.quizStep < 2) {
    state.quizStep++;
  } else {
    let rec = 'software-developer';
    if (state.quizAnswers.interest === 'visual') rec = 'frontend-developer';
    else if (state.quizAnswers.interest === 'server') rec = 'backend-developer';
    else if (state.quizAnswers.interest === 'ai') rec = 'ai-ml-engineer';
    else if (state.quizAnswers.interest === 'cloud') rec = 'cloud-engineer';
    else if (state.quizAnswers.interest === 'security') rec = 'cybersecurity';
    else if (state.quizAnswers.interest === 'data') rec = 'data-analyst-scientist';

    state.selectedCareerId = rec;
    state.isQuizOpen = false;
    state.activeTab = 'roadmaps';
  }
  renderApp();
};

// UI Component Renderers

function renderNavbar() {
  const currentPath = CAREER_PATHS.find(c => c.id === state.selectedCareerId) || CAREER_PATHS[0];

  return `
    <nav class="sticky top-0 z-40 glass-panel border-b border-emerald-100/80 bg-white/90 px-4 lg:px-8 py-3 transition-colors">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <!-- Logo with Book Icon (No 'Pro' badge) -->
        <div onclick="setTab('home')" class="flex items-center gap-3 cursor-pointer group">
          <div class="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20 group-hover:scale-105 transition-transform">
            ${getIconSvg('book', 'w-6 h-6')}
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-lg text-slate-900 tracking-tight">Fresher<span class="text-emerald-600">Roadmap</span></span>
            </div>
            <p class="text-xs text-slate-500 font-medium">Engineer Career Mastery</p>
          </div>
        </div>

        <!-- Desktop Navigation Tabs (No emoji on Job Ready) -->
        <div class="hidden md:flex items-center gap-1 bg-emerald-50/70 p-1.5 rounded-xl border border-emerald-100">
          <button onclick="setTab('home')" class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${state.activeTab === 'home' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-100/50'}">Home</button>
          <button onclick="setTab('roadmaps')" class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${state.activeTab === 'roadmaps' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-100/50'}">Roadmaps</button>
          <button onclick="setTab('technologies')" class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${state.activeTab === 'technologies' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-100/50'}">Technologies</button>
          <button onclick="setTab('resources')" class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${state.activeTab === 'resources' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-100/50'}">Resources</button>
          <button onclick="setTab('dashboard')" class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${state.activeTab === 'dashboard' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-100/50'}">Dashboard</button>
          <button onclick="setTab('job-readiness')" class="px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${state.activeTab === 'job-readiness' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' : 'text-emerald-800 hover:bg-emerald-100/60'}">
            <span>Job Ready</span>
            <span class="text-xs px-1.5 py-0.2 rounded-full bg-emerald-950/20 text-emerald-900 font-bold">${calculateJobReadinessScore()}%</span>
          </button>
        </div>

        <!-- Action Items (Login Button in top right corner) -->
        <div class="flex items-center gap-3">
          <!-- Quiz Trigger -->
          <button onclick="openQuiz()" class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:border-emerald-500 hover:bg-emerald-100 transition-colors">
            ${getIconSvg('search', 'w-4 h-4')}
            <span>Find My Path</span>
          </button>

          <!-- User Authentication Account Button in Top Right Corner -->
          ${state.currentUser ? `
            <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 shadow-sm">
              <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-black">${state.currentUser.name.charAt(0).toUpperCase()}</span>
              <span class="max-w-[90px] truncate">${state.currentUser.name}</span>
              <button onclick="logoutUser()" class="ml-1 text-[11px] text-slate-500 hover:text-red-600 font-semibold underline">Logout</button>
            </div>
          ` : `
            <button onclick="openAuthModal('login')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5">
              ${getIconSvg('user', 'w-4 h-4')}
              <span>Login</span>
            </button>
          `}

          <!-- Theme Toggle -->
          <button onclick="toggleTheme()" class="p-2 rounded-xl bg-slate-100 text-slate-700 hover:text-emerald-600 border border-slate-200 transition-colors" title="Toggle Light/Dark Theme">
            ${state.isDarkTheme ? getIconSvg('sun', 'w-5 h-5') : getIconSvg('moon', 'w-5 h-5')}
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Bar -->
      <div class="flex md:hidden items-center justify-around mt-3 pt-2 border-t border-slate-200 text-xs font-medium">
        <button onclick="setTab('home')" class="${state.activeTab === 'home' ? 'text-emerald-600 font-bold' : 'text-slate-600'}">Home</button>
        <button onclick="setTab('roadmaps')" class="${state.activeTab === 'roadmaps' ? 'text-emerald-600 font-bold' : 'text-slate-600'}">Roadmaps</button>
        <button onclick="setTab('technologies')" class="${state.activeTab === 'technologies' ? 'text-emerald-600 font-bold' : 'text-slate-600'}">Tech</button>
        <button onclick="setTab('dashboard')" class="${state.activeTab === 'dashboard' ? 'text-emerald-600 font-bold' : 'text-slate-600'}">Dashboard</button>
        <button onclick="setTab('job-readiness')" class="${state.activeTab === 'job-readiness' ? 'text-emerald-700 font-bold' : 'text-slate-600'}">Job Ready</button>
      </div>
    </nav>
  `;
}

function renderHero() {
  return `
    <section class="relative overflow-hidden pt-12 pb-16 px-4 lg:px-8">
      <!-- Ambient Glow Orbs - Green & Mint -->
      <div class="orb-glow-1 -top-20 -left-20"></div>
      <div class="orb-glow-2 top-40 right-0"></div>

      <div class="max-w-4xl mx-auto text-center space-y-6">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-sm">
          <span class="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Designed Specifically for Fresh Engineering Graduates
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
          Your Career.<br/>
          <span class="gradient-text-emerald">Your Roadmap.</span><br/>
          Your Future.
        </h1>

        <p class="text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          A structured technology roadmap designed to help fresher engineers learn the right skills, in the right order, and become industry-ready.
        </p>

        <!-- Hero Action Buttons -->
        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button onclick="setTab('roadmaps')" class="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all flex items-center gap-2">
            <span>Explore Roadmaps</span>
            ${getIconSvg('book', 'w-5 h-5')}
          </button>

          <button onclick="openQuiz()" class="px-6 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 font-bold text-base border border-emerald-200 hover:border-emerald-500 transition-all flex items-center gap-2 shadow-sm">
            <span>Find My Career Path</span>
            ${getIconSvg('search', 'w-5 h-5')}
          </button>

          <button onclick="setTab('dashboard')" class="px-6 py-3.5 rounded-xl bg-emerald-50/80 hover:bg-emerald-100 text-emerald-900 font-semibold text-base border border-emerald-200 transition-all">
            Start Learning
          </button>
        </div>

        <!-- Quick Metrics -->
        <div class="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 max-w-xl mx-auto">
          <div>
            <span class="block text-2xl font-black text-slate-900">7+</span>
            <span class="text-xs font-semibold text-slate-500">Career Tracks</span>
          </div>
          <div>
            <span class="block text-2xl font-black text-emerald-600">60+</span>
            <span class="text-xs font-semibold text-slate-500">Structured Tech Nodes</span>
          </div>
          <div>
            <span class="block text-2xl font-black text-emerald-700">100%</span>
            <span class="text-xs font-semibold text-slate-500">Fresher Focused</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Career Tracks Showcase Grid -->
    <section class="py-12 px-4 lg:px-8 max-w-7xl mx-auto border-t border-slate-200">
      <div class="text-center max-w-3xl mx-auto mb-10">
        <h2 class="text-3xl font-extrabold text-slate-900">Select Your Engineering Path</h2>
        <p class="text-slate-600 mt-2">Tailored learning progressions created to bridge the gap between engineering college syllabus and actual job requirements.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${CAREER_PATHS.map(path => {
          const progress = getTrackProgress(path.id);
          return `
            <div onclick="setCareerTrack('${path.id}')" class="glass-panel p-6 rounded-2xl border border-slate-200 bg-white hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10 transition-all cursor-pointer group hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between">
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    ${getIconSvg(path.icon, 'w-6 h-6')}
                  </div>
                  <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${path.badge}</span>
                </div>

                <div>
                  <h3 class="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">${path.title}</h3>
                  <p class="text-sm text-slate-600 mt-2 leading-relaxed">${path.description}</p>
                </div>
              </div>

              <!-- Track Progress Bar -->
              <div class="mt-6 pt-4 border-t border-slate-100">
                <div class="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span class="text-slate-500">Track Progress</span>
                  <span class="text-emerald-700 font-bold">${progress}%</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style="width: ${progress}%"></div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderRoadmapView() {
  const currentPath = CAREER_PATHS.find(c => c.id === state.selectedCareerId) || CAREER_PATHS[0];
  const nodes = ROADMAPS[state.selectedCareerId] || [];
  const progress = getTrackProgress(state.selectedCareerId);
  const completedCount = nodes.filter(n => state.completedNodes.has(n.id)).length;

  return `
    <section class="py-8 px-4 lg:px-8 max-w-7xl mx-auto">
      
      <!-- Track Switcher Pills -->
      <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
        ${CAREER_PATHS.map(path => `
          <button onclick="setCareerTrack('${path.id}')" class="whitespace-nowrap px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${state.selectedCareerId === path.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25' : 'bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200'}">
            ${getIconSvg(path.icon, 'w-4 h-4')}
            <span>${path.title}</span>
          </button>
        `).join('')}
      </div>

      <!-- Selected Roadmap Header Card -->
      <div class="glass-panel p-6 sm:p-8 rounded-2xl border border-emerald-100 bg-white mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div class="space-y-2 max-w-2xl">
          <div class="flex items-center gap-3">
            <span class="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-widest">${currentPath.badge}</span>
            <span class="text-xs text-slate-500 font-medium">${nodes.length} Key Technology Nodes</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-black text-slate-900">${currentPath.title} Roadmap</h1>
          <p class="text-slate-600 text-sm leading-relaxed">${currentPath.description}</p>
        </div>

        <!-- Overall Progress Box -->
        <div class="bg-emerald-50/80 p-5 rounded-xl border border-emerald-200 min-w-[240px] text-center space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Skill Completion</span>
            <span class="text-emerald-700 font-mono font-bold">${completedCount} / ${nodes.length}</span>
          </div>
          <div class="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style="width: ${progress}%"></div>
          </div>
          <p class="text-xs text-slate-600 font-medium pt-1">${progress === 100 ? '🎉 Track 100% Mastered!' : `${100 - progress}% remaining to become job-ready`}</p>
        </div>
      </div>

      <!-- Roadmap Flow Legend -->
      <div class="flex flex-wrap items-center justify-between gap-4 bg-emerald-50/40 p-4 rounded-xl border border-emerald-100 mb-8 text-xs font-semibold text-slate-600">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-emerald-600"></span>
          <span>Completed Skill</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Recommended Next Target</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-slate-300"></span>
          <span>Pending Milestone</span>
        </div>
        <div class="text-slate-500">
          💡 Click any technology node for detailed syllabus & resources.
        </div>
      </div>

      <!-- Interactive Connected Node List Visualizer -->
      <div class="relative space-y-6">
        ${nodes.map((node, index) => {
          const isCompleted = state.completedNodes.has(node.id);
          const nextTargetNode = getNextRecommendedSkill(state.selectedCareerId);
          const isNextTarget = nextTargetNode && nextTargetNode.id === node.id;
          const stageInfo = ROADMAP_STAGES.find(s => s.id === node.stage) || { title: node.stage };

          return `
            <div class="relative pl-12 sm:pl-16">
              
              <!-- Vertical Timeline Connecting Line -->
              ${index < nodes.length - 1 ? `<div class="node-line-vertical"></div>` : ''}

              <!-- Timeline Node Marker Icon -->
              <div onclick="toggleNode('${node.id}', event)" class="absolute left-0 top-3 w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center cursor-pointer transition-all z-10 ${isCompleted ? 'bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/30' : isNextTarget ? 'bg-emerald-500 text-white font-bold pulse-active' : 'bg-white text-slate-600 border border-slate-300 hover:border-emerald-500'}" title="${isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}">
                ${isCompleted ? getIconSvg('check', 'w-5 h-5') : `<span class="font-mono text-sm">${index + 1}</span>`}
              </div>

              <!-- Technology Node Card -->
              <div onclick="openTechModal('${node.id}')" class="glass-panel p-5 sm:p-6 rounded-2xl border ${isCompleted ? 'border-emerald-300 bg-emerald-50/40' : isNextTarget ? 'border-emerald-500 bg-emerald-50/80 shadow-lg shadow-emerald-500/10' : 'border-slate-200 bg-white'} hover:border-emerald-400 transition-all cursor-pointer group">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  <div class="space-y-2 max-w-3xl">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">${stageInfo.title}</span>
                      <span class="text-[10px] font-semibold px-2 py-0.5 rounded ${node.level === 'Beginner' ? 'bg-blue-50 text-blue-700 border border-blue-200' : node.level === 'Intermediate' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'}">${node.level}</span>
                      <span class="text-xs text-slate-500 font-mono flex items-center gap-1">⏱️ ${node.estimatedDuration}</span>
                    </div>

                    <h3 class="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-3">
                      <span>${node.name}</span>
                      ${isCompleted ? `<span class="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">✓ Mastered</span>` : ''}
                      ${isNextTarget && !isCompleted ? `<span class="text-xs font-bold px-2 py-0.5 rounded bg-emerald-600 text-white border border-emerald-500">🎯 Focus Skill</span>` : ''}
                    </h3>

                    <p class="text-sm text-slate-600 leading-relaxed">${node.whyImportant}</p>

                    <!-- Key Concepts Tags -->
                    <div class="flex flex-wrap gap-1.5 pt-2">
                      ${node.keyConcepts.map(concept => `
                        <span class="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">${concept}</span>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Actions Column -->
                  <div class="flex sm:flex-col items-center justify-between sm:justify-center gap-3 border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-6">
                    <button onclick="toggleNode('${node.id}', event)" class="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${isCompleted ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200' : 'bg-slate-100 text-slate-800 hover:bg-emerald-600 hover:text-white border border-slate-300'}">
                      ${isCompleted ? '✓ Completed' : 'Mark Complete'}
                    </button>
                    <span class="text-xs font-semibold text-emerald-700 hover:underline">Syllabus Details →</span>
                  </div>

                </div>
              </div>

            </div>
          `;
        }).join('')}
      </div>

    </section>
  `;
}

function renderTechnologyExplorer() {
  let allTech = [];
  for (const careerId in ROADMAPS) {
    allTech = allTech.concat(ROADMAPS[careerId]);
  }

  // Filter tech
  let filtered = allTech.filter(tech => {
    const matchesSearch = state.searchQuery === '' || tech.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || tech.whatToLearn.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesDifficulty = state.filterDifficulty === 'all' || tech.level.toLowerCase() === state.filterDifficulty.toLowerCase();
    const isCompleted = state.completedNodes.has(tech.id);
    const matchesStatus = state.filterStatus === 'all' || (state.filterStatus === 'completed' && isCompleted) || (state.filterStatus === 'pending' && !isCompleted);
    return matchesSearch && matchesDifficulty && matchesStatus;
  });

  return `
    <section class="py-8 px-4 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <h1 class="text-3xl font-extrabold text-slate-900">Technology Knowledge Base</h1>
        <p class="text-slate-600 text-sm">Explore all core engineering technologies, prerequisites, learning outcomes, and practical projects.</p>
      </div>

      <!-- Search & Filter Control Bar -->
      <div class="glass-panel p-4 rounded-2xl border border-emerald-100 bg-white shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        
        <!-- Search Input -->
        <div class="relative w-full md:w-96">
          <input type="text" value="${state.searchQuery}" oninput="state.searchQuery = this.value; renderApp();" placeholder="Search React, Python, Docker, SQL..." class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 text-sm border border-slate-200 focus:border-emerald-500 focus:outline-none" />
          <div class="absolute left-3 top-3 text-slate-400">
            ${getIconSvg('search', 'w-4 h-4')}
          </div>
        </div>

        <!-- Filter Dropdowns -->
        <div class="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          <select onchange="state.filterDifficulty = this.value; renderApp();" class="px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-800 text-xs font-semibold border border-slate-200 focus:outline-none">
            <option value="all" ${state.filterDifficulty === 'all' ? 'selected' : ''}>All Difficulty Levels</option>
            <option value="beginner" ${state.filterDifficulty === 'beginner' ? 'selected' : ''}>Beginner</option>
            <option value="intermediate" ${state.filterDifficulty === 'intermediate' ? 'selected' : ''}>Intermediate</option>
            <option value="advanced" ${state.filterDifficulty === 'advanced' ? 'selected' : ''}>Advanced</option>
          </select>

          <select onchange="state.filterStatus = this.value; renderApp();" class="px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-800 text-xs font-semibold border border-slate-200 focus:outline-none">
            <option value="all" ${state.filterStatus === 'all' ? 'selected' : ''}>All Statuses</option>
            <option value="completed" ${state.filterStatus === 'completed' ? 'selected' : ''}>Completed Skills</option>
            <option value="pending" ${state.filterStatus === 'pending' ? 'selected' : ''}>Pending Skills</option>
          </select>

        </div>

      </div>

      <!-- Results Count -->
      <div class="text-xs text-slate-500 font-semibold">
        Showing ${filtered.length} matching technologies
      </div>

      <!-- Tech Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filtered.map(tech => {
          const isCompleted = state.completedNodes.has(tech.id);

          return `
            <div class="glass-panel p-6 rounded-2xl border ${isCompleted ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} hover:border-emerald-500 transition-all flex flex-col justify-between group shadow-sm">
              <div class="space-y-4">
                
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-bold px-2.5 py-0.5 rounded ${tech.level === 'Beginner' ? 'bg-blue-50 text-blue-700 border border-blue-200' : tech.level === 'Intermediate' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'}">${tech.level}</span>
                  <button onclick="toggleNode('${tech.id}', event)" class="p-1.5 rounded-lg border transition-colors ${isCompleted ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-100 text-slate-500 border-slate-200 hover:text-slate-900'}">
                    ${getIconSvg('check', 'w-4 h-4')}
                  </button>
                </div>

                <div>
                  <h3 onclick="openTechModal('${tech.id}')" class="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors cursor-pointer">${tech.name}</h3>
                  <p class="text-xs text-slate-600 mt-2 line-clamp-2">${tech.whyImportant}</p>
                </div>

                <!-- Prerequisites -->
                <div class="text-xs space-y-1">
                  <span class="text-slate-500 font-semibold block">Prerequisites:</span>
                  <div class="flex flex-wrap gap-1">
                    ${tech.prerequisites.map(p => `<span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[11px] font-mono border border-emerald-200">${p}</span>`).join('')}
                  </div>
                </div>

              </div>

              <div class="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                <span class="text-slate-500 font-mono">⏱️ ${tech.estimatedDuration}</span>
                <button onclick="openTechModal('${tech.id}')" class="text-emerald-700 font-bold hover:underline">Explore Syllabus →</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

    </section>
  `;
}

function renderDashboard() {
  const currentPath = CAREER_PATHS.find(c => c.id === state.selectedCareerId) || CAREER_PATHS[0];
  const nodes = ROADMAPS[state.selectedCareerId] || [];
  const trackProgress = getTrackProgress(state.selectedCareerId);
  const completedCount = nodes.filter(n => state.completedNodes.has(n.id)).length;
  const remainingCount = nodes.length - completedCount;
  const nextSkill = getNextRecommendedSkill(state.selectedCareerId);
  const jobScore = calculateJobReadinessScore();

  return `
    <section class="py-8 px-4 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      <!-- Dashboard Title Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900">Learner Dashboard</h1>
          <p class="text-slate-600 text-sm mt-1">Track your engineering skill acquisition, project milestones, and job readiness score.</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-slate-600">Current Track:</span>
          <select onchange="setCareerTrack(this.value)" class="px-3.5 py-2 rounded-xl bg-white text-emerald-800 text-xs font-bold border border-emerald-200 focus:outline-none">
            ${CAREER_PATHS.map(p => `<option value="${p.id}" ${p.id === state.selectedCareerId ? 'selected' : ''}>${p.title}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Top Metric Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <!-- Track Completion Card -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-100 bg-white space-y-2 shadow-sm">
          <span class="text-xs text-slate-500 font-semibold block uppercase tracking-wider">Roadmap Progress</span>
          <div class="flex items-baseline justify-between">
            <span class="text-3xl font-extrabold text-slate-900">${trackProgress}%</span>
            <span class="text-xs font-bold text-emerald-700">${completedCount}/${nodes.length} Completed</span>
          </div>
          <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style="width: ${trackProgress}%"></div>
          </div>
        </div>

        <!-- Remaining Skills Card -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-100 bg-white space-y-2 shadow-sm">
          <span class="text-xs text-slate-500 font-semibold block uppercase tracking-wider">Technologies Remaining</span>
          <div class="flex items-baseline justify-between">
            <span class="text-3xl font-extrabold text-emerald-600">${remainingCount}</span>
            <span class="text-xs font-medium text-slate-500">Skills to master</span>
          </div>
          <p class="text-xs text-slate-600 font-mono">Current stage: ${nextSkill ? nextSkill.stage : 'Mastered'}</p>
        </div>

        <!-- Total Completed Skills Count -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-100 bg-white space-y-2 shadow-sm">
          <span class="text-xs text-slate-500 font-semibold block uppercase tracking-wider">Total Skills Mastered</span>
          <div class="flex items-baseline justify-between">
            <span class="text-3xl font-extrabold text-emerald-700">${state.completedNodes.size}</span>
            <span class="text-xs text-slate-500">Across all tracks</span>
          </div>
          <p class="text-xs text-slate-600 font-mono">Streak: Active learner</p>
        </div>

        <!-- Job Readiness Percentage -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 space-y-2 shadow-sm">
          <span class="text-xs text-emerald-800 font-semibold block uppercase tracking-wider">Job Readiness Score</span>
          <div class="flex items-baseline justify-between">
            <span class="text-3xl font-extrabold text-emerald-900">${jobScore}%</span>
            <span class="text-xs font-bold text-emerald-800">${state.completedChecklist.size}/${JOB_READINESS_CHECKLIST.length} Items</span>
          </div>
          <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style="width: ${jobScore}%"></div>
          </div>
        </div>

      </div>

      <!-- Action Card: Recommended Next Target Skill -->
      ${nextSkill ? `
        <div class="glass-panel p-6 sm:p-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div class="space-y-3 max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold">
              🎯 Recommended Next Skill for Freshers
            </div>
            <h2 class="text-2xl font-black text-slate-900">${nextSkill.name}</h2>
            <p class="text-sm text-slate-600 leading-relaxed">${nextSkill.whyImportant}</p>
            <div class="flex flex-wrap gap-2 text-xs font-mono text-slate-500">
              <span>Duration: ${nextSkill.estimatedDuration}</span>
              <span>•</span>
              <span>Level: ${nextSkill.level}</span>
            </div>
          </div>

          <button onclick="openTechModal('${nextSkill.id}')" class="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 whitespace-nowrap">
            <span>Open Syllabus & Resources</span>
            ${getIconSvg('external-link', 'w-4 h-4')}
          </button>
        </div>
      ` : ''}

      <!-- Detailed Breakdown of Current Roadmap -->
      <div class="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-6 shadow-sm">
        <h3 class="text-xl font-bold text-slate-900">${currentPath.title} Progress Overview</h3>

        <div class="space-y-3">
          ${nodes.map(node => {
            const isDone = state.completedNodes.has(node.id);
            return `
              <div onclick="openTechModal('${node.id}')" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-400 flex items-center justify-between gap-4 cursor-pointer transition-colors">
                <div class="flex items-center gap-3">
                  <div onclick="toggleNode('${node.id}', event)" class="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500 border border-slate-300'}">
                    ${isDone ? '✓' : ''}
                  </div>
                  <div>
                    <span class="text-sm font-bold text-slate-900 block">${node.name}</span>
                    <span class="text-xs text-slate-500">${node.level} • ${node.estimatedDuration}</span>
                  </div>
                </div>

                <span class="text-xs font-semibold px-2.5 py-1 rounded ${isDone ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-slate-200 text-slate-600'}">
                  ${isDone ? 'Completed' : 'Pending'}
                </span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

    </section>
  `;
}

function renderResourcesHub() {
  return `
    <section class="py-8 px-4 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <h1 class="text-3xl font-extrabold text-slate-900">Recommended Fresher Learning Resources</h1>
        <p class="text-slate-600 text-sm">Free platforms, official documentation, YouTube channels, and practice sites curated for fresher engineers.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${LEARNING_RESOURCES_DIRECTORY.map(cat => `
          <div class="glass-panel p-6 rounded-2xl border border-emerald-100 bg-white space-y-4 shadow-sm">
            <div class="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                ${getIconSvg(cat.icon, 'w-5 h-5')}
              </div>
              <h2 class="text-xl font-bold text-slate-900">${cat.category}</h2>
            </div>

            <div class="space-y-3">
              ${cat.items.map(item => `
                <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 block transition-all group">
                  <div class="flex items-center justify-between">
                    <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-2">
                      <span>${item.name}</span>
                      ${getIconSvg('external-link', 'w-4 h-4 opacity-50 group-hover:opacity-100 text-emerald-600')}
                    </h3>
                  </div>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">${item.description}</p>
                </a>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

    </section>
  `;
}

function renderJobReadiness() {
  const autoChecklist = evaluateAutoChecklist();
  const score = calculateJobReadinessScore();
  const completedCount = autoChecklist.size;
  const totalCount = JOB_READINESS_CHECKLIST.length;

  let statusBadge = { label: "Getting Started", color: "text-slate-800", bg: "bg-slate-100 border-slate-200" };
  if (score >= 80) statusBadge = { label: "Fully Interview Ready", color: "text-emerald-800", bg: "bg-emerald-100 border-emerald-300" };
  else if (score >= 50) statusBadge = { label: "Strong Intermediate Progress", color: "text-emerald-900", bg: "bg-emerald-50 border-emerald-200" };

  return `
    <section class="py-8 px-4 lg:px-8 max-w-5xl mx-auto space-y-8">
      
      <!-- Header Banner (No Emoji) -->
      <div class="glass-panel p-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-emerald-100/50 space-y-6 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <span class="text-xs font-bold px-3 py-1 rounded-full ${statusBadge.bg} ${statusBadge.color} border uppercase tracking-wider">${statusBadge.label}</span>
            <h1 class="text-3xl font-black text-slate-900">Job Readiness Checklist</h1>
            <p class="text-slate-600 text-sm max-w-xl">Milestones are automatically verified as you progress through learning nodes, complete technical paths, and register your profile.</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-emerald-200 text-center min-w-[180px] shadow-sm">
            <span class="text-4xl font-black text-emerald-700 block">${score}%</span>
            <span class="text-xs text-slate-500 font-semibold">${completedCount} of ${totalCount} Verified</span>
          </div>
        </div>

        <!-- Progress Gauge -->
        <div class="w-full h-3 rounded-full bg-slate-200 overflow-hidden border border-slate-200">
          <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500" style="width: ${score}%"></div>
        </div>
      </div>

      <!-- Checklist Items Grid (Automated Verification - No Manual Click) -->
      <div class="glass-panel p-6 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 class="text-xl font-bold text-slate-900">Fresher Career Milestones</h2>
          <span class="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">Auto-Verified Requirements</span>
        </div>

        <div class="space-y-3">
          ${JOB_READINESS_CHECKLIST.map(item => {
            const isVerified = autoChecklist.has(item.id);

            return `
              <div class="p-4 rounded-xl border ${isVerified ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 bg-slate-50/50'} flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all">
                <div class="flex items-center gap-3.5">
                  <div class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold ${isVerified ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' : 'border-slate-300 bg-white text-slate-400'}">
                    ${isVerified ? '✓' : '⏳'}
                  </div>
                  <div>
                    <span class="text-sm font-semibold ${isVerified ? 'text-emerald-900 font-bold' : 'text-slate-700'}">${item.label}</span>
                    ${!isVerified ? `<p class="text-xs text-slate-500 mt-0.5">Requirement: Complete corresponding roadmap nodes or register user profile to unlock.</p>` : ''}
                  </div>
                </div>

                <div class="flex items-center gap-2 self-end sm:self-auto">
                  <span class="text-[10px] font-bold px-2.5 py-0.5 rounded ${isVerified ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-200 text-slate-600 border border-slate-300'} uppercase tracking-wider">
                    ${isVerified ? 'Auto-Verified ✓' : 'Pending'}
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

    </section>
  `;
}

function renderAuthModal() {
  if (!state.isAuthModalOpen) return '';

  const isLogin = state.authMode === 'login';

  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div class="w-full max-w-md glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-200 bg-white space-y-6 relative shadow-2xl animate-fade-in">
        
        <button onclick="closeAuthModal()" class="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors">
          ${getIconSvg('x', 'w-5 h-5')}
        </button>

        <div class="space-y-1">
          <span class="text-xs font-extrabold text-emerald-700 uppercase tracking-wider">${isLogin ? 'User Access' : 'Create Account'}</span>
          <h2 class="text-2xl font-black text-slate-900">${isLogin ? 'Log In to FresherRoadmap' : 'Register New Account'}</h2>
          <p class="text-xs text-slate-500">${isLogin ? 'Access your individual learning progression and roadmap milestones.' : 'Register your account to track your personalized engineering roadmap.'}</p>
        </div>

        ${state.authError ? `
          <div class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 flex items-center gap-2">
            <span>⚠️ ${state.authError}</span>
          </div>
        ` : ''}

        ${isLogin ? `
          <form onsubmit="handleLoginSubmit(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input type="email" id="login_email" required placeholder="engineer@example.com" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <input type="password" id="login_password" required placeholder="••••••••" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none" />
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all">
              Log In
            </button>
          </form>

          <div class="pt-4 border-t border-slate-100 text-center">
            <p class="text-xs text-slate-600">
              Don't have an account? 
              <button onclick="setAuthMode('register')" class="font-bold text-emerald-700 hover:underline ml-1">Register here</button>
            </p>
          </div>
        ` : `
          <form onsubmit="handleRegisterSubmit(event)" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input type="text" id="reg_name" required placeholder="Alex Morgan" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input type="email" id="reg_email" required placeholder="engineer@example.com" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Create Password</label>
              <input type="password" id="reg_password" required placeholder="••••••••" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
              <input type="password" id="reg_confirm_password" required placeholder="••••••••" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none" />
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all">
              Create Account & Log In
            </button>
          </form>

          <div class="pt-4 border-t border-slate-100 text-center">
            <p class="text-xs text-slate-600">
              Already have an account? 
              <button onclick="setAuthMode('login')" class="font-bold text-emerald-700 hover:underline ml-1">Log in here</button>
            </p>
          </div>
        `}

      </div>
    </div>
  `;
}

function renderFresherAdviceSection() {
  return `
    <section class="py-12 px-4 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 mt-12">
      <div class="glass-panel p-8 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-emerald-100/40 relative overflow-hidden space-y-8 shadow-sm">
        
        <div class="max-w-3xl space-y-3">
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">Fresher Career Strategy</span>
          <h2 class="text-3xl font-extrabold text-slate-900">Don't Learn Everything — Learn What Your Career Needs.</h2>
          <p class="text-slate-600 text-sm leading-relaxed">
            One of the biggest mistakes engineering freshers make is trying to learn every framework, tool, and buzzword at once. Real engineering hiring managers look for <strong>depth in core fundamentals</strong>, clean code hygiene, and 2-3 solid end-to-end projects.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
            <span class="text-2xl">🧠</span>
            <h3 class="text-base font-bold text-slate-900">1. Master 1 Core Language</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Pick Python, Java, or JavaScript and understand memory, OOP, and data structures thoroughly before hopping between languages.</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
            <span class="text-2xl">🛠️</span>
            <h3 class="text-base font-bold text-slate-900">2. Build End-to-End Projects</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Two hosted applications with database, authentication, and clean UI beat ten simple tutorial clones.</p>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-2">
            <span class="text-2xl">🎯</span>
            <h3 class="text-base font-bold text-slate-900">3. Follow the Sequence</h3>
            <p class="text-xs text-slate-600 leading-relaxed">Never skip fundamentals to jump straight into advanced AI or Cloud tools without understanding underlying basics.</p>
          </div>
        </div>

      </div>
    </section>
  `;
}

// 4-Step Progression Section requested for the bottom of Home Page
function renderHomeMilestoneSection() {
  return `
    <section class="py-12 px-4 lg:px-8 max-w-7xl mx-auto border-t border-slate-200 mt-8">
      <div class="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <span class="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">Fresher Execution Progression</span>
        <h2 class="text-3xl font-extrabold text-slate-900">Career Milestone Roadmap</h2>
        <p class="text-slate-600 text-sm">Follow this precise 4-step sequence to build production skills and transition smoothly into engineering roles.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <!-- 1. FUNDAMENTALS -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-300 bg-emerald-50/50 hover:shadow-xl hover:shadow-emerald-500/10 transition-all flex flex-col justify-between relative overflow-hidden group">
          <div class="space-y-4 relative z-10">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center text-lg shadow-md shadow-emerald-600/20">
                ✓
              </div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                <span>Completed</span>
                <span>✓</span>
              </span>
            </div>

            <div>
              <span class="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider block">Step 1</span>
              <h3 class="text-lg font-black text-slate-900 mt-1">1. FUNDAMENTALS</h3>
              <p class="text-sm font-semibold text-emerald-900 mt-2 bg-white/90 p-3 rounded-xl border border-emerald-200 font-mono shadow-sm">
                HTML5 → CSS3 → JavaScript
              </p>
            </div>
          </div>

          <div class="mt-6 pt-3 border-t border-emerald-200/80 flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>Foundational Core</span>
            <span class="text-emerald-700 font-bold">100% Complete</span>
          </div>
        </div>

        <!-- 2. CORE FRAMEWORK -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-400 bg-white hover:shadow-xl hover:shadow-emerald-500/10 transition-all flex flex-col justify-between relative overflow-hidden group pulse-active">
          <div class="space-y-4 relative z-10">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-xl bg-emerald-500 text-white font-black flex items-center justify-center text-lg shadow-md shadow-emerald-500/20">
                2
              </div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white border border-emerald-500 flex items-center gap-1">
                <span>In Progress</span>
                <span class="animate-pulse">⚡</span>
              </span>
            </div>

            <div>
              <span class="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider block">Step 2</span>
              <h3 class="text-lg font-black text-slate-900 mt-1">2. CORE FRAMEWORK</h3>
              <p class="text-sm font-semibold text-emerald-800 mt-2 bg-emerald-50/80 p-3 rounded-xl border border-emerald-200 font-mono">
                React.js & State Management
              </p>
            </div>
          </div>

          <div class="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>Active Focus</span>
            <span class="text-emerald-700 font-bold">Current Target</span>
          </div>
        </div>

        <!-- 3. ADVANCED ARCHITECTURE -->
        <div class="glass-panel p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition-all flex flex-col justify-between relative overflow-hidden group">
          <div class="space-y-4 relative z-10">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 font-black flex items-center justify-center text-lg border border-slate-200">
                3
              </div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
                <span>Next Up</span>
                <span>🎯</span>
              </span>
            </div>

            <div>
              <span class="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider block">Step 3</span>
              <h3 class="text-lg font-black text-slate-900 mt-1">3. ADVANCED ARCHITECTURE</h3>
              <p class="text-sm font-semibold text-slate-700 mt-2 bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono">
                TypeScript & Next.js SSR
              </p>
            </div>
          </div>

          <div class="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Upcoming Stage</span>
            <span class="text-slate-600 font-bold">Stage 3</span>
          </div>
        </div>

        <!-- 4. JOB READY MILESTONE -->
        <div class="glass-panel p-6 rounded-2xl border border-emerald-600 bg-gradient-to-br from-emerald-600 to-teal-700 text-white hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden group shadow-md">
          <div class="space-y-4 relative z-10">
            <div class="flex items-center justify-between">
              <div class="w-10 h-10 rounded-xl bg-white/20 text-white font-black flex items-center justify-center text-lg backdrop-blur-sm">
                🚀
              </div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-sm">
                Target
              </span>
            </div>

            <div>
              <span class="text-xs font-mono text-emerald-100 font-bold uppercase tracking-wider block">Step 4</span>
              <h3 class="text-lg font-black text-white mt-1">4. JOB READY MILESTONE</h3>
              <p class="text-sm font-semibold text-white mt-2 bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 font-mono">
                Projects + ATS Resume + Interviews
              </p>
            </div>
          </div>

          <div class="mt-6 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-medium text-emerald-100">
            <span>Career Goal</span>
            <span class="text-white font-bold">Get Hired 🎯</span>
          </div>
        </div>

      </div>
    </section>
  `;
}

function renderTechModal() {
  if (!state.activeTechModal) return '';
  const node = state.activeTechModal;
  const isCompleted = state.completedNodes.has(node.id);

  return `
    <div class="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm transition-opacity">
      <div class="w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-emerald-100 p-6 sm:p-8 space-y-6 animate-slide-in relative shadow-2xl">
        
        <!-- Close Button -->
        <button onclick="closeTechModal()" class="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors">
          ${getIconSvg('x', 'w-5 h-5')}
        </button>

        <div class="space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">${node.category}</span>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded ${node.level === 'Beginner' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-purple-50 text-purple-700 border border-purple-200'}">${node.level}</span>
            <span class="text-xs text-slate-500 font-mono">⏱️ ${node.estimatedDuration}</span>
          </div>

          <h2 class="text-3xl font-black text-slate-900">${node.name}</h2>
        </div>

        <!-- Completion Toggle Banner -->
        <div class="p-4 rounded-xl ${isCompleted ? 'bg-emerald-50 border border-emerald-300' : 'bg-slate-50 border border-slate-200'} flex items-center justify-between gap-4">
          <div>
            <span class="text-sm font-bold ${isCompleted ? 'text-emerald-800' : 'text-slate-800'} block">
              ${isCompleted ? '✓ Skill Completed' : 'Pending Skill'}
            </span>
            <span class="text-xs text-slate-600">Marking complete updates your overall progress percentage.</span>
          </div>
          <button onclick="toggleNode('${node.id}', event); closeTechModal();" class="px-4 py-2 rounded-xl text-xs font-bold ${isCompleted ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-emerald-600 text-white hover:bg-emerald-700'} transition-all shadow-sm">
            ${isCompleted ? 'Mark Incomplete' : 'Mark Completed'}
          </button>
        </div>

        <!-- Why Important -->
        <div class="space-y-2">
          <h3 class="text-sm font-extrabold text-emerald-700 uppercase tracking-wider">Why It Is Important</h3>
          <p class="text-sm text-slate-700 leading-relaxed">${node.whyImportant}</p>
        </div>

        <!-- Prerequisites -->
        <div class="space-y-2">
          <h3 class="text-sm font-extrabold text-emerald-700 uppercase tracking-wider">Prerequisites</h3>
          <div class="flex flex-wrap gap-2">
            ${node.prerequisites.map(p => `<span class="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-mono border border-emerald-200">${p}</span>`).join('')}
          </div>
        </div>

        <!-- What to Learn & Key Concepts -->
        <div class="space-y-2">
          <h3 class="text-sm font-extrabold text-emerald-700 uppercase tracking-wider">Syllabus & Core Topics</h3>
          <p class="text-sm text-slate-800 leading-relaxed font-mono bg-slate-50 p-4 rounded-xl border border-slate-200">${node.whatToLearn}</p>
        </div>

        <!-- Practice & Project Suggestion -->
        <div class="space-y-2">
          <h3 class="text-sm font-extrabold text-emerald-700 uppercase tracking-wider">Recommended Practice Project</h3>
          <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
            ${node.practiceProjects.map(proj => `<p class="text-sm font-semibold text-emerald-900">💡 ${proj}</p>`).join('')}
          </div>
        </div>

        <!-- Recommended Learning Resources -->
        <div class="space-y-3 pt-2">
          <h3 class="text-sm font-extrabold text-emerald-700 uppercase tracking-wider">Curated Learning Resources</h3>
          <div class="space-y-2">
            ${node.recommendedResources.map(res => `
              <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 text-xs font-semibold text-slate-900 flex items-center justify-between transition-colors">
                <span>${res.name} (${res.type})</span>
                ${getIconSvg('external-link', 'w-4 h-4 text-emerald-600')}
              </a>
            `).join('')}
          </div>
        </div>

      </div>
    </div>
  `;
}

function renderCareerQuizModal() {
  if (!state.isQuizOpen) return '';

  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div class="w-full max-w-xl glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-100 bg-white space-y-6 relative shadow-2xl">
        
        <button onclick="closeQuiz()" class="absolute top-6 right-6 text-slate-400 hover:text-slate-900">
          ${getIconSvg('x', 'w-5 h-5')}
        </button>

        <div class="space-y-1">
          <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">Step ${state.quizStep + 1} of 3</span>
          <h2 class="text-2xl font-black text-slate-900">Find Your Ideal Engineering Path</h2>
        </div>

        ${state.quizStep === 0 ? `
          <div class="space-y-4">
            <p class="text-sm text-slate-600">What aspect of engineering excites you the most?</p>
            <div class="space-y-2.5">
              <button onclick="answerQuiz('interest', 'visual')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🎨 Building visual interfaces, web apps, and user experiences</button>
              <button onclick="answerQuiz('interest', 'server')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">⚡ Designing scalable server APIs, databases, and microservices</button>
              <button onclick="answerQuiz('interest', 'ai')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🤖 Training Machine Learning models, Generative AI, and data math</button>
              <button onclick="answerQuiz('interest', 'cloud')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">☁️ Cloud architecture, DevOps pipelines, Docker & Kubernetes</button>
              <button onclick="answerQuiz('interest', 'security')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🛡️ Cybersecurity, ethical hacking, and protecting networks</button>
              <button onclick="answerQuiz('interest', 'data')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">📊 Analyzing data trends, SQL queries, and BI dashboards</button>
            </div>
          </div>
        ` : state.quizStep === 1 ? `
          <div class="space-y-4">
            <p class="text-sm text-slate-600">What is your current programming confidence level?</p>
            <div class="space-y-2.5">
              <button onclick="answerQuiz('level', 'beginner')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🌱 Complete beginner - basic C / C++ or college theory</button>
              <button onclick="answerQuiz('level', 'intermediate')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🌿 Intermediate - comfortable writing syntax in Python/JS/Java</button>
              <button onclick="answerQuiz('level', 'ready')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🌳 Advanced - built basic projects, preparing for campus drives</button>
            </div>
          </div>
        ` : `
          <div class="space-y-4">
            <p class="text-sm text-slate-600">What is your primary career target?</p>
            <div class="space-y-2.5">
              <button onclick="answerQuiz('goal', 'product')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">🏢 Product Startups & Big Tech MNCs</button>
              <button onclick="answerQuiz('goal', 'generalist')" class="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-sm font-semibold text-slate-800 transition-colors">💼 General Software Engineering / IT Consultant</button>
            </div>
          </div>
        `}

      </div>
    </div>
  `;
}

function renderFooter() {
  return `
    <footer class="border-t border-emerald-900/30 bg-slate-950 text-slate-300 py-12 px-4 lg:px-8 mt-20">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div class="space-y-2">
          <div class="flex items-center justify-center md:justify-start gap-2">
            <div class="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold">
              ${getIconSvg('book', 'w-5 h-5')}
            </div>
            <span class="text-lg font-black text-white">Fresher<span class="text-emerald-400">Roadmap</span></span>
          </div>
          <p class="text-xs text-slate-400">“Learn. Build. Deploy. Get Hired.” — A structured path for fresher engineers.</p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
          <button onclick="setTab('home')" class="hover:text-emerald-400 transition-colors">Home</button>
          <button onclick="setTab('roadmaps')" class="hover:text-emerald-400 transition-colors">Roadmaps</button>
          <button onclick="setTab('resources')" class="hover:text-emerald-400 transition-colors">Resources</button>
          <button onclick="setTab('job-readiness')" class="hover:text-emerald-400 transition-colors">Job Readiness</button>
          <a href="https://github.com" target="_blank" class="hover:text-emerald-400 transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" class="hover:text-emerald-400 transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  `;
}

// Main Render Dispatcher
function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  let mainContent = '';
  if (state.activeTab === 'home') {
    mainContent = renderHero() + renderFresherAdviceSection() + renderHomeMilestoneSection();
  } else if (state.activeTab === 'roadmaps') {
    mainContent = renderRoadmapView() + renderHomeMilestoneSection();
  } else if (state.activeTab === 'technologies') {
    mainContent = renderTechnologyExplorer();
  } else if (state.activeTab === 'resources') {
    mainContent = renderResourcesHub();
  } else if (state.activeTab === 'dashboard') {
    mainContent = renderDashboard();
  } else if (state.activeTab === 'job-readiness') {
    mainContent = renderJobReadiness();
  }

  root.innerHTML = `
    <div class="min-h-screen flex flex-col justify-between">
      <div>
        ${renderNavbar()}
        <main class="animate-fade-in">
          ${mainContent}
        </main>
      </div>
      ${renderFooter()}
      ${renderTechModal()}
      ${renderAuthModal()}
      ${renderCareerQuizModal()}
    </div>
  `;
}

// Initialize application on load
function initApp() {
  applyThemeClass();
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
