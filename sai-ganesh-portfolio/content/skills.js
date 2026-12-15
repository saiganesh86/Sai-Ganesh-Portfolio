/* ============================================================
   SKILLS SECTION
   - Each group is one card. Add or remove items freely.
   - wide: true makes a card stretch across two columns.
   ============================================================ */
window.SITE = window.SITE || {};

SITE.skills = {
  kicker: "Skills",
  heading: "Tools I work with",

  groups: [
    { title: "Languages",            items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"] },
    { title: "Backend & Databases",  items: ["FastAPI", "Django", "Flask", "REST APIs", "PostgreSQL", "MySQL"] },
    { title: "AI / ML",              items: ["TensorFlow", "Keras", "NumPy", "Pandas", "Deep Learning"] },
    { title: "Testing & Automation", items: ["Playwright", "Postman"] },
    { title: "Frontend",             items: ["React", "Next.js", "Vite", "Material UI", "Bootstrap 5", "Shadow DOM", "Responsive Design"] },
    { title: "Platforms & Tools",    items: ["Adobe Experience Platform", "Git", "GitHub", "GitHub Copilot", "Docker"] },
    { title: "Practices",            items: ["SDLC", "Agile", "Code Review", "RBAC", "Web Accessibility (WAI-ARIA)", "Synthetic Test Data Generation"], wide: true }
  ]
};
