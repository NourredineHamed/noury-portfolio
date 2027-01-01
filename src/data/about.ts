/**
 * ABOUT & FACTUAL PROFILE DATA — Nourredine Hamed (NOURY)
 * -----------------------------------------------------------------------------
 * Aligned strictly with Nourredine Hamed's actual CV.
 */

export interface SkillGroup {
  code: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface TimelineItem {
  period: string;
  type: "EXPERIENCE" | "TEAM PROJECT" | "EDUCATION" | "AWARD" | "ADDITIONAL";
  title: string;
  organization: string;
  highlights: string[];
}

export const aboutData = {
  headline:
    "Full-Stack Software Engineer building scalable applications, connected IoT & Azure cloud platforms, and compelling visual stories.",
  introduction: [
    "I am Nourredine Hamed (NOURY), a Multidisciplinary Software Developer based in Tunis, Tunisia, with a Licence in Information Systems Development (2024) and ongoing Master's Studies in Internet of Things (IoT) at ISET Mahdia.",
    "Across enterprise internships, Scrum team delivery, and freelance projects, I have engineered full-stack applications in C#, .NET 8 / .NET 6, Angular 16, React.js, Next.js, Node.js, Python / FastAPI, and Microsoft Azure — reducing enterprise ERP response time by 30%, e-commerce API response time by 35%, and HR leave processing time by 50%.",
    "Alongside software and IoT engineering, I bring practical technical versatility from years of hands-on PC hardware support, co-managing daily operations at a coffee shop, and editing video and photography content with Adobe Premiere Pro, CapCut, and Adobe Lightroom.",
  ],
  education: [
    {
      period: "2025 – Present",
      degree: "Master's Studies in Internet of Things (IoT)",
      institution: "ISET Mahdia, Tunisia",
      focus:
        "Connected systems, embedded telemetry, Microsoft Azure IoT & event-driven architectures, security, and applied analytics.",
    },
    {
      period: "2024",
      degree: "Licence in Information Systems Development (Web Development)",
      institution: "ISET Mahdia, Tunisia",
      focus:
        "Full-stack software engineering, enterprise web applications, relational/NoSQL databases, and software architecture.",
    },
  ],
  recognitions: [
    {
      badge: "AWARD // 2023",
      title: "Winner — Novation CITY Innovation Challenge (2023)",
      detail:
        "Awarded for the Sdrive project — an embedded AI driver-state detection solution integrating NVIDIA Jetson, Raspberry Pi, Arduino, and a 3G module.",
    },
    {
      badge: "CERTIFICATION",
      title: "Scrum Fundamentals Certified (SFC)",
      detail:
        "Agile Scrum workflow execution, iterative sprint delivery, and cross-functional engineering collaboration.",
    },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Fluent" },
    { name: "English", level: "Fluent" },
    { name: "Italian", level: "Basic" },
    { name: "German", level: "Basic" },
  ],
  skillGroups: [
    {
      code: "01 // BACKEND",
      title: "Backend & API Engineering",
      subtitle: "Core .NET, Python, Node.js & project-level Java/Kotlin",
      skills: [
        "C#, .NET 8 & .NET 6",
        "ASP.NET Core Web API & Identity",
        "Entity Framework Core & LINQ",
        "Dependency Injection & Async",
        "SignalR & RESTful APIs",
        "Python & FastAPI",
        "Node.js / Express & Django",
        "Kotlin & Spring Boot (Project Level)",
      ],
    },
    {
      code: "02 // FRONTEND",
      title: "Frontend & Web Interfaces",
      subtitle: "Modern SPAs, SSR, and real-time dashboards",
      skills: [
        "Angular & Angular 16",
        "React.js & Next.js",
        "TypeScript & JavaScript",
        "Blazor Server",
      ],
    },
    {
      code: "03 // DATABASES",
      title: "Databases (SQL & NoSQL)",
      subtitle: "Relational schemas and document/real-time stores",
      skills: [
        "SQL Server & PostgreSQL",
        "MySQL & SQLite",
        "MongoDB",
        "Firebase",
      ],
    },
    {
      code: "04 // CLOUD & INFRA",
      title: "Cloud, DevOps & Architecture",
      subtitle: "Azure primary cloud, CI/CD, messaging & security",
      skills: [
        "Azure IoT Hub, Event Hubs, Functions, Service Bus & Blob Storage",
        "Clean, N-Tier & Event-Driven Architecture",
        "OAuth 2.0, OpenID Connect, JWT & RBAC",
        "RabbitMQ, MQTT v5, TLS & WebSockets",
        "CI/CD (Vercel, DigitalOcean) & Linux",
        "Docker, Docker Compose & Kubernetes (Project Level)",
      ],
    },
    {
      code: "05 // TESTING & BI",
      title: "Testing & Engineering Tools",
      subtitle: "Automated quality assurance & analytics",
      skills: [
        "Unit, Integration & End-to-End Testing",
        "xUnit & pytest",
        "Selenium WebDriver (Page Object Model)",
        "Git, GitHub & Swagger / OpenAPI",
        "Power BI & Agile / Scrum",
      ],
    },
    {
      code: "06 // AI & IOT DATA",
      title: "AI-Assisted Dev, IoT & Data",
      subtitle: "AI workflows, embedded hardware & R modeling",
      skills: [
        "Prompt Engineering, Generative AI & LLM Fundamentals",
        "AI Agents & Agent-Assisted Development (Claude, ChatGPT, Google Antigravity)",
        "ESP32, C/C++, Arduino & Raspberry Pi",
        "R & Machine Learning (Random Forest, PCA, K-means)",
      ],
    },
    {
      code: "07 // CREATIVE MEDIA",
      title: "Video Editing & Photo Direction",
      subtitle: "Personal hobby and paid visual production work",
      skills: [
        "Video Editing (Adobe Premiere Pro & CapCut)",
        "Photography & Photo Editing (Adobe Lightroom)",
        "Image Processing & Color Correction",
        "Storytelling, Pacing & Sound Design",
      ],
    },
  ] as SkillGroup[],
  timeline: [
    {
      period: "2025 – Present",
      type: "EDUCATION",
      title: "Master's Studies in Internet of Things (IoT)",
      organization: "ISET Mahdia, Tunisia",
      highlights: [
        "Specializing in connected systems, Azure IoT cloud routing, cryptographic telemetry integrity, and predictive analytics.",
      ],
    },
    {
      period: "2026",
      type: "TEAM PROJECT",
      title: "PrédiMaint — Industrial Predictive Maintenance IoT Platform",
      organization: "Academic Team Project",
      highlights: [
        "Developed C++ firmware for ESP32 sensors and the MQTT telemetry layer feeding the team's monitoring platform (original contribution; backend, web, and mobile were built by teammates).",
        "Separately containerized the platform with Docker and Docker Compose and prepared Kubernetes deployments for a platform that reduced unexpected equipment downtime by 20%.",
      ],
    },
    {
      period: "Apr 2025 – Present",
      type: "ADDITIONAL",
      title: "Co-Owner & Manager",
      organization: "Coffee Shop",
      highlights: [
        "Manage daily business operations, coordinate staff, and make operational decisions as co-owner while handling customer service, problem-solving, and day-to-day accountability.",
      ],
    },
    {
      period: "Jan 2025 – Jun 2025",
      type: "EXPERIENCE",
      title: "Freelance IoT & Backend Developer",
      organization: "IT Gate",
      highlights: [
        "Designed an event-driven Smart Parking platform (ASP.NET Core, MQTT, RabbitMQ, ESP32 sensors) processing real-time telemetry and RabbitMQ alerts with 95%+ parking availability detection accuracy.",
        "Secured REST APIs with OAuth 2.0 / OpenID Connect and RBAC; automated end-to-end web tests with Selenium.",
        "Observed sub-second latency in local MQTT telemetry testing from ESP32 devices to ASP.NET Core services (not a production benchmark).",
      ],
    },
    {
      period: "Jun 2024 – Sep 2024",
      type: "EXPERIENCE",
      title: "Freelance Full-Stack Developer",
      organization: "Independent",
      highlights: [
        "Delivered a multi-vendor e-commerce platform for the French market (React.js, Node.js, PostgreSQL, MongoDB) with roles, catalog, cart, payments, and order tracking, tested end-to-end with Selenium — reducing API response time by 35%.",
        "Built a Faculty Marketplace with a Kotlin / Spring Boot backend and Angular frontend, reducing product search time by 40%; managed three client projects in parallel from scoping to delivery.",
      ],
    },
    {
      period: "Feb 2024 – Jun 2024",
      type: "EXPERIENCE",
      title: "Full-Stack Developer (Internship)",
      organization: "Yellow IT Tunisie",
      highlights: [
        "Developed EasyTimeOff (C#, ASP.NET Core 6, EF Core, SQL Server, Angular 16, TypeScript) with employee, HR, and admin portals — cutting leave request processing time by 50%.",
        "Implemented ASP.NET Core Identity, JWT, RBAC, SignalR notifications, SMTP email, searchable audit logs, Swagger/OpenAPI, embedded Power BI reporting, and Selenium WebDriver (Page Object Model) E2E tests.",
      ],
    },
    {
      period: "2024",
      type: "EDUCATION",
      title: "Licence in Information Systems Development (Web Development)",
      organization: "ISET Mahdia, Tunisia",
      highlights: [
        "Undergraduate engineering degree covering full-stack web architecture, databases, and information systems.",
      ],
    },
    {
      period: "Jul 2023 – Feb 2024",
      type: "EXPERIENCE",
      title: "Full-Stack Developer",
      organization: "Polyglot Software Development Company",
      highlights: [
        "Maintained and refactored a legacy enterprise ERP application in a Scrum team, reducing ERP response time by 30%.",
        "Developed backend APIs and schema updates for inventory, warehouse, purchasing, sales, POS search, transaction/VAT tables, and product/container/roll lifecycle traceability.",
        "Built Next.js / React SSR applications, Django / Node.js REST APIs, and CI/CD pipelines on Vercel and DigitalOcean.",
      ],
    },
    {
      period: "2023",
      type: "AWARD",
      title: "Winner — Novation CITY Innovation Challenge (2023)",
      organization: "Sdrive Embedded AI Project",
      highlights: [
        "Embedded AI driver-state detection solution integrating NVIDIA Jetson, Raspberry Pi, Arduino, and a 3G module.",
      ],
    },
    {
      period: "Jan 2023",
      type: "EXPERIENCE",
      title: "Front-End Developer (Internship)",
      organization: "Alpha Computers and Consulting",
      highlights: [
        "Built a React.js streaming interface with Firebase authentication and real-time synchronization through third-party REST APIs.",
      ],
    },
    {
      period: "2017 – Present",
      type: "ADDITIONAL",
      title: "Independent IT Hardware & Technical Support",
      organization: "Independent",
      highlights: [
        "Practical IT work since age 17 supporting people in my network with occasional paid repairs — diagnosing and repairing laptops, desktops, and printers.",
        "Assembling custom desktop PCs, configuring BIOS, flashing firmware, installing OS/drivers, and troubleshooting Windows boot and system issues.",
      ],
    },
  ] as TimelineItem[],
};
