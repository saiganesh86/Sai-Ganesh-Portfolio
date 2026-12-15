/* ============================================================
   EXPERIENCE SECTION
   - Newest job first.
   - To add a job: copy one { ... } block (with its comma) and edit it.
   - current: true shows the green "Current" badge.
   - Tip: wrap words in **double stars** to make them bold.
   ============================================================ */
window.SITE = window.SITE || {};

SITE.experience = {
  kicker: "Experience",
  heading: "Where I’ve worked",

  jobs: [
    {
      title: "Software Engineering Intern",
      company: "Eli Lilly and Company",
      dates: "Jul 2026 – Present",
      current: true,
      bullets: [
        "Designed and built the entire internal **work-request platform** end to end, where teams submit, triage, prioritize and track requests through an approval lifecycle with owners, comments, dependencies and upvotes.",
        "Implemented the **FastAPI and PostgreSQL** backend on a layered route–service–repository architecture with a versioned REST API, **role-based access control**, httpOnly cookie sessions and rate limiting.",
        "Created the **Next.js and React** frontend for the platform, including list, board and detail views with filtering and sorting.",
        "Built a second synthetic data tool using scenario-based rules and reusable member profiles to generate, schema-validate, edit and export event payloads (JSON/ZIP) for AEP testing.",
        "Integrated an existing standalone synthetic data tool into an internal **Adobe Experience Platform (AEP)** console via an iframe, re-architecting that section with a route-level full-width layout.",
        "Embedded the second tool in the React/MUI console through a reusable tool-page shell and a **Shadow DOM** wrapper with proxied window/document APIs, isolating styles and scripts without a rewrite.",
        "Unified both tools in one accessible tabbed interface (ARIA tablist) with consistent loading states.",
        "Made the console sidebar keyboard-accessible with **WAI-ARIA** (listbox, roving focus, aria-expanded/aria-controls) and fixed a localStorage race condition that broke its state on route changes."
      ],
      tags: ["Python", "FastAPI", "PostgreSQL", "REST API", "RBAC", "Next.js", "React", "AEP"]
    },
    {
      title: "Software Engineering Intern",
      company: "UVXYZ Labs Pvt. Ltd.",
      dates: "Jul 2025 – Dec 2025",
      current: false,
      bullets: [
        "Developed Python/Django backend web applications on the **Model-View-Template** architecture, including a Dynamic Blog Platform with full CRUD, user authentication, session handling and role-based access control.",
        "Engineered a **Dynamic Pricing Algorithm** for a commercial e-commerce application with real-time price calculations based on quantity, product variants, taxes and discounts."
      ],
      tags: ["Python", "Django", "MVT", "Authentication", "RBAC", "Pricing logic"]
    }
  ]
};
