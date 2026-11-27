export const projects = [
  {
    title: "Incident Lifecycle Manager",
    description:
      "A self-hosted on-call platform that tracks an incident from the alert that fired it to its resolution: alerts are ingested by API key, duplicates are merged into a single incident, and the incident is routed to the current on-call engineer with automatic escalation if nobody acknowledges. Built by a team of four as a NestJS modular monolith with domain-bounded modules and a feature-based React frontend, computing MTTA/MTTR metrics and streaming live updates over SSE. I served as Technical Lead and Architect, owning the backend architecture, the organization domain (teams, members, and unavailability), the on-call rotation engine, and the database backup and disaster-recovery setup.",
    techStack: [
      "NestJS",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "TanStack Query",
      "Docker",
      "Prometheus",
      "Grafana",
      "HashiCorp Vault",
    ],
    links: [
      {
        title: "view source code",
        href: "https://github.com/yahrour/incident-lifecycle-manager",
      },
    ],
  },
  {
    title: "PostgreSQL Backup & Restore (in progress)",
    description:
      "A PostgreSQL backup and restore service that makes restores safe, which is where most backup setups fall over. Backups are scheduled, test-restored into a throwaway database before being kept, and written atomically, so a truncated dump is caught before it replaces anything. The restore script builds the replacement database first and only swaps it into place once it has restored successfully, so a failure leaves the live database untouched. Optional age encryption (the backup host can write its backups but never read them) and AWS S3 replication, with an end-to-end test suite that proves the whole cycle in CI.",
    techStack: [
      "Bash",
      "Docker",
      "PostgreSQL",
      "GitHub Actions",
      "AWS S3",
      "age",
    ],
    links: [],
  },
  {
    title: "Receipt-Flow: AI-Powered Expense Management System",
    description:
      "An AI-native engine that automates the transition from paper to data. I built a seamless pipeline that converts raw images into structured PostgreSQL records, eliminating manual entry. Powered by Google Gemini 2.5 Flash, the system instantly extracts merchant details, totals, and dates, enabling users to manage expenses with high-speed precision.",
    techStack: [
      "React",
      "Express.js",
      "Gemini 2.5 Flash",
      "TanStack Query",
      "TypeScript",
      "PostgreSQL",
      "Better-Auth",
      "Docker",
    ],
    links: [
      {
        title: "view source code",
        href: "https://github.com/yahrour/receipt-flow",
      },
    ],
  },
  {
    title: "Uptime Monitor API",
    description:
      "A lightweight uptime monitoring REST API built with Go, Gin, and SQLite. Each monitored site runs in its own goroutine, checking the site on a configurable interval and reporting start, success, and fail signals to Healthchecks.io, so you get alerted when a site goes down.",
    techStack: ["Go", "Gin", "GORM", "SQLite", "Healthchecks.io"],
    links: [
      {
        title: "view source code",
        href: "https://github.com/yahrour/uptime-monitor-api",
      },
    ],
  },
  {
    title: "Digital Closet",
    description:
      "A wardrobe organizer where users can save items with images, categories, colors, and tags, then combine them into outfits. Built with Next.js, PostgreSQL, and AWS S3, with secure authentication and fully user-scoped data.",
    techStack: ["Next.js", "AWS S3", "PostgreSQL", "Better-Auth", "Docker"],
    links: [
      {
        title: "view source code",
        href: "https://github.com/yahrour/digital-closet",
      },
    ],
  },
  {
    title: "Product Nutrition Scanner",
    description:
      "A web app that scans product barcodes with the device camera and displays nutrition information with color-coded health indicators, based on UK Food Standards guidelines. Products are looked up through the Open Food Facts API and past scans are saved to a searchable history.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Quagga2",
      "Open Food Facts API",
      "Tailwind CSS",
      "Docker",
    ],
    links: [
      {
        title: "view source code",
        href: "https://github.com/yahrour/product-nutrition-scanner",
      },
    ],
  },
  {
    title: "Tag-Based Email Manager",
    description:
      "A full-stack email management application with tag-based organization and search functionality. Emails can be created, updated, searched by address, and filtered by multiple tags through a REST API, backed by PostgreSQL.",
    techStack: [
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Zod",
      "Docker",
    ],
    links: [
      {
        title: "view source code",
        href: "https://github.com/yahrour/tag-based-email-manager",
      },
    ],
  },
];
