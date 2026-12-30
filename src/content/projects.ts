type ProjectSource =
  | { source: "private"; repository?: never; demo?: never }
  | {
      source: "public";
      repository?: `https://github.com/${string}/${string}`;
      demo?: `https://${string}`;
    };

export type Project = ProjectSource & {
  slug: string;
  title: string;
  category: string;
  description: string;
  status: "Under development" | "Local setup documented" | "Local evaluation" | "Local demo documented";
  stack: readonly string[] | null;
  features: readonly string[];
  artwork: "clinic" | "document" | "exchange" | "tracker";
  featured?: true;
  image?: { src: `/projects/${string}`; alt: string };
};

export const projects: readonly Project[] = [
  {
    slug: "dentdesk",
    title: "DentDesk",
    category: "Dental clinic software",
    description: "A SaaS project for dental clinic management.",
    status: "Under development",
    source: "private",
    stack: null,
    features: ["Designed to support multiple clinic tenants"],
    artwork: "clinic",
    featured: true,
  },
  {
    slug: "smart-resume-analyzer",
    title: "Smart Resume Analyzer",
    category: "Applied AI",
    description: "Compares a PDF resume with a job description and suggests ways to improve the match.",
    status: "Local setup documented",
    source: "public",
    repository: "https://github.com/Blackweb1003/Resume-Analyzer-ATS-",
    stack: ["React", "FastAPI", "PyMuPDF", "scikit-learn", "Sentence Transformers"],
    features: ["Keyword, semantic, and skill matching", "Optional contextual feedback with Google Gemini"],
    artwork: "document",
  },
  {
    slug: "merzado",
    title: "MERZADO",
    category: "B2B software",
    description: "A marketplace where buyers post requests for quotations and suppliers respond with quotes.",
    status: "Local evaluation",
    source: "public",
    repository: "https://github.com/Blackweb1003/b2b-rfq-marketplace",
    stack: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "PostgreSQL"],
    features: ["Buyers manage RFQs and review quotations", "Suppliers find open RFQs and submit quotes"],
    artwork: "exchange",
  },
  {
    slug: "opustracker",
    title: "OpusTracker",
    category: "Career tools",
    description: "A dashboard for organizing job applications and tracking their progress.",
    status: "Local demo documented",
    source: "public",
    repository: "https://github.com/Blackweb1003/OpusTracker",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    features: ["Search, status filters, and inline updates", "Application records scoped to each account"],
    artwork: "tracker",
  },
];
