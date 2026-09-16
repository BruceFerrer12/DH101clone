/**
 * RESUME DATA CONFIGURATION
 * Bruce // DH101 Cyberpunk Dossier
 * 
 * Edit this file to update resume info, work history, skills, and projects.
 */

window.RESUME_DATA = {
  profile: {
    name: "Bruce",
    codename: "NET_RUNNER // BRUCE",
    title: "Digital Humanist & Creative Technologist",
    clearance: "CLEARANCE LEVEL: 5 // ROOT",
    status: "SYSTEM READY // OPEN FOR MISSIONS & OPPORTUNITIES",
    email: "bruce@example.com",
    github: "https://github.com/eumenes78/DH101",
    linkedin: "https://linkedin.com/in/bruce",
    location: "Cyberspace // DH101 Node",
    summary: "Interdisciplinary technologist bridging software engineering, digital culture, and algorithmic systems. Specializing in computational humanistic inquiry, interactive web experiences, and ethical AI integration. Dedicated to engineering robust, accessible, and high-impact digital tools for research and public engagement."
  },

  experience: [
    {
      role: "Digital Humanities & AI Developer",
      company: "DH101 Laboratory / Digital Studio",
      period: "2024 - PRESENT",
      description: [
        "Architected web-accessible computational tools and digital exhibits investigating machine-assisted making, algorithmic attribution, and digital pedagogy.",
        "Deployed responsive interactive interfaces linking digital humanities research with modern web standards.",
        "Conducted reverse engineering and algorithmic audits on generative AI systems to document interpretability, ethical constraints, and provenance."
      ],
      tags: ["JavaScript", "Python", "Markdown", "Git", "AI Workflow", "Digital Curation"]
    },
    {
      role: "Front-End Developer & UI Technologist",
      company: "CyberPulse Creative Media",
      period: "2023 - 2024",
      description: [
        "Engineered responsive, accessible user interfaces utilizing modern CSS grid systems, canvas animations, and high-performance DOM rendering.",
        "Created modular client-side state management patterns and reusable component libraries.",
        "Collaborated with cross-functional design teams to implement high-contrast accessibility standards (WCAG 2.1 AA) and cyber-themed interactive experiences."
      ],
      tags: ["HTML5/CSS3", "JavaScript ES6+", "UI/UX Systems", "REST APIs", "Accessibility"]
    },
    {
      role: "Research & Technical Analyst",
      company: "Digital Culture & Data Initiative",
      period: "2022 - 2023",
      description: [
        "Curated, cleaned, and analyzed textual and spatial corpora using Python data processing pipelines.",
        "Authored technical specifications, system architecture documentation, and reproducible workflow guides for interdisciplinary research teams.",
        "Created interactive data visualizations to present complex humanities datasets to public audiences."
      ],
      tags: ["Python", "Pandas", "Data Visualization", "Information Architecture"]
    }
  ],

  skillCategories: [
    {
      name: "Core Tech & Programming",
      code: "MOD_01",
      skills: [
        { name: "JavaScript / ES6+", level: 90 },
        { name: "HTML5 / CSS3 / Grid / Animations", level: 95 },
        { name: "Python / Data Scripting", level: 85 },
        { name: "Git & Version Control / CI", level: 88 }
      ]
    },
    {
      name: "Digital Humanities & Systems",
      code: "MOD_02",
      skills: [
        { name: "Computational Text & Data Analysis", level: 82 },
        { name: "AI Prompt Engineering & Model Auditing", level: 92 },
        { name: "Digital Archiving & Curation", level: 84 },
        { name: "Web Accessibility (WCAG) & Usability", level: 88 }
      ]
    }
  ],

  education: [
    {
      degree: "Degree Candidate in Digital Humanities & Technology",
      institution: "Digital Humanities Institute // University",
      period: "2023 - 2026 (Expected)",
      details: "Focused on computational methods in the humanities, digital media analysis, web architecture, algorithmic ethics, and public digital scholarship."
    },
    {
      degree: "Specialized Certifications",
      institution: "Web Architecture & Computational Systems",
      period: "2023 - 2024",
      details: "Accredited in Advanced Responsive Web Development, Modern Frontend Architecture, and Responsible AI System Integration."
    }
  ],

  projects: [
    {
      title: "DH101 Course Portfolio & Cyber Portal",
      category: "WEB / SYSTEM",
      desc: "An immersive Cyberpunk portfolio and weekly make/reflection archive featuring live markdown rendering, sound synthesis, and an interactive terminal CLI.",
      tags: ["HTML5/CSS3", "JavaScript", "Markdown Engine", "Cyberpunk UI"],
      demoUrl: "#coursework",
      repoUrl: "https://github.com/eumenes78/DH101"
    },
    {
      title: "Reverse Engineering Generative AI",
      category: "RESEARCH / AI",
      desc: "Investigation and auditing toolkit analyzing machine-assisted artifact creation, prompt attribution pipelines, and human-machine creative balance.",
      tags: ["AI Ethics", "Python", "Pedagogy", "Audit Methodology"],
      demoUrl: "#makes",
      repoUrl: "https://github.com/eumenes78/DH101"
    },
    {
      title: "Digital Archival Text Explorer",
      category: "DATA / ANALYSIS",
      desc: "Interactive exploration engine for historical texts, sentiment shifts, and frequency indexing across open-source digital collections.",
      tags: ["Data Viz", "NLP", "Python", "Web APIs"],
      demoUrl: "#resume",
      repoUrl: "https://github.com/eumenes78/DH101"
    }
  ]
};

