/**
 * Centralized SEO configuration for jaiminpanchal.com
 *
 * Focus:
 * - Personal branding
 * - Professional discoverability
 * - Search engine optimization
 * - Structured data and entity recognition
 * - Social media discoverability
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://jaiminpanchal.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Jaimin Panchal";

export const LOCALE = "en_IN";

export const LANGUAGE = "en-IN";

/**
 * Professional identity
 */

export const PERSON = {
  name: "Jaimin Panchal",
  givenName: "Jaimin",
  familyName: "Panchal",
  alternateName: "jaiminpanchal2002",

  jobTitle: "AI Full Stack Developer / Project Manager",

  employer: "PrimeQA Solutions",
  alumniOf: "Indus University",

  city: "Ahmedabad",
  region: "Gujarat",
  country: "IN",
  countryName: "India",

  url: SITE_URL,

  sameAs: [
    "https://www.linkedin.com/in/jaiminpanchal2002/",
    "https://github.com/jaiminpanchal2002",
  ],
} as const;

/**
 * Primary SEO metadata
 */

export const DEFAULT_TITLE =
  "Jaimin Panchal | AI Full Stack Developer & Project Manager";

export const TITLE_TEMPLATE = "%s | Jaimin Panchal";

export const DEFAULT_DESCRIPTION =
  "Jaimin Panchal is an AI Full Stack Developer and Project Manager in Ahmedabad, India, building Laravel, Node.js, SaaS applications, REST APIs and AI agents.";

export const PROFESSIONAL_DESCRIPTION =
  "Jaimin Panchal is an AI Full Stack Developer, backend software engineer and project management professional based in Ahmedabad, Gujarat, India. With professional software development experience since 2023, he works across backend engineering, full stack development, AI-enabled applications, SaaS architecture, database optimization, API integrations and technical project delivery.";

/**
 * Search intent configuration.
 *
 * These phrases support content planning.
 * Google does not use meta keywords as a ranking factor.
 */

export const KEYWORDS = [
  // Personal branding
  "Jaimin Panchal",
  "Jaimin Panchal portfolio",
  "Jaimin Panchal software engineer",
  "Jaimin Panchal developer",
  "Jaimin Panchal Ahmedabad",
  "Jaimin Panchal PrimeQA Solutions",
  "Jaimin Panchal Indus University",
  "Jaimin Panchal GitHub",
  "Jaimin Panchal LinkedIn",
  "jaiminpanchal2002",

  // Professional roles
  "AI Full Stack Developer",
  "Backend Software Engineer",
  "Full Stack Software Engineer",
  "Technical Project Manager",
  "AI Application Developer",
  "Laravel Developer",
  "PHP Developer",
  "Node.js Developer",
  "Backend API Developer",
  "SaaS Developer",

  // Location-based search intent
  "Software Engineer Ahmedabad",
  "AI Developer Ahmedabad",
  "Full Stack Developer Ahmedabad",
  "Backend Developer Ahmedabad",
  "Laravel Developer Ahmedabad",
  "Technical Project Manager Ahmedabad",
  "Software Developer Gujarat",
  "Full Stack Developer India",
  "AI Application Developer India",

  // Backend engineering
  "REST API Development",
  "Backend Architecture",
  "Database Optimization",
  "API Integration",
  "Multi-Tenant SaaS Development",
  "Payment Gateway Integration",
  "Fintech Software Development",
  "Real-Time Application Development",
  "WebSocket Development",

  // Artificial intelligence
  "Generative AI Development",
  "LLM Integration",
  "AI Agent Development",
  "RAG Application Development",
  "AI Workflow Automation",
  "AI Application Integration",

  // Cloud and DevOps
  "Docker Deployment",
  "AWS Application Deployment",
  "CI/CD Pipelines",
  "GitHub Actions",
  "Cloud Application Development",

  // Project delivery
  "Agile Project Management",
  "Technical Project Delivery",
  "Software Development Lifecycle",
  "Cross-Functional Collaboration",
];

/**
 * Professional areas of knowledge.
 * Only include genuine skills and experience.
 */

export const KNOWS_ABOUT = [
  // Software engineering
  "Software Engineering",
  "Backend Development",
  "Full Stack Web Development",
  "Software Architecture",
  "REST API Design",
  "Multi-Tenant SaaS Architecture",
  "Event-Driven Architecture",
  "API Integration",
  "Authentication and Authorization",
  "Role-Based Access Control",
  "Database Design",
  "Database Optimization",
  "Application Performance Optimization",

  // Programming languages
  "PHP",
  "JavaScript",
  "TypeScript",
  "Python",
  "SQL",

  // Frameworks and libraries
  "Laravel",
  "Node.js",
  "Next.js",
  "React.js",
  "Vue.js",
  "FastAPI",

  // Databases and caching
  "MySQL",
  "PostgreSQL",
  "Redis",

  // Artificial intelligence
  "Artificial Intelligence",
  "Generative AI",
  "Large Language Models",
  "Retrieval-Augmented Generation",
  "AI Agents",
  "AI Tool Calling",
  "AI Workflow Automation",
  "Prompt Engineering",
  "LLM Evaluation",

  // Cloud and DevOps
  "Docker",
  "Amazon Web Services",
  "Amazon EC2",
  "Amazon S3",
  "Git",
  "GitHub",
  "GitHub Actions",
  "Continuous Integration",
  "Continuous Deployment",
  "Linux",
  "Vercel",

  // Integrations
  "Stripe",
  "Payment Gateway Integration",
  "Webhooks",
  "WebSockets",
  "Background Job Processing",
  "Queue Management",

  // Project management
  "Project Management",
  "Agile Methodology",
  "Scrum",
  "Software Development Lifecycle",
  "Technical Project Planning",
  "Requirements Analysis",
  "Cross-Functional Collaboration",
  "Code Reviews",
];

/**
 * Social media metadata
 *
 * Create the image in public/images/og-image.jpg
 * before using this configuration.
 */

export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/images/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Jaimin Panchal - AI Full Stack Developer and Project Manager",
};

/**
 * Professional identity references
 */

export const PERSON_ID = `${SITE_URL}/#person`;

export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Page-specific SEO configuration
 */

export const PAGE_SEO = {
  home: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
  },

  about: {
    title: "About Me",
    description:
      "Learn about Jaimin Panchal, an AI Full Stack Developer and Project Manager based in Ahmedabad, including his professional background, education and technical expertise.",
    path: "/about",
  },

  experience: {
    title: "Professional Experience",
    description:
      "Explore Jaimin Panchal's professional experience in backend engineering, Laravel development, AI applications and software project delivery.",
    path: "/experience",
  },

  projects: {
    title: "Software Engineering & AI Projects",
    description:
      "Explore software engineering projects by Jaimin Panchal, including SaaS applications, backend systems, API integrations and AI-enabled solutions.",
    path: "/projects",
  },

  resume: {
    title: "Resume & Technical Skills",
    description:
      "View Jaimin Panchal's professional resume, software development experience, technical skills, education and project management certifications.",
    path: "/resume",
  },

  contact: {
    title: "Contact Me",
    description:
      "Connect with Jaimin Panchal, AI Full Stack Developer and Project Manager in Ahmedabad, for professional opportunities and software development collaborations.",
    path: "/contact",
  },

  now: {
    title: "What I'm Working On",
    description:
      "Discover Jaimin Panchal's current professional work, technical interests and software engineering learning journey.",
    path: "/now",
  },
} as const;