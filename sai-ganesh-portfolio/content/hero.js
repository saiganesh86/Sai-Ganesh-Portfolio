/* ============================================================
   HOME / HERO SECTION  (the top of the page)
   Tip: wrap words in **double stars** to make them bold.
   ============================================================ */
window.SITE = window.SITE || {};

SITE.hero = {
  greeting: "Hi, I’m",
  name: "Sai Ganesh",
  headlinePrefix: "I build",

  // These words type and delete one after another after "I build".
  typedPhrases: [
    "Python backends",
    "REST APIs",
    "FastAPI & Django services",
    "full-stack tools"
  ],

  intro:
    "Python developer based in Hyderabad, specialising in backend systems. I design and develop " +
    "well-structured, layered REST APIs using **FastAPI** and **Django** with **PostgreSQL**, and I build " +
    "complete web applications, from database to user interface, using **Next.js** and **React**.",

  primaryButton:   { label: "View my work", href: "#projects" },
  secondaryButton: { label: "Get in touch", href: "#contact" },

  // The four numbers under the hero.
  stats: [
    { value: "2", label: "Internships" },
    { value: "3", label: "Python web frameworks" },
    { value: "2", label: "SQL databases" },
    { value: "1", label: "Full-stack platform built end to end" }
  ],

  // The small code window on the right.
  code: {
    fileName: "sai.py",
    className: "SaiGanesh",
    // Each line is  [ "name", "value" ]  or  [ "name", ["item 1", "item 2"] ]
    lines: [
      ["backend",  ["FastAPI", "Django", "PostgreSQL"]],
      ["frontend", ["Next.js", "React"]],
      ["base",     "Hyderabad, IN"]
    ]
  },

  // The three floating labels around the code window.
  chips: ["🐍 Python", "⚡ FastAPI", "🐘 PostgreSQL"]
};
