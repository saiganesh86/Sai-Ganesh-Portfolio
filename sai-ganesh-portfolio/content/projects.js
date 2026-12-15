/* ============================================================
   PROJECTS SECTION
   - To add a project: copy one { ... } block (with its comma) and edit it.
   - "context" is the small label above the title.
   - "facts" are the two short lines at the bottom of each card.
   ============================================================ */
window.SITE = window.SITE || {};

SITE.projects = {
  kicker: "Projects",
  heading: "Selected work",
  intro: "A look at what I’ve designed and built, from internal platforms to machine-learning experiments.",

  items: [
    {
      context: "Eli Lilly",
      title: "Work-Request Platform",
      description: "A full-stack platform I designed and built end to end, for submitting, triaging, prioritizing and tracking requests through an approval lifecycle — with owners, comments, dependencies and upvotes. FastAPI and PostgreSQL backend with a Next.js and React frontend featuring list, board and detail views.",
      tags: ["Python", "FastAPI", "PostgreSQL", "Next.js", "React"],
      facts: [
        "Layered route → service → repository backend",
        "Versioned REST API, RBAC, httpOnly cookie sessions, rate limiting"
      ]
    },
    {
      context: "Eli Lilly",
      title: "AEP Synthetic Data Generator",
      description: "Generates AEP event payloads from scenario-based rules and reusable member profiles. Payloads can be schema-validated, edited in place, and exported as JSON or ZIP for platform testing.",
      tags: ["JavaScript", "JSON Schema", "AEP"],
      facts: [
        "Scenario rules + reusable member profiles",
        "Validate → edit → export (JSON / ZIP)"
      ]
    },
    {
      context: "Eli Lilly",
      title: "AEP Console Integration",
      description: "Brought two synthetic data tools into one React/MUI console: an existing app via iframe with a route-level full-width layout, and the new tool through a reusable tool-page shell and a Shadow DOM wrapper that isolates styles and scripts without a rewrite.",
      tags: ["React", "MUI", "Shadow DOM", "iframe"],
      facts: [
        "Proxied window/document APIs for the embedded tool",
        "Single ARIA tabbed interface with consistent loading states"
      ]
    },
    {
      context: "UVXYZ Labs",
      title: "Dynamic Blog Platform & Pricing Engine",
      description: "A Django MVT blog platform with CRUD, authentication, sessions and role-based access, plus a dynamic pricing algorithm for a commercial e-commerce app that calculates prices in real time from quantity, variants, taxes and discounts.",
      tags: ["Python", "Django", "MVT"],
      facts: [
        "Role-based access control and session handling",
        "Real-time price calculation logic"
      ]
    },
    {
      context: "Personal",
      title: "EsportsTalks Website & CMS",
      description: "Full-stack developer on an esports platform. I build the public website and the content management system that a team of contributors uses to maintain verified data on games, organizations, players and rosters, with duplicate detection and a review workflow before anything goes live.",
      tags: ["Full-Stack", "CMS", "Role-Based Access", "Bulk Import"],
      facts: [
        "Duplicate warnings, plus proof-link validation on career data",
        "Approval workflow: contributor submissions reviewed before publishing"
      ]
    },
    {
      context: "Personal",
      title: "Early Cancer Detection Using Deep Learning",
      description: "A binary classifier that predicts early-stage cancer from simulated high-dimensional biomarker data. Features were normalized with StandardScaler to improve convergence; the model is a dense DNN with dropout, validated on an 80-20 split.",
      tags: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas"],
      facts: [
        "Adam optimizer, binary cross-entropy loss",
        "Dropout regularization to curb overfitting"
      ]
    }
  ]
};
