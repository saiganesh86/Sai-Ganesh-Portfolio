/* ============================================================
   SITE-WIDE SETTINGS  →  brand, menu links, footer
   Edit the text between the quotes. Keep the commas and quotes.
   ============================================================ */
window.SITE = window.SITE || {};

SITE.site = {
  // Shown in the browser tab and in search results / link previews.
  pageTitle: "Sai Ganesh Chowdary — Python Backend Developer",
  pageDescription: "Portfolio of Sompalli Sai Ganesh Chowdary — Python backend developer building REST APIs with FastAPI, Django and PostgreSQL.",

  brandInitials: "SG",
  brandName: "Sai Ganesh",

  // Menu links. "href" must match a section id (#about, #experience, ...).
  nav: [
    { label: "About",      href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects",   href: "#projects" },
    { label: "Skills",     href: "#skills" },
    { label: "Education",  href: "#education" },
    { label: "Contact",    href: "#contact", button: true }   // button: true = highlighted button
  ],

  footerName: "Sompalli Sai Ganesh Chowdary",
  backToTop: "Back to top ↑"
};
