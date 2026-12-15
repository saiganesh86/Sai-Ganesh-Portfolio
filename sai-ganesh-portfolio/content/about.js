/* ============================================================
   ABOUT SECTION
   Tip: wrap words in **double stars** to make them bold.
   Icon names you can use: layers, tool, access, cap, mail, phone, pin
   ============================================================ */
window.SITE = window.SITE || {};

SITE.about = {
  kicker: "About",
  heading: "Python backend at the core",

  paragraphs: [
    "I’m a **2026 B.Tech graduate in Data Science and Artificial Intelligence** from " +
    "ICFAI University, currently a software engineering intern at **Eli Lilly and Company**. " +
    "Python is my main language, and backend is where I’m strongest: I build REST APIs and " +
    "services with **FastAPI** and **Django** on top of PostgreSQL.",

    "At UVXYZ Labs I built Django applications and a dynamic pricing engine for a commercial " +
    "e-commerce product. At Lilly I designed the backend for an internal work-request platform " +
    "and built a synthetic-data tool used to test Adobe Experience Platform.",

    "I’ve also built full-stack. I designed and built the entire work-request platform on my own: " +
    "the FastAPI and PostgreSQL backend, the Next.js and React frontend, and everything between, " +
    "so I’m comfortable owning a feature from database to browser."
  ],

  // The three cards on the right.
  cards: [
    {
      icon: "layers",
      title: "Backend architecture",
      text: "Clean route, service and repository layers behind a versioned REST API, secured with role-based access, cookie sessions and rate limiting."
    },
    {
      icon: "tool",
      title: "Data and tooling",
      text: "Python tools that generate, validate and export test data, plus pricing logic and a deep-learning model built with TensorFlow."
    },
    {
      icon: "access",
      title: "End-to-end builds",
      text: "Owning a product from database to browser: FastAPI and PostgreSQL behind a Next.js and React interface, with keyboard accessibility built in."
    }
  ]
};
