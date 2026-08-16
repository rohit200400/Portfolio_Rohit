import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { PortfolioData } from "../types";

export const portfolioData: PortfolioData = {
  navItems: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" }
  ],
  socialLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rohit-kishor-chaudhary", icon: FaLinkedin },
    { label: "GitHub", url: "https://github.com/rohit200400", icon: FaGithub },
    { label: "X", url: "https://x.com/Rohit200400", icon: FaXTwitter }
  ],
  hero: {
    name: "Rohit Chaudhary",
    title: ".NET Developer",
    intro:
      "I develop enterprise-grade .NET solutions focused on planogram optimization, backend performance, and scalable business applications for large retail clients.",
    resumeUrl: "https://drive.google.com/file/d/1CFT01XQ1r-jcxg6MgQiQk8u21bs7qNfr/view?usp=sharing",
    resumeOpenInNewTab: true,
    resumeDownloadFileName: "Rohit-Chaudhary-Resume.pdf",
    contactAnchor: "#contact"
  },
  about: {
    summary:
      "Experienced .NET Developer with hands-on delivery across .NET Framework, .NET Core, SQL Server, Microsoft Azure, and JDA ecosystem applications. I have worked on large-scale retail solutions for Walmart International, ASDA, New-Clicks, and The Kroger Co., owning development from requirement gathering through deployment and production support.",
    yearsOfExperience: "5+ years",
    strengths: [
      "Delivering end-to-end .NET applications from planning to production release",
      "Improving application and database performance for cost and speed gains",
      "Building scalable Cloud and AI integrated solutions with queue and blob storage",
      "Working closely with stakeholders and cross-functional teams on retail platforms"
    ],
    technologies: [
      ".NET Framework",
      ".NET Core",
      "C#",
      "CatMan (Category Management)",
      "SQL Server",
      "Microsoft Azure"
    ]
  },
  skillCategories: [
  {
    category: "Backend",
    skills: [
      "C#",
      ".NET Framework",
      ".NET Core",
      "ASP.NET Core",
      "Web API",
      "REST API",
      "LINQ",
      "SQL Server",
      "Stored Procedures",
      "SQL Functions",
      "ETL",
      "OAuth",
      "Microservices",
      "SaaS Applications"
    ]
  },
  {
    category: "Frontend",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS"
    ]
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "Microsoft Azure",
      "Azure AD",
      "Azure Event Hub",
      "Application Gateway",
      "Azure Queue Storage",
      "Azure Blob Storage",
      "Git",
      "CI/CD",
      "Shell Scripting",
	  "Jenkins"
    ]
  },
  {
    category: "Category Management",
    skills: [
      "Category Management (CatMan)",
      "Space Planning",
      "Floor Planning",
      "Assortment Optimization",
      "Space Automation Pro (SAPro)",      
      "Data Manager",
      "Open Access",
      "OLAR",
      "Batch Jobs",
      "Control-M",
      "Planogram Generator",
      "Platform Data Cloud (PDC)"
    ]
  },
  {
    category: "AI & Automation",
    skills: [
      "GitHub Copilot",
      "ChatGPT",
      "Prompt Engineering",
      "AI-Assisted Development",
      "AI Workflows",
      "Python",
      "Snowflake",
      "Deployment Automation"
    ]
  },
  {
    category: "Tools",
    skills: [
      "Visual Studio",
      "Visual Studio Code",
      "Cursor",
      "Postman",
      "PowerShell",
      "Jira",
      "Git"
    ]
  }
],
  experience: [
    {
    company: "Blue Yonder (formerly JDA Software)",
    role: "Technical Consultant",
    duration: "Aug 2025 - Present",
    responsibilities: [
        "Led and supported Category Management (CatMan) implementations for retail customers including ASDA, COOP, FCL, and New Clicks, delivering customer-specific enhancements and solutions.",
        "Served as the primary technical point of contact for ASDA and COOP projects, driving requirement discussions, solution design, delivery planning, and stakeholder communication.",
        "Developed and maintained .NET-based CatMan solutions leveraging C#, SQL Server, REST APIs, stored procedures, and SaaS-based architectures.",
        "Designed and developed a deployment automation tool to improve deployment efficiency, reduce manual effort, and standardize deployment processes.",
        "Collaborated with cross-functional teams to deliver high-quality solutions while ensuring adherence to SLAs, performance standards, and customer expectations.",
        "Performed root cause analysis and resolved complex production issues independently while maintaining high system availability and reliability."
    ],
    achievements: [
        "Demonstrated strong ownership by independently managing end-to-end delivery activities, including development, testing, deployment, production support, and customer communication.",
        "Contributed to continuous improvement initiatives by identifying opportunities for reusable components, automation, and standardized implementation practices.",
        "Provided knowledge transfer and technical guidance to team members, promoting best practices and improving overall team effectiveness.",
        "Expanded technical capabilities through upskilling in AI-assisted development tools, and modern development practices.",
        "Recognized as a key contributor within the CatMan practice for successfully managing multiple customer projects while maintaining high delivery standards."
    ]
    },
    {
      company: "Infosys",
      role: "Associate Consultant",
      duration: "Feb 2024 - Aug 2025",
      responsibilities: [
        "Worked as a consultant and developer for Walmart International within the Modular Optimization Team, focused on planogram management and optimization.",
        "Managing Canada and Mexico markets while supporting additional market expansion initiatives.",
        "Delivering end-to-end products across requirement gathering, planning, development, deployment, and production release.",
        "Developing and maintaining .NET and .NET Core applications integrated with JDA Space Planning and custom solutions.",
        "Designing solutions for Open Access Custom Applications, Windows Forms applications, and Windows Services.",
        "Owning mission-critical applications independently, including development, maintenance, validation, and issue resolution."
      ],
      achievements: [
        "Delivered three complete products across the full software development lifecycle.",
        "Optimized a critical application and reduced server instances by 50%, significantly lowering infrastructure cost.",
        "Implemented Azure Queue Storage and Azure Blob Storage to improve scalability and data handling.",
        "Led JDA version upgrades to ensure seamless transitions and stronger application performance."
      ]
    },
    {
      company: "Tata Consultancy Services",
      role: "Backend Engineer",
      duration: "Jul 2021 - Oct 2023",
      responsibilities: [
        "Developed and integrated .NET Framework applications in C# for The Kroger Co. supporting JDA Space and Floor Planning platforms.",
        "Managed delivery through planning, development, release, and production support.",
        "Built customized SAPro applications and automated database CRUD operations with PowerShell scripts.",
        "Scheduled automation workflows as batch jobs in IBM Workload Scheduler.",
        "Worked on SQL Server stored procedures and performance improvement for core business deliverables."
      ],
      achievements: [
        "Optimized stored procedures and reduced batch job duration by around 23%.",
        "Designed and implemented a Windows Forms and SQL Server desktop application that improved client productivity 11-fold and speed 5-fold.",
        "Saved the client approximately $3,000 per month through performance improvements."
      ]
    }
  ],
  projects: [
    {
      name: "Financial Data Evaluator",
      description:
        "A data exploration and investment insight tool that accepts text, images, and CSV files, using Gemini models to streamline analysis and decision support.",
      technologies: ["C#", ".NET", "Google Gemini Pro", "Gemini Pro Vision", "API Integration"],
      githubUrl: "https://github.com/rohit200400/Financial-Data-Evaluator.git",
      liveDemoUrl: "https://github.com/rohit200400/Financial-Data-Evaluator.git",
      imageLabel: "Financial insights tool preview"
    },
    {
      name: "Naukri Job Scraper",
      description:
        "A robust Playwright-based Python scraper for Naukri.com with customizable search filters, multi-page extraction, parallel worker support, persistent login sessions, randomized human-like delays, and multi-level deduplication with JSONL + summary report output.",
      technologies: ["Python", "Playwright", "python-dotenv", "Chromium", "JSONL", "Web Scraping"],
      githubUrl: "https://github.com/rohit200400/Naukri_Scraper",
      liveDemoUrl: "https://github.com/rohit200400/Naukri_Scraper",
      imageLabel: "Naukri scraper results preview"
    },
    {
      name: "OrderFlow API Suite",
      description:
        "A modular API ecosystem for order processing, inventory synchronization, and event-driven notifications.",
      technologies: [".NET 8", "Web API", "Entity Framework Core", "Azure DevOps"],
      githubUrl: "https://github.com/your-username/orderflow-api-suite",
      liveDemoUrl: "https://demo.example.com/orderflow",
      imageLabel: "API architecture preview"
    },
    {
      name: "Client Insight Portal",
      description:
        "Interactive client reporting portal with KPI visualization, exports, and role-based secure access.",
      technologies: ["C#", "React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/your-username/client-insight-portal",
      liveDemoUrl: "https://demo.example.com/client-insight",
      imageLabel: "Insights portal preview"
    },
    {
      name: "Deployment Control Center",
      description:
        "A DevOps utility dashboard to monitor build health, release status, and environment quality gates.",
      technologies: ["Azure", "CI/CD", "Git", "ASP.NET Core"],
      githubUrl: "https://github.com/your-username/deployment-control-center",
      liveDemoUrl: "https://demo.example.com/deployment-control",
      imageLabel: "Deployment dashboard preview"
    }
  ],
  education: [
    {
      title: "B.E. / B.Tech / B.S. - 8.39 CGPA",
      institution: "Mumbai University",
      duration: "2021"
    }
  ],
  certifications: [
    {
      name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      year: "Completed"
    }
  ],
  trainingPrograms: [
    {
      name: "Talent Engagement Program Leadership",
      provider: "Infosys",
      year: "Recognition"
    },
    {
      name: "Safety Champion Recognition",
      provider: "Organization Award",
      year: "Recognition"
    },
    {
      name: "Special Initiative Award",
      provider: "Organization Award",
      year: "Recognition"
    }
  ],
  contact: {
    email: "rohitchaudhary200400@gmail.com",
    phone: "+91-7083348167",
    linkedin: "https://www.linkedin.com/in/rohit-kishor-chaudhary",
    github: "https://github.com/rohit200400",
    location: "Mumbai, India"
  }
};
