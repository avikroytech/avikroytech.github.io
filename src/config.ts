
export const siteConfig = {
  // Personal Information
  name: "Avik Roy",
  title: "Software Engineer & AI Enthusiast",
  description:
    "Self-taught developer since age 8, building reliable software systems, full-stack applications, and applied AI solutions that address real-world problems.",
  accentColor: "#2563eb",

  // Social Links
  social: {
    email: "avik.royjan@gmail.com",
    linkedin: "https://www.linkedin.com/in/avik-roy-74b65522b/",
    github: "https://github.com/avikroytech",
    twitter: "",
  },

  // About Section
  aboutMe:
    "I'm a builder at heart, a self-taught developer who has been writing code since age 8 and keeps coming back to one question: what can I build that creates real impact? My interests span software engineering, backend systems, geospatial applications, and applied AI. I enjoy taking ambitious ideas from initial architecture through implementation, testing, and deployment, with an emphasis on building reliable, useful products. Whether I'm developing environmental research platforms, AI-powered accessibility tools, full-stack applications, or Unity games, I focus on solving complex problems through thoughtful engineering. Currently a junior at Tesla STEM High School, I have earned AWS and Azure certifications and continue to expand my technical expertise through independent projects, competitions, and collaborative development.",

  aboutMeHtml:
    'I\'m a builder at heart, a self-taught developer who has been writing code since age 8 and keeps coming back to one question: what can I build that creates real impact? At Tesla STEM High School, I represented my school in state-level competitions at <a href="https://www.washingtontsa.org/" target="_blank" rel="noopener noreferrer">Washington TSA</a> and earned recognition at <a href="https://wafbla.org/" target="_blank" rel="noopener noreferrer">Washington FBLA</a>, advancing to national-level competition. My interests span software engineering, backend systems, geospatial applications, and applied AI. Whether developing environmental research platforms, AI-powered accessibility tools, full-stack applications, or Unity games, I focus on turning ambitious ideas into reliable, polished products.',

  // Technical Skills
  skills: [
    "Python",
    "C#",
    "C++",
    "Java",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Flask",
    "HTML/CSS",
    "PostgreSQL",
    "PostGIS",
    "Supabase",
    "MapLibre GL",
    "Graphile Worker",
    "Playwright",
    "AWS",
    "Azure",
    "Git & GitHub",
    "Applied AI/ML",
    "Full-Stack Development",
    "Backend Engineering",
    "Game Development",
  ],

  // Featured Projects
  projects: [
    {
      name: "UPlan - Environmental Research & Planning Platform",
      description:
        "Architecting an end-to-end environmental evidence platform that helps municipal urban planners evaluate land-use proposals and streamline environmental research. Integrates geospatial datasets, parcel-level screening, critical-area analysis, study scoping, and proposal-impact measurement into a unified workflow. Generates source-traceable, immutable, versioned PDF reports, with asynchronous background processing and spatial data management. Incorporates AI-assisted research and explanations while keeping analytical measurements deterministic, auditable, and grounded in source data.",
      link: "https://github.com/Aru27-byte/UPlan",
      skills: [
        "TypeScript",
        "Next.js",
        "React",
        "PostgreSQL",
        "PostGIS",
        "Supabase",
        "MapLibre GL",
        "Graphile Worker",
        "Playwright",
        "GDAL",
        "AI Engineering",
      ],
    },
    {
      name: "Willstone Resource Hub",
      description:
        "Co-designed a community resource platform for the fictional city of Willstone, featuring database-backed search, polished CSS, and a retrieval-augmented generation (RAG) chatbot. Developed for the 2026 Washington TSA competition, combining full-stack application development with AI-powered information retrieval. [Repository not yet public.]",
      link: "https://github.com/avikroytech/?tab=repositories",
      skills: ["TypeScript", "React", "RAG", "Database", "AI Integration"],
    },
    {
      name: "Neurovox - Advanced Accessibility Addon (NVDA)",
      description:
        "Collaborated on an advanced NVDA screen reader add-on that helps blind and low-vision users understand visual media such as silent videos, slide decks, tutorials, and uncaptioned content. Built features for concise and detailed frame narration, OCR-based on-screen text reading, real-time narration, and Gemini-powered visual analysis through a companion server.",
      link: "https://github.com/codebubs/neurovox-v2",
      skills: ["Python", "NVDA", "Accessibility", "Gemini API", "OCR"],
    },
    {
      name: "Professional Code Editor & Evaluation Platform",
      description:
        "Co-developed a professional-grade coding editor and automated evaluation system during a Summer 2025 software engineering internship. Built for Tesla STEM High School to enable students to write, test, and submit code assignments with real-time feedback and automated grading. Implemented code execution and comprehensive test-case evaluation while collaborating with educators to refine the platform.",
      link: "https://github.com/adencoco/tscs",
      skills: ["TypeScript", "React", "Code Evaluation", "Testing", "Education Tech"],
    },
    {
      name: "Unity Game Development Portfolio",
      description:
        "Created multiple complete Unity games including Zombie Runner (survival shooter), Realm Rush (tower defense with advanced pathfinding AI), Project Boost (physics-based rocket game), Argon Assault (rail shooter), and Obstacle Course. Demonstrates game design, C# programming, physics systems, algorithmic problem-solving, and AI implementation.",
      link: "https://github.com/avikroytech?tab=repositories",
      skills: ["C#", "Unity", "Game Design", "AI Pathfinding", "3D Physics"],
    },
    {
      name: "Procedural City Generator",
      description:
        "Built a Python procedural city generator that creates grid-based urban layouts with residential, commercial, and industrial zones, generated road networks, connected-region detection, and randomized building placement with multiple building sizes.",
      link: "https://github.com/avikroytech/City-Generation-Python",
      skills: ["Python", "Procedural Generation", "Simulation", "Algorithms"],
    },
    {
      name: "Ecological Succession Simulation",
      description:
        "Developed an interactive 3D ecological succession simulation showing ecosystem progression from bare surface to climax forest. Built with React Three Fiber, procedural terrain, dynamic plant growth rules, stage-based transitions, and real-time camera controls.",
      link: "https://github.com/avikroytech/succession-simulation",
      skills: ["TypeScript", "Next.js", "Three.js", "React Three Fiber"],
    },
    {
      name: "AI Article Summarizer",
      description:
        "Developed an AI-powered tool that automatically summarizes articles and long-form content using natural language processing. Focused on practical AI applications for productivity enhancement.",
      link: "https://github.com/avikroytech/AI-Summarizer",
      skills: ["HTML", "JavaScript", "AI/ML", "NLP"],
    },
  ],

  // Work Experience & Internships
  experience: [
    {
      company: "Tesla STEM High School",
      title: "Software Engineering Intern",
      dateRange: "Summer 2025",
      bullets: [
        "Co-developed a professional-grade coding editor and automated evaluation platform used by students and faculty.",
        "Implemented real-time code execution and automated grading with comprehensive test-case evaluation.",
        "Designed user interfaces for seamless code submission, execution, and immediate feedback.",
        "Collaborated with educators to understand requirements, incorporate feedback, and iteratively improve platform functionality.",
      ],
    },
    {
      company: "Self-Directed Projects",
      title: "Independent Software Developer",
      dateRange: "2018 - Present",
      bullets: [
        "Built and maintained 20+ repositories spanning full-stack applications, developer tools, Unity games, and AI-powered software.",
        "Designed and developed end-to-end applications involving backend services, database integration, authentication, and payment processing.",
        "Architected and implemented complex systems involving asynchronous processing, geospatial analysis, AI integration, and automated testing.",
        "Earned AWS and Azure certifications through independent study and hands-on cloud development.",
        "Maintained consistent software engineering practice through independent projects, technical research, and programming challenges.",
      ],
    },
  ],

  // Education
  education: [
    {
      school: "Tesla STEM High School",
      degree: "High School Diploma (In Progress)",
      dateRange: "Expected 2028",
      achievements: [
        "Currently a junior with a strong focus on computer science, mathematics, and engineering.",
        "Completed advanced coursework in computer science, mathematics, biology, physics, and statistics.",
        "Competitor in Washington TSA and Washington FBLA, with national-level competition experience.",
        "Self-taught programmer since age 8 with more than 8 years of continuous development experience.",
      ],
    },
    {
      school: "Professional Certifications",
      degree: "Cloud Computing Certifications",
      dateRange: "2024 - 2025",
      achievements: [
        "AWS Certified Cloud Practitioner.",
        "Microsoft Certified: Azure Fundamentals.",
        "Meta Full-Stack Engineer Certificate.",
        "Self-directed learning through online platforms, technical documentation, and practical software projects.",
      ],
    },
  ],
};
