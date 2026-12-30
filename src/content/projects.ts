type ProjectSource =
  | { source: "private"; repository?: never; demo?: never }
  | {
      source: "public";
      repository?: `https://github.com/${string}/${string}`;
      demo?: `https://${string}`;
    };

type ProjectImage = { src: `/projects/${string}`; alt: string };

export type ArchitectureFlow = {
  caption: string;
  steps: readonly { title: string; detail: string }[];
  note?: string;
};

type CaseStudy = {
  problem: string;
  audience: string;
  workflow: readonly string[];
  flow: ArchitectureFlow;
  decisions?: readonly { title: string; detail: string }[];
  validation: string;
  limitations: readonly string[];
  gallery?: readonly (ProjectImage & { caption: string })[];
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
  image?: ProjectImage;
  caseStudy: CaseStudy;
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
    caseStudy: {
      problem: "DentDesk is intended to support dental clinic management for more than one clinic in a single product.",
      audience: "Dental clinics.",
      workflow: [
        "The intended workflow is clinic management within each clinic’s own scope. A public walkthrough is not available.",
      ],
      flow: {
        caption: "Intended product scope, not an implementation diagram",
        steps: [
          { title: "Dental clinics", detail: "The intended users of DentDesk." },
          { title: "DentDesk", detail: "A product being designed for multiple clinic tenants." },
          { title: "Clinic management", detail: "The approved scope of the product." },
        ],
      },
      validation: "DentDesk is under development. No public test results were supplied for this case study.",
      limitations: ["The source, technology stack, and internal architecture are private."],
    },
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
    caseStudy: {
      problem: "A resume can describe relevant experience without using the same terms as a job posting. Comparing both documents helps surface where the resume provides evidence and where it could be clearer.",
      audience: "Job seekers reviewing a resume against a particular role.",
      workflow: [
        "Upload a text-based PDF resume and paste the job description in the React interface.",
        "The FastAPI service validates the submission and extracts readable text from the PDF.",
        "Review the returned score breakdown, matched or missing skills, and suggestions. Contextual feedback appears when Gemini analysis is available.",
      ],
      flow: {
        caption: "Resume analysis request and response",
        steps: [
          { title: "React form", detail: "Sends the PDF and job description together." },
          { title: "FastAPI and PyMuPDF", detail: "Validate the input and extract resume text." },
          { title: "Python scoring", detail: "Combines skill overlap, keyword similarity, and sentence embeddings." },
          { title: "React results", detail: "Display the breakdown and suggestions returned by the API." },
        ],
        note: "Gemini can add context to the analysis before the response is returned. If that step is unavailable, the backend returns the baseline score and rule-based suggestions.",
      },
      decisions: [
        { title: "Keep scoring in the backend", detail: "The Python service combines separate signals with fixed weights. That exposes the components of the score, but the result is a heuristic, not a prediction of how an employer will screen the resume." },
        { title: "Make contextual analysis optional", detail: "The baseline does not depend on Gemini. Contextual mode can add more tailored feedback, but requires an external service and sends extracted resume text and the job description for analysis." },
      ],
      validation: "The public README provides a manual test procedure. The route, scoring, and fallback behavior were checked against source for this write-up; the analyzer itself was not run as part of the portfolio checks.",
      limitations: ["Image-only scans are not supported by text extraction; the public documentation lists OCR as future work."],
    },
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
    caseStudy: {
      problem: "A buyer needs to collect quotes for a sourcing request, while suppliers need a way to find requests they can respond to. The project connects both workflows around the same request for quotation (RFQ).",
      audience: "Business buyers posting sourcing requests and suppliers replying with quotations.",
      workflow: [
        "A buyer creates an RFQ and manages it while it is open.",
        "A supplier browses open requests, filters by delivery location if needed, and submits a quotation.",
        "The buyer reviews quotations for their own requests and can close an RFQ to stop accepting new quotes.",
      ],
      flow: {
        caption: "RFQs and quotations across the application",
        steps: [
          { title: "React and TypeScript", detail: "Provide separate buyer and supplier views." },
          { title: "FastAPI routes", detail: "Apply role, ownership, and RFQ status checks." },
          { title: "SQLAlchemy", detail: "Maps users, RFQs, and quotations to database records." },
          { title: "PostgreSQL", detail: "Persists the linked records." },
        ],
      },
      decisions: [
        { title: "Enforce roles and ownership on the server", detail: "The frontend supports distinct workflows, but the API checks the role and relevant record ownership itself. This keeps permission decisions out of the browser at the cost of maintaining separate role-specific routes." },
        { title: "Put rules around open requests", detail: "The API accepts quotes only for open RFQs and rejects repeat submissions from the same supplier for a request. The documented routes do not include a direct edit of an existing quotation." },
      ],
      validation: "The README reports frontend and backend checks plus manual runs through buyer, supplier, and authorization workflows. This write-up checked the relevant routes and models but did not rerun those tests.",
      limitations: ["The public repository documents a local evaluation setup, not a production deployment."],
    },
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
    caseStudy: {
      problem: "Tracking multiple job applications requires keeping roles, statuses, and follow-ups in view. OpusTracker brings those records into one searchable dashboard.",
      audience: "Job seekers managing their own application pipeline.",
      workflow: [
        "Register or sign in. New accounts are given sample applications for local evaluation.",
        "Add applications and find records by company, role, or status.",
        "Update an application’s status and review the summary counts calculated for the signed-in account.",
      ],
      flow: {
        caption: "Account-scoped application reads and updates",
        steps: [
          { title: "React dashboard", detail: "Sends application, filter, and summary requests." },
          { title: "FastAPI", detail: "Resolves the signed-in account from the bearer token." },
          { title: "PostgreSQL via psycopg", detail: "Reads and modifies rows for that account only, and computes its status totals." },
        ],
      },
      decisions: [
        { title: "Scope queries to the account", detail: "The application API derives the owner from authentication and applies it to reads, writes, and summary queries. The boundary relies on the API consistently applying that scope to each query." },
        { title: "Seed new accounts for the local demo", detail: "Sample records make filters and summaries visible immediately, but the documented setup does not start with an empty list." },
      ],
      validation: "The public README provides a local setup with sample data. The account filters, status updates, and summary queries were reviewed in source; the running app was not independently tested for this write-up.",
      limitations: ["The documented update action changes application status; it is not a full record editor."],
    },
  },
];
