// Everything the page says lives here, so it can be edited without touching the layout.

export const PROFILE = {
  name: "Kevin Luis Rodríguez Morejón",
  shortName: "Kevin",
  role: "Junior software developer",
  location: "Brasília, Brazil",
  github: "claudecpmclaude-jpg",
  // Fill these in to show them on the page; empty values are hidden.
  email: "claude.cpm.claude@gmail.com",
  linkedin: "https://www.linkedin.com/in/kevin-luis-rodriguez-morejon-77a74544a",
  summary:
    "I build websites and WhatsApp automations for local businesses, and I use personal projects to go deeper into backend systems, data pipelines and distributed systems. I'm looking for a remote role on a team where I can keep learning and ship real things.",
};

export const SERVICES = [
  {
    title: "Websites for small businesses",
    text: "Fast, accessible sites that work on any phone: landing pages, online menus, booking requests and small stores.",
  },
  {
    title: "WhatsApp and AI assistants",
    text: "Assistants that answer common questions from a business's own information and take bookings in a guided conversation.",
  },
  {
    title: "Backend and data",
    text: "APIs, databases and data pipelines with tests, CI and Docker, built to be correct under concurrency and failure.",
  },
];

export const AREAS = {
  all: "All",
  backend: "Backend",
  fullstack: "Full-stack",
  data: "Data & AI",
  systems: "Systems",
  mobile: "Mobile",
  web: "Websites",
};

export const PROJECTS = [
  {
    repo: "support-inbox",
    name: "Support Inbox",
    area: "fullstack",
    summary:
      "Real-time customer support inbox over WebSockets that scales across several server instances, with replay after reconnects and events kept in commit order.",
    stack: ["TypeScript", "Fastify", "WebSockets", "PostgreSQL", "React"],
  },
  {
    repo: "fieldsync",
    name: "FieldSync",
    area: "mobile",
    summary:
      "Offline-first mobile app with its own sync engine: hybrid logical clocks, field-level merge and a convergence test across simulated flaky devices.",
    stack: ["React Native", "Expo", "SQLite", "Fastify", "PostgreSQL"],
  },
  {
    repo: "orders-microservices",
    name: "Order Microservices",
    area: "backend",
    summary:
      "Orders, inventory and payments as separate services, coordinated with the outbox pattern, idempotent consumers and no double charges.",
    stack: ["TypeScript", "Node.js", "Redis Streams", "PostgreSQL", "Docker"],
  },
  {
    repo: "crm-fullstack",
    name: "Sales CRM",
    area: "fullstack",
    summary:
      "CRM with a drag-and-drop deal pipeline, role-based access and an audit log of every change.",
    stack: ["TypeScript", "Express", "Prisma", "PostgreSQL", "React"],
  },
  {
    repo: "booking-api",
    name: "Booking API",
    area: "backend",
    summary:
      "Appointment booking API that guarantees two people can never book overlapping times, even at the same instant.",
    stack: ["Python", "FastAPI", "PostgreSQL", "JWT", "Docker"],
  },
  {
    repo: "webhook-relay",
    name: "Webhook Relay",
    area: "backend",
    summary:
      "Serverless webhook delivery with signatures, retries with backoff, a dead-letter queue and SSRF protection, defined as infrastructure as code.",
    stack: ["Python", "AWS Lambda", "DynamoDB", "SQS", "AWS SAM"],
  },
  {
    repo: "whatsapp-ai-assistant",
    name: "WhatsApp AI Assistant",
    area: "data",
    summary:
      "WhatsApp receptionist for clinics that answers from the clinic's FAQ with retrieval-augmented generation and books appointments.",
    stack: ["Python", "FastAPI", "Claude API", "RAG", "SQLite"],
  },
  {
    repo: "invoice-extractor",
    name: "Invoice Extractor",
    area: "data",
    summary:
      "Reads invoices with an LLM, checks that the numbers add up in plain code, and sends anything doubtful to a review queue with an audit trail.",
    stack: ["Python", "FastAPI", "Claude API", "PostgreSQL"],
  },
  {
    repo: "retail-warehouse",
    name: "Retail Warehouse",
    area: "data",
    summary:
      "Batch pipeline into a star schema with slowly changing dimensions and a write-audit-publish quality gate.",
    stack: ["Python", "SQL", "PostgreSQL", "Data modeling"],
  },
  {
    repo: "async-site-auditor",
    name: "Async Site Auditor",
    area: "backend",
    summary:
      "Polite asynchronous crawler that audits a whole website for broken links, redirect chains, SEO problems and slow pages.",
    stack: ["Python", "asyncio", "HTTP", "PostgreSQL"],
  },
  {
    repo: "go-kvstore",
    name: "go-kvstore",
    area: "systems",
    summary:
      "Key-value server in Go that speaks the Redis protocol, with expiry, an append-only file and background compaction.",
    stack: ["Go", "TCP", "Redis protocol"],
  },
  {
    repo: "riscv-cpu",
    name: "RV32I Pipeline CPU",
    area: "systems",
    summary:
      "Five-stage pipelined RISC-V CPU in Verilog, checked instruction by instruction against a Python reference model.",
    stack: ["Verilog", "RISC-V", "Python"],
  },
  {
    repo: "saas-analytics-dashboard",
    name: "SaaS Analytics Dashboard",
    area: "web",
    summary:
      "Dashboard with hand-drawn SVG charts, keyboard-readable trend chart, sortable table and safe CSV export.",
    stack: ["JavaScript", "SVG", "CSS"],
    demo: true,
  },
  {
    repo: "coffee-shop-store",
    name: "Coffee Shop Store",
    area: "web",
    summary:
      "Online store with filters, a persistent cart, coupons and shipping by Brazilian postcode.",
    stack: ["JavaScript", "HTML", "CSS"],
    demo: true,
  },
  {
    repo: "restaurant-site",
    name: "Restaurant Site",
    area: "web",
    summary:
      "Restaurant site with live open/closed status in Brasília time and reservations that export a calendar file.",
    stack: ["JavaScript", "HTML", "CSS"],
    demo: true,
  },
  {
    repo: "dental-clinic-site",
    name: "Dental Clinic Site",
    area: "web",
    summary:
      "Clinic landing page with a booking request that only offers times the clinic can take.",
    stack: ["JavaScript", "HTML", "CSS"],
    demo: true,
  },
];

export const repoUrl = (repo) => `https://github.com/${PROFILE.github}/${repo}`;
export const demoUrl = (repo) => `https://${PROFILE.github}.github.io/${repo}/`;

export function projectsIn(area) {
  return area === "all" ? PROJECTS : PROJECTS.filter((p) => p.area === area);
}

// "#projects/data" -> "data"; anything unknown falls back to "all".
export function filterFromHash(hash) {
  const match = /^#projects\/([a-z]+)$/.exec(hash ?? "");
  return match && Object.hasOwn(AREAS, match[1]) ? match[1] : "all";
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Only links that are filled in and well formed are shown.
export function contactLinks(profile) {
  const links = [
    {
      label: "GitHub",
      href: `https://github.com/${profile.github}`,
      text: `github.com/${profile.github}`,
    },
  ];
  if (
    profile.linkedin &&
    /^https:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/.test(profile.linkedin)
  ) {
    links.push({
      label: "LinkedIn",
      href: profile.linkedin,
      text: profile.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""),
    });
  }
  if (profile.email && EMAIL.test(profile.email)) {
    links.push({ label: "Email", href: `mailto:${profile.email}`, text: profile.email });
  }
  return links;
}
