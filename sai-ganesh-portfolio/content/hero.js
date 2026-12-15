window.SITE = window.SITE || {};

SITE.hero = {
  greeting: "Hi, I’m",
  name: "Sai Ganesh",
  headlinePrefix: "I build",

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

  primaryButton: { label: "View my work", href: "#projects" },
  secondaryButton: { label: "Get in touch", href: "#contact" },

  code: {
    fileName: "sai.py",
    className: "SaiGanesh",
    lines: [
      ["backend", ["FastAPI", "Django", "PostgreSQL"]],
      ["frontend", ["Next.js", "React"]],
      ["base", "Hyderabad, IN"]
    ]
  },

  chips: ["🐍 Python", "⚡ FastAPI", "🐘 PostgreSQL"]
};