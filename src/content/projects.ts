type ProjectSource =
  | { source: "private"; repository?: never }
  | {
      source: "public";
      repository?: `https://github.com/${string}/${string}`;
    };

type ProjectImage = { src: `/projects/${string}`; alt: string };
type ProjectDemo = { url: `https://${string}`; access: string; accessSummary: string };

export const demoColdStartNote = "Render demos may take about 30–40 seconds to start after inactivity.";

export type ArchitectureFlow = {
  kind?: "product-scope";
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
  status: "Under development" | "Local setup documented" | "Local evaluation" | "Local demo documented" | "Deployed demo" | "Monitoring simulation";
  stack: readonly string[] | null;
  summaryStack?: string;
  features?: readonly string[];
  artwork?: "clinic" | "document" | "exchange" | "tracker";
  showcase?: "flagship" | "featured";
  image?: ProjectImage;
  demo?: ProjectDemo;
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
    showcase: "flagship",
    caseStudy: {
      problem: "DentDesk is intended to support dental clinic management for more than one clinic in a single product.",
      audience: "Dental clinics.",
      workflow: [
        "The intended workflow is clinic management within each clinic’s own scope. A public walkthrough is not available.",
      ],
      flow: {
        kind: "product-scope",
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
    slug: "queueflow",
    title: "QueueFlow",
    category: "Queue management",
    description: "A service desk for issuing numbered tokens, calling visitors in order, and showing queue progress on a public board.",
    status: "Deployed demo",
    source: "private",
    showcase: "featured",
    demo: {
      url: "https://queueflow-253u.onrender.com",
      access: "The queue board is public. The staff desk requires sign-in.",
      accessSummary: "Public board · Staff sign-in",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.IO", "Prisma", "PostgreSQL"],
    summaryStack: "React · Express · Socket.IO",
    features: ["Public token tracking", "Staff controls for calling, completing, or skipping a turn"],
    caseStudy: {
      problem: "A service desk needs to call visitors in order while keeping the current turn and estimated wait visible to people away from the desk.",
      audience: "Service desk staff and visitors waiting for a turn.",
      workflow: [
        "Staff open a queue, configure the expected service time, and issue numbered tokens.",
        "Visitors follow a token and its estimated wait on the public board without an account.",
        "Staff call the next token and complete or skip the current turn. The desk shows closed turns and daily totals.",
      ],
      flow: {
        caption: "From staff action to a refreshed queue board",
        steps: [
          { title: "React service desk", detail: "Sends staff actions to the same-origin Express API." },
          { title: "Express and Prisma", detail: "Check the action and commit the ticket or queue change in a PostgreSQL transaction." },
          { title: "Socket.IO", detail: "Notifies connected browsers after the transaction commits." },
          { title: "Queue display", detail: "Fetches the latest snapshot on change, on reconnect, and through a 15-second fallback poll." },
        ],
      },
      decisions: [
        { title: "Lock the queue during a change", detail: "The transaction serializes changes to an individual queue. Completion and skip requests identify the current ticket so a delayed action cannot close the next turn." },
        { title: "Use socket events to trigger a fresh read", detail: "Clients fetch the committed snapshot instead of applying transitions from events. This simplifies reconnect recovery and adds reads whenever clients refresh." },
      ],
      validation: "The owner’s technical documentation reports API tests for authenticated access, concurrent actions, and first-in, first-out ticket handling. The portfolio check covered the public queue board and service readiness.",
      limitations: [
        "Each queue has one service slot. Estimates use the number of people ahead and the configured service time, so they do not account for time already spent serving the current ticket.",
        "The deployment uses a single service instance and one global change event. The documented setup is intended for demonstration-scale traffic.",
      ],
      gallery: [
        { src: "/projects/queueflow/service-desk.webp", alt: "QueueFlow service desk with a queue selector, the current token, and the next five waiting tokens.", caption: "The staff desk shows the current turn and actions to issue, finish, or skip tokens in a sample queue." },
        { src: "/projects/queueflow/token-tracking.webp", alt: "Public queue board with the tracked token highlighted and its estimated wait shown above three sample queues.", caption: "Visitors can track a numbered token on the public board. Queue names and tickets shown here were created for the capture." },
      ],
    },
  },
  {
    slug: "roomsync",
    title: "RoomSync",
    category: "Room scheduling",
    description: "A shared office calendar for finding rooms, booking time slots, and reviewing reservation activity.",
    status: "Deployed demo",
    source: "private",
    showcase: "featured",
    demo: {
      url: "https://roomsync-31rw.onrender.com",
      access: "The scheduling workspace requires an existing account. Public registration is unavailable.",
      accessSummary: "Existing account required",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "FullCalendar", "Node.js", "Express", "Zod", "Prisma", "PostgreSQL"],
    summaryStack: "React · Express · PostgreSQL",
    features: ["Room availability and booking management", "Database-enforced conflict prevention"],
    caseStudy: {
      problem: "A shared calendar can show an apparently free room to two people at the same time. The booking system needs to reject overlapping reservations even when requests arrive together.",
      audience: "Employees reserving shared rooms and administrators managing the room inventory for one office.",
      workflow: [
        "Filter rooms by capacity or facilities, then browse a desktop week or mobile day calendar.",
        "Choose a room and a future time slot. The booking owner or an administrator can change or cancel the reservation.",
        "Review reservation history and recent notices. Administrators can archive eligible rooms.",
      ],
      flow: {
        caption: "Booking submission and conflict handling",
        steps: [
          { title: "React and FullCalendar", detail: "Show available rooms and submit the selected room and time range." },
          { title: "Express workspace API", detail: "Checks the employee’s role, booking permissions, and requested time slot." },
          { title: "Prisma and PostgreSQL", detail: "Write the reservation and its notice in a transaction. The database rejects overlapping bookings for the same room." },
        ],
        note: "The calendar refreshes after local writes and polls for changes from other users every 30 seconds.",
      },
      decisions: [
        { title: "Enforce overlap rules in PostgreSQL", detail: "A GiST exclusion constraint arbitrates concurrent requests. A half-open time range allows one meeting to start exactly when another ends. The schema uses PostgreSQL’s btree_gist extension." },
        { title: "Coordinate room archiving with reservations", detail: "Booking transactions lock the room row in shared mode so a room archive cannot bypass an in-flight reservation. This keeps both operations tied to the room’s current state." },
      ],
      validation: "The owner’s technical documentation reports checks for overlapping and adjacent reservations, booking permissions, and room archiving. The portfolio check covered the sign-in screen and service readiness.",
      limitations: [
        "RoomSync models one office. Recurring meetings and external calendar integrations are outside the documented scope.",
        "Other users’ changes can take one polling interval to appear. Utilization figures describe reserved time in the last seven days. They do not measure attendance.",
      ],
      gallery: [
        { src: "/projects/roomsync/weekly-calendar.webp", alt: "RoomSync weekly calendar with color-coded meetings and a sidebar listing room capacities and facilities.", caption: "The desktop schedule groups sample meetings by room and offers filters for capacity and facilities." },
        { src: "/projects/roomsync/booking-form.webp", alt: "New booking dialog with a fictional meeting title, selected demo room, and start and end fields.", caption: "The booking form collects a room and time range. PostgreSQL checks for overlaps when the reservation is submitted." },
      ],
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
    summaryStack: "FastAPI · scikit-learn",
    features: ["Keyword, semantic, and skill matching", "Optional contextual feedback with Google Gemini"],
    artwork: "document",
    showcase: "featured",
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
    summaryStack: "React · FastAPI · PostgreSQL",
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
    summaryStack: "React · FastAPI · PostgreSQL",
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
  {
    slug: "snippetvault",
    title: "SnippetVault",
    category: "Developer tools",
    description: "A personal code library with a syntax-aware editor, searchable folders and tags, and revision history.",
    status: "Deployed demo",
    source: "private",
    demo: {
      url: "https://snippetvault-wbgs.onrender.com",
      access: "The snippet library requires sign-in.",
      accessSummary: "Sign-in required",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "CodeMirror", "Node.js", "Express", "Zod", "Prisma", "PostgreSQL"],
    summaryStack: "CodeMirror · Express",
    caseStudy: {
      problem: "Reusable fragments often end up scattered across repositories and notes. SnippetVault gives developers a place to find a fragment, update it, and recover a previous version.",
      audience: "Developers maintaining a personal library of reusable code.",
      workflow: [
        "Sign in to browse and filter snippets by folder, language, tags, or favorites.",
        "Edit a snippet in CodeMirror, then review earlier snapshots or restore one to the draft before saving.",
        "Import a JSON file of snippet drafts or export the current library.",
      ],
      flow: {
        caption: "Saving a snippet and its previous version",
        steps: [
          { title: "React and CodeMirror", detail: "Show snippets and submit the edited draft." },
          { title: "Express and Zod", detail: "Resolve the account from an HTTP-only session cookie and validate the draft." },
          { title: "Prisma and PostgreSQL", detail: "Persist the account-scoped update and previous snapshot together." },
        ],
      },
      decisions: [
        { title: "Store a snapshot as part of saving", detail: "One transaction saves both the updated snippet and its previous contents. Restoring a snapshot populates the draft and goes through the same save path." },
        { title: "Validate imports before inserting", detail: "A shared Zod schema validates drafts for both editing and import. An invalid entry rejects the import as a whole, while importing the same valid file twice can create duplicates." },
      ],
      validation: "The owner’s technical documentation reports checks for account isolation, atomic import validation, and revision restoration. The portfolio check covered the sign-in screen and service readiness.",
      limitations: [
        "The browser loads the account’s library for search and filtering. Large libraries would need pagination or server-side search.",
        "The browser does not send the revision it originally opened, so a stale tab can overwrite a newer edit. JSON exports include current drafts only.",
      ],
      gallery: [
        { src: "/projects/snippetvault/code-library.webp", alt: "SnippetVault library with folder and tag filters, a snippet list, and a syntax-highlighted TypeScript example.", caption: "The library groups sample snippets by folder and tag. This view shows a fictional callback debounce example." },
        { src: "/projects/snippetvault/version-history.webp", alt: "Version history dialog showing a saved TypeScript snapshot with a Restore to draft action.", caption: "A previous snapshot can be reviewed and restored to the draft before saving another revision." },
      ],
    },
  },
  {
    slug: "findit",
    title: "FindIt",
    category: "Community software",
    description: "A lost-and-found portal for browsing reports, suggesting possible matches, and reviewing private ownership claims.",
    status: "Deployed demo",
    source: "private",
    demo: {
      url: "https://findit-qztx.onrender.com",
      access: "Listings are public to browse. Reporting items and submitting claims require sign-in.",
      accessSummary: "Public listings · Sign-in to post or claim",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Multer", "Sharp", "Prisma", "PostgreSQL"],
    summaryStack: "Express · Sharp · PostgreSQL",
    caseStudy: {
      problem: "Lost and found reports can be hard to connect across posts. People also need a way to submit identifying details about an item without making their ownership evidence public.",
      audience: "People reporting lost or found items, listing authors reviewing claims, and moderators reviewing flagged listings.",
      workflow: [
        "Browse or filter public reports. Signed-in users can create a lost or found listing with an optional image.",
        "Open a listing to see possible matches. Submit identifying details through a private ownership claim.",
        "The author reviews claims and can mark the item recovered. Moderators can review reports and hide or restore listings.",
      ],
      flow: {
        caption: "From a new report to claim review",
        steps: [
          { title: "React listing views", detail: "Show the public feed and collect new reports or claims from signed-in users." },
          { title: "Express API", detail: "Applies visibility and claim permissions. Multer and Sharp handle optional image uploads." },
          { title: "Prisma and PostgreSQL", detail: "Store listings, optional WebP bytes, claims, and notices. Claim decisions lock the listing row before changing its state." },
        ],
      },
      decisions: [
        { title: "Keep matching explainable", detail: "Suggestions compare open reports of opposite types. Category must match, along with either the location or a shared title word. The claimant and the listing author can read ownership evidence." },
        { title: "Store processed images with the listing", detail: "The server re-encodes uploaded images as WebP and stores their bytes in PostgreSQL. This avoids relying on the host’s local disk and puts image storage and transfer costs on the database." },
      ],
      validation: "The owner’s technical documentation reports checks for image processing, claim privacy, moderation, and recovery. The portfolio check covered the public listings page and service readiness.",
      limitations: [
        "A suggested match is a starting point for review. The system does not verify ownership or coordinate a physical handoff.",
        "The public feed uses client-side filtering. Larger feeds and image collections would need pagination and storage quotas.",
      ],
      gallery: [
        { src: "/projects/findit/listings.webp", alt: "FindIt Explore page with search filters and fictional lost and found reports illustrated with item icons.", caption: "The Explore feed uses fictional listings and the app’s built-in item icons. Visitors can filter by report type, category, location, or date." },
        { src: "/projects/findit/potential-match.webp", alt: "Found headphones listing with a potential match for lost headphones at the same library.", caption: "The details view suggests a possible match between two fictional headphones reports." },
      ],
    },
  },
  {
    slug: "pulsecheck",
    title: "PulseCheck",
    category: "Monitoring tools",
    description: "A monitoring simulation with on-demand checks, fictional latency charts, and simulated outage and recovery history.",
    status: "Monitoring simulation",
    source: "private",
    demo: {
      url: "https://pulsecheck-9pfi.onrender.com",
      access: "The simulation workspace requires sign-in.",
      accessSummary: "Sign-in required",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Node.js", "Express", "Zod", "Socket.IO", "Prisma", "PostgreSQL"],
    summaryStack: "Recharts · Socket.IO",
    caseStudy: {
      problem: "It is difficult to demonstrate an outage and its recovery on demand using a real service. PulseCheck makes that workflow visible using fictional monitors and results.",
      audience: "People exploring how monitoring dashboards represent checks, latency, and incidents.",
      workflow: [
        "Sign in and review example monitors using fictional .example addresses.",
        "Select Simulate next check to generate sample results for active monitors. Paused monitors are unchanged.",
        "Review generated latency, status changes, and simulated incidents in the chart and history.",
      ],
      flow: {
        caption: "An on-demand simulation run",
        steps: [
          { title: "React dashboard", detail: "Sends a request when the signed-in user selects Simulate next check." },
          { title: "Express simulation routes", detail: "Generate fictional responses for active monitors without contacting external websites." },
          { title: "Prisma and PostgreSQL", detail: "Save samples and incident changes in one transaction." },
          { title: "Dashboard refresh", detail: "Socket.IO notifies the signed-in account’s dashboard. Recharts plots the refreshed response times." },
        ],
        note: "The deployed simulation has no continuous polling scheduler for websites. Checks run only when triggered in the workspace.",
      },
      decisions: [
        { title: "Generate checks only on request", detail: "On-demand simulation demonstrates the check and incident flow on a service that can sleep. The interval setting is illustrative and the demo contacts no websites." },
        { title: "Save samples and incident changes together", detail: "The transaction keeps the displayed checks and outage or recovery state in step. Stored samples and incidents have per-monitor retention limits." },
      ],
      validation: "The owner’s technical documentation reports integration checks for paused monitors, outage and recovery, and zero external network requests during simulation. The portfolio check covered the account screen and service readiness.",
      limitations: [
        "All displayed uptime, latency, response codes, and incidents are fictional. The deployed workspace is a monitoring simulation.",
        "Checks require a user action and there is no external alert delivery in the deployed workspace.",
      ],
      gallery: [
        { src: "/projects/pulsecheck/simulation-overview.webp", alt: "PulseCheck dashboard with a simulation notice, fictional response-time chart, and sample monitor statuses.", caption: "The overview plots invented response times and labels the workspace as a simulation." },
        { src: "/projects/pulsecheck/simulated-monitors.webp", alt: "Monitors view with a Simulate next check button, fictional .example addresses, and a paused monitor.", caption: "The monitor list shows the manual simulation control and each fictional monitor’s generated check history." },
      ],
    },
  },
];
