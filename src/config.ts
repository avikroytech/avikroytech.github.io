
export const siteConfig = {
  // Personal Information
  name: "Avik Roy",
  title: "Software Engineer",
  phone: "+1 425-516-1856",
  location: "Sammamish, WA",
  portfolio: "avikroytech.github.io",
  description:
    "Builder and software engineer with experience across full-stack development, geospatial platforms, accessibility tools, AI applications, and engineering education.",
  accentColor: "#2563eb",

  // Social Links
  social: {
    email: "avikroytech@gmail.com",
    linkedin: "",
    github: "https://github.com/avikroytech",
    twitter: "",
  },

  // About Section
  aboutMe:
    "I'm a builder at heart - someone who has been writing code since age 8 and never stopped asking 'what if?' Largely self-taught through disciplined online courses (Meta Full-Stack Engineer Certificate), technical documentation, late-night experimentation, and countless iterations, I build across Java, Python, TypeScript/JavaScript, C#, and C++ and am familiar with Claude Code and OpenCode for AI-assisted development. I thrive on turning ambitious ideas into reliable products - from full-stack e-commerce and Unity games to geospatial platforms and AI-powered applications. As a junior at Tesla STEM High School, Washington, I'm AWS and Azure certified, and placed 8th at TSA State and 3rd at FBLA State competitions.",

  aboutMeHtml:
    "I'm a builder at heart - someone who has been writing code since age 8 and never stopped asking “what if?” Largely self-taught through disciplined online courses (Meta Full-Stack Engineer Certificate), technical documentation, late-night experimentation, and countless iterations, I build across major languages (Java, Python, TypeScript/JavaScript, C#, and C++) and am familiar with Claude Code &amp; OpenCode for AI-assisted development. I thrive on turning ambitious ideas into reliable products – from full-stack e-commerce and Unity games to geospatial platforms and AI-powered applications. As a junior at Tesla STEM High School, Washington, I’m AWS and Azure certified, and placed 8th at TSA State and 3rd at FBLA State competitions.",

  // Technical Skills
  skills: [
    "Claude Code",
    "OpenAI Codex",
    "OpenCode",
    "RAG",
    "Gemini API",
    "Multimodal AI",
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
    "C#",
    "C++",
    "Node.js",
    "PostgreSQL",
    "PostGIS",
    "Supabase",
    "React",
    "Next.js",
    "Playwright",
    "Vitest",
  ],

  // Featured Projects
  projects: [
    {
      name: "UPlan - Environmental Evidence Platform",
      description:
        "Submitted at Congressional App Challenge. Problem: 23 months is the median time to prepare a Final Environmental Impact Statement in Washington State during July 2022–June 2024, per the Washington State Department of Ecology's 2024 report. Functionality: Building a geospatial evidence platform for municipal planners to screen parcels and critical areas, assemble ecological data, scope studies, measure proposal impacts, and generate source-traceable, versioned reports; AI assists every component of the workflow. This app expedites environmental research from months to days.",
      link: "https://github.com/Aru27-byte/UPlan",
      skills: [
        "TypeScript",
        "Next.js",
        "React",
        "PostgreSQL/PostGIS",
        "pgvector",
        "Supabase",
        "Drizzle ORM",
        "Graphile Worker",
        "GDAL",
        "MapLibre GL",
        "Vitest",
        "Testcontainers",
        "Playwright",
        "axe",
      ],
    },
    {
      name: "Willstone Resource Hub - TSA Webmaster 2026",
      description:
        "Submitted at TSA. Ranked 8th at States. Problem: Community members need a clear way to discover local services, programs, and practical resources. Functionality: Built a community resource website with service discovery, database-backed search, maps, events, guides, and a RAG chatbot for conversational access to structured information.",
      link: "https://github.com/avikroytech/TSA-Webmaster-25-26-WILLSTONE",
      skills: [
        "TypeScript",
        "React",
        "Database-backed search",
        "Mapping",
        "Retrieval-augmented generation (RAG)",
      ],
    },
    {
      name: "Local Directory - FBLA 2026: Byte-Sized Business Boost",
      description:
        "Submitted at FBLA. Ranked 3rd at States. Problem: Small, independent businesses are difficult for residents to discover and support consistently. Functionality: Created a mobile-first app with map-based discovery, category/rating sorting, reviews, saved businesses, deals, AI receipt scanning, spending insights, and personalized recommendations; JWT-signed challenges and reCAPTCHA help deter bot submissions.",
      link: "",
      skills: [
        "React Native",
        "Expo",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "OpenAI-compatible vision models",
        "JWT",
        "Google reCAPTCHA",
      ],
    },
    {
      name: "Neurovox - NVDA Accessibility Add-On - TSA Software Development 2026",
      description:
        "Submitted at TSA. Problem: Blind and low-vision users often cannot access visual information embedded in silent videos, slides, tutorials, and uncaptioned media. Functionality: Built an NVDA add-on for frame narration, OCR-based text extraction, real-time narration, and Gemini-assisted visual analysis through a Python companion server.",
      link: "https://github.com/codebubs/neurovox-v2",
      skills: [
        "Python",
        "NVDA",
        "Gemini API",
        "OCR",
        "Multimodal vision",
        "Companion server",
      ],
    },
  ],

  // Work Experience & Internships
  experience: [
    {
      company: "Code Ninjas Sammamish",
      title: "Summer Camp Instructor",
      dateRange: "Jun–Aug 2026",
      bullets: [
        "Taught two web-design camps to students ages 6–14, introducing foundational programming concepts through hands-on projects and interactive educational activities.",
        "Introduced AI-assisted “vibe coding,” teaching students to inspect, test, and refine generated code.",
        "Taught one engineering camp for students ages 6–12, introducing engineering concepts and the scientific method through experimentation, debugging, and iterative problem-solving.",
      ],
    },
    {
      company: "Tesla STEM High School",
      title: "Software Engineering Intern",
      dateRange: "Summer 2025",
      bullets: [
        "Built a cloud-based professional-grade coding editor and evaluation platform, implementing real-time code execution and automated test-case grading for students and faculty.",
        "Designed and implemented code-submission and instant-feedback workflows, collaborating with educators and incorporating user feedback.",
      ],
    },
  ],

  // Education
  education: [
    {
      school: "Tesla STEM High School",
      degree: "High School Diploma (In Progress)",
      dateRange: "2024–2028 | Junior",
      achievements: [
        "AWS and Azure certified.",
        "Placed 8th at TSA State and 3rd at FBLA State competitions.",
      ],
    },
    {
      school: "Software Engineering Certifications",
      degree: "Professional Certifications",
      dateRange: "",
      achievements: [
        "Meta Full-Stack Engineer Certificate",
        "AWS Certified Cloud Practitioner",
        "Microsoft Certified: Azure Fundamentals",
      ],
    },
    {
      school: "Competition Highlights",
      degree: "FBLA Coding & Programming",
      dateRange: "",
      achievements: [
        "3rd at State",
        "National Qualifier",
      ],
    },
    {
      school: "Competition Highlights",
      degree: "TSA Webmaster",
      dateRange: "",
      achievements: [
        "8th at State",
        "National Qualifier",
      ],
    },
  ],
};
