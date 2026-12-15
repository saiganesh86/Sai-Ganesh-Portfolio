# Portfolio Website — Complete Guide

A personal portfolio website for **Sompalli Sai Ganesh Chowdary**, built with plain HTML, CSS and JavaScript.
There is **no framework, no installation and no build step**. You edit a file, save it, refresh the browser, and you see the change.

This guide explains every file, how the site was built, and how to change things yourself without any AI help.

---

## Table of contents

1. [Quick start (5 minutes)](#1-quick-start-5-minutes)
2. [Folder map](#2-folder-map)
3. [How the site works (the big idea)](#3-how-the-site-works-the-big-idea)
4. [File-by-file reference](#4-file-by-file-reference)
5. [How to change things (recipes)](#5-how-to-change-things-recipes)
6. [Rules for editing content files](#6-rules-for-editing-content-files)
7. [What we used to build it](#7-what-we-used-to-build-it)
8. [How it was built (history)](#8-how-it-was-built-history)
9. [Responsive design: how the layout adapts](#9-responsive-design-how-the-layout-adapts)
10. [Accessibility features](#10-accessibility-features)
11. [Putting the site online](#11-putting-the-site-online)
12. [Troubleshooting](#12-troubleshooting)
13. [Things worth knowing](#13-things-worth-knowing)

---

## 1. Quick start (5 minutes)

**To view the site:** double-click `index.html`. It opens in your browser. That's it. No server needed.

**To edit it:**

1. Install [Visual Studio Code](https://code.visualstudio.com/) (free). It colours the code and warns you about typos.
2. Open the whole folder in VS Code (File → Open Folder).
3. Open a file from the `content/` folder (for example `content/about.js`).
4. Change the text between the quotes. Save with `Ctrl + S`.
5. Go to the browser tab and press `Ctrl + F5` (hard refresh). Your change appears.

**Optional but handy:** install the VS Code extension **Live Server**. Right-click `index.html` → "Open with Live Server". The page then refreshes by itself every time you save.

> **The golden rule:** to change *words*, you almost always only need the files in the `content/` folder. You rarely need to touch anything else.

---

## 2. Folder map

```
sai-ganesh-portfolio/
│
├── index.html          ← The page skeleton (structure + icons). Rarely edited.
├── styles.css          ← All the main looks: colours, spacing, layout, responsive rules.
├── enhance.css         ← Optional extra visual effects (glow, hover effects, etc.).
├── render.js           ← Builds each section of the page from your content files.
├── script.js           ← Behaviour: menu, theme toggle, typing effect, scroll animations.
├── enhance.js          ← Optional extra effects (scroll bar, cursor glow, magnetic buttons).
├── README.md           ← This guide.
│
└── content/            ← ★ THE FOLDER YOU WILL EDIT MOST ★ (all your words live here)
    ├── site.js         ← Page title, menu links, brand name, footer
    ├── hero.js         ← Top of the page: intro, typed words, numbers, code box
    ├── about.js        ← About section
    ├── experience.js   ← Jobs / internships
    ├── projects.js     ← Projects
    ├── skills.js       ← Skills
    ├── education.js    ← Education
    └── contact.js      ← Email, phone, LinkedIn, location + Contact section
```

---

## 3. How the site works (the big idea)

Most simple websites have all their words buried inside one huge HTML file. Finding anything is painful. This site is organised differently:

```
 content/*.js  ──►  render.js  ──►  the page you see
 (your words)       (the builder)   (HTML created in the browser)
```

1. **Your words** are stored as neat lists in the `content/` files (e.g. a list of projects).
2. When the page loads, **`render.js`** reads those lists and *builds* the HTML for each section.
3. **`styles.css`** makes it look good. **`script.js`** adds behaviour. **`enhance.*`** adds optional polish.

So if you add a new project to `content/projects.js`, a new project card **appears automatically** — correctly styled, animated and responsive. You never write any HTML for it.

### Load order (matters!)

At the bottom of `index.html`, the scripts load in this order:

```
content/site.js … content/contact.js   →  render.js  →  script.js  →  enhance.js
 (the data)                               (builds page)  (behaviour)   (extras)
```

The data must load **before** `render.js`, and `render.js` must load **before** `script.js` (because `script.js` needs the page to exist). Don't reorder these lines.

---

## 4. File-by-file reference

### `index.html` — the skeleton

The one and only page. It contains:

- A comment at the top listing which content file controls what.
- The `<head>`: page title, description, favicon (the small "SG" icon in the browser tab), Google Fonts link, and the stylesheet links.
- A tiny script that sets dark/light theme *before* the page paints (prevents a white flash).
- An **icon sprite**: a hidden block of SVG icons (mail, phone, LinkedIn, pin, arrow, etc.) that the rest of the page re-uses.
- The header (logo, menu, theme button, hamburger button).
- Empty "slots" — `<section data-render="about">` and so on. `render.js` fills each slot.
- The footer slot and the list of `<script>` tags.

**Edit it when:** you want to change the favicon letters, add a new icon, add a brand-new section, or change fonts.

> The page `<title>` and description in `index.html` are only fallbacks. The real ones come from `content/site.js` and replace them as the page loads.

### `styles.css` — the main design

Every colour, size, spacing and layout rule. Organised top to bottom with comment headings:

| Section in the file | What it controls |
|---|---|
| `:root { … }` (top) | **Colours, fonts, corner roundness, content width** for the dark theme. Change a colour here and it changes everywhere. |
| `:root[data-theme="light"]` | The same variables for the light theme. |
| Reset / base | Default text, links, focus outlines, text selection colour. |
| Header | The fixed top bar and the mobile dropdown menu. |
| Buttons | Primary (gradient) and ghost (outline) buttons. |
| Sections | Spacing between sections, headings, the card style. |
| Hero | The top banner, background blobs, code box, floating chips, stats strip. |
| About / Timeline / Projects / Skills / Education / Contact / Footer | One block per section. |
| Scroll reveal | The fade-in-on-scroll animation. |
| Breakpoints | Rules that change the layout for tablets and desktops (see [section 9](#9-responsive-design-how-the-layout-adapts)). |
| Reduced motion / Print | Accessibility and printing rules. |

**Edit it when:** you want a different colour scheme, spacing, font size or layout.

### `enhance.css` and `enhance.js` — optional extras

Extra polish layered on top of the main design: scroll progress bar, cursor-following glow, card spotlight, hero depth effect, magnetic buttons, numbered project cards, gradient section titles, and so on.

They are **fully optional and separate on purpose.**
**To remove all of it:** delete these two lines from `index.html` (both are marked with a comment):

```html
<link rel="stylesheet" href="enhance.css" />
<script src="enhance.js"></script>
```

The site goes back to the plain design, and nothing else breaks.

### `render.js` — the page builder

Reads the `content/` files and creates the HTML for the header menu, hero, about, experience, projects, skills, education, contact and footer.

- It turns `**word**` in your text into **bold**.
- It *escapes* text, so special characters like `<` and `&` can never break the page.
- Each section is built inside its own safety wrapper. **If one content file has a typo, only that section shows a red error message — the rest of the page keeps working.**

**Edit it when:** you want to change *how* a section is built (for example, adding a new field like a "GitHub link" to project cards). You don't need to touch it just to change text.

### `script.js` — behaviour

| Feature | What it does |
|---|---|
| Theme toggle | Switches dark/light and remembers your choice (browser `localStorage`). First visit follows the visitor's system setting. |
| Mobile menu | Opens/closes the hamburger menu. Closes on link tap, `Esc`, or tapping outside it. |
| Header shadow | Adds a border/shadow to the header once you scroll. |
| Scroll-spy | Highlights the current section in the menu. |
| Scroll reveal | Fades sections in as you scroll to them. |
| Typing effect | Types and deletes the words from `typedPhrases` in `content/hero.js`. |

### `content/site.js`

Page title (browser tab) and search description, the "SG" brand letters and name, the **menu links**, footer name, and the "Back to top" text.

### `content/hero.js`

The top of the page: greeting, your name, the "I build …" typed words, the intro paragraph, the two buttons, the **four number boxes**, the **small code window** (file name, class name, lines), and the **three floating chips**.

### `content/about.js`

The About heading, paragraphs, and the three cards (each has an icon, a title and a description).

### `content/experience.js`

Your jobs, newest first. Each job: title, company, dates, whether it's current (green badge), bullet points, and tags.

### `content/projects.js`

Project cards. Each: small label (`context`), title, description, tags, and two short `facts` lines. Project numbers (01, 02…) are added automatically.

### `content/skills.js`

Skill groups. Each group is one card with a title and a list of items.

### `content/education.js`

Education entries: dates, qualification, school, score.

### `content/contact.js`

Your email, phone, LinkedIn and location — **written once, used everywhere** (the hero icons *and* the contact section). Also the Contact section's heading and text.

---

## 5. How to change things (recipes)

### Change a word or sentence
Open the matching `content/` file, change the text between the quotes, save, refresh.

### Make words bold
Wrap them in double stars: `"I work with **FastAPI** and **Django**."`

### Add a new project
Open `content/projects.js`. Copy one whole block from `{` to `}` (including the comma after it), paste it where you want it, and edit the text:

```js
{
  context: "Personal project · Web app",     // small label above the title
  title: "My New Project",
  description: "What it does, in one or two sentences.",
  tags: ["Python", "FastAPI"],
  facts: [
    "First short point",
    "Second short point"
  ]
},
```

The order in the file is the order on the page.

### Add a job
Same idea in `content/experience.js`. Put the newest job first. Set `current: true` for the green "Current" badge, or `false` for none. When you start a new job, change the old one's `current` to `false`.

### Add / remove a skill
In `content/skills.js`, add or delete items inside the `items: [ … ]` list. To add a whole new card, copy one group line. Add `wide: true` to make a card stretch across the full row.

### Change your contact details
Only edit `content/contact.js`. Notes:
- `phoneLink` must be digits with country code and no spaces: `"+918688290002"`.
- `phoneDisplay` is just how it *looks*, so spaces are fine.

### Change the menu
Edit `nav` in `content/site.js`. The `href` must match a section's id: `#about`, `#experience`, `#projects`, `#skills`, `#education`, `#contact`.
To remove a menu item, delete its line.

### Hide a section completely
Delete (or comment out) its line in the menu in `content/site.js`. To remove the section from the page itself, delete its `<section … data-render="…">` line in `index.html`. `render.js` will simply skip it.

### Change the typed words
`typedPhrases` in `content/hero.js`. Needs at least two phrases to animate.

### Change the code box in the hero
In `content/hero.js` → `code`. Each line is `["name", "value"]` or `["name", ["item1", "item2"]]`. Long lists wrap onto new lines automatically.

### Add a "Download Resume" button
1. Copy your resume PDF into the main folder (next to `index.html`), e.g. `resume.pdf`.
2. In `content/hero.js`, change the second button:
   ```js
   secondaryButton: { label: "Download resume", href: "resume.pdf" },
   ```

### Add a link to a project (GitHub / live demo)
This needs a small code change, because project cards don't have a link field yet. Ask someone to add a `link` field in `render.js` — or, quick workaround: put the link as text in a `facts` line.

### Change colours
Open `styles.css` and edit the variables at the very top:

| Variable | Meaning |
|---|---|
| `--bg` | Page background |
| `--surface` | Card background |
| `--text` | Main text colour |
| `--muted` | Softer grey text |
| `--accent` | Main accent (purple-blue) |
| `--accent-2` | Second accent (cyan) |
| `--grad` | The gradient used on buttons and headings (mixes the two accents) |

There are **two sets**: the first for dark theme, the second `:root[data-theme="light"]` for light theme. Change both so they stay consistent.
Tip: to pick colours, search "color picker" in Google, and copy the `#xxxxxx` code.

### Change fonts
In `index.html`, the Google Fonts `<link>`; and in `styles.css`, the `--font` and `--mono` variables. Currently: **Inter** (text) and **JetBrains Mono** (code-style labels).

### Change the favicon (browser tab icon)
In `index.html`, find the long `<link rel="icon" href="data:image/svg+xml,…">` line. The letters `SG` are near the end of it. Replace them with your initials.

### Change an icon in the About cards
In `content/about.js`, set `icon:` to one of: `layers`, `tool`, `access`, `cap`, `mail`, `phone`, `pin`. (Other icons used elsewhere: `linkedin`, `arrow`, `down`, `sun`, `moon`.) A wrong name just shows an empty tile.

### Remove the extra visual effects
Delete the two `enhance` lines in `index.html` (see [section 4](#4-file-by-file-reference)).

### Turn off one specific effect
Open `enhance.css`; each effect has a numbered comment heading. Delete that block (or wrap it in `/* … */` to disable it). Example: to stop section titles filling with colour on hover, remove the part under *"4. Text and headings respond"* that starts with `.section-head h2, .contact-copy h2 {`.

### Add a brand-new section (advanced)
1. Create `content/mysection.js` (copy a small one such as `education.js` as a template, and set `SITE.mysection = { … }`).
2. In `index.html`, add `<section id="mysection" class="section" data-render="mysection"></section>` and a `<script src="content/mysection.js"></script>` line (before `render.js`).
3. In `render.js`, add a `run('mysection', function () { … })` block, copied from a similar section.
4. In `content/site.js`, add a menu link.

---

## 6. Rules for editing content files

The `content/` files are JavaScript, so they have strict punctuation. Almost every problem comes from one of these:

| Rule | Example |
|---|---|
| **Text goes in double quotes** | `title: "My Project"` |
| **Every item ends with a comma**, except the last in a list (a trailing comma is also fine) | `["A", "B", "C"]` |
| **Don't put a double quote inside text.** Use a single quote or the curly one `’`, or escape it as `\"` | `"It\"s"` ✗ → `"It’s"` ✓ |
| **Apostrophes are fine** inside double-quoted text | `"I’m a developer"` ✓ |
| **Every `{` needs a `}` and every `[` needs a `]`** | Copy whole blocks to stay safe |
| **Long text can be split across lines** with `+` | `"First part " + "second part"` |
| **Don't use HTML tags** like `<b>` in text. They're shown literally. Use `**bold**` instead. | |
| **Lines starting with `//`** are notes to you; the site ignores them | `// this is a comment` |

**Safe-editing habit:** change one thing, save, refresh, check. If something breaks, you know exactly which edit caused it. VS Code underlines mistakes in red — look for those.

---

## 7. What we used to build this

| Layer | Technology | Why |
|---|---|---|
| Structure | **HTML5** (semantic tags: `header`, `main`, `section`, `article`, `nav`, `footer`) | Meaningful structure helps screen readers and search engines. |
| Styling | **CSS3**: custom properties (variables), Grid, Flexbox, `clamp()`, `color-mix()`, `backdrop-filter`, media queries | Modern layout without any library. Variables make theming easy. |
| Behaviour | **Vanilla JavaScript** (no libraries) | Keeps the site fast and dependency-free. |
| Browser features | `IntersectionObserver` (scroll animations & menu highlighting), `localStorage` (remembers theme), `matchMedia` (screen size, dark mode, reduced motion), Pointer Events (cursor effects) | Built into browsers; no add-ons. |
| Icons | **Inline SVG sprite** in `index.html` | Sharp at any size, recolourable with CSS, no extra downloads. |
| Fonts | **Google Fonts**: Inter and JetBrains Mono | Clean modern look. Falls back to system fonts if offline. |
| Content system | Plain JavaScript objects in `content/*.js` rendered by `render.js` | Lets you edit words without touching layout code. |
| Build tools | **None** | No Node, no npm, no bundler. The files you edit are the files that run. |

Design choices: dark theme by default with a light option, one gradient accent (indigo → cyan), card-based layout, monospace "code" labels as a nod to being a developer, and subtle motion.

---

## 8. How it was built (history)

The site was built step by step with an AI assistant (Claude Code). In order:

1. **First version** — a complete one-page portfolio created from the resume PDF: hero, About, Experience timeline, Projects, Skills, Education, Contact. Responsive from the start, with dark/light theme, mobile menu, scroll animations, a typing effect, accessibility features and a print stylesheet.
2. **Refocus on Python backend** — the wording, ordering, stats, skills and project order were changed to lead with Python/FastAPI/Django, with full-stack as a second strength.
3. **About section rewrite** — updated to reflect that you have graduated, and the three card descriptions were improved.
4. **Hero clean-up** — removed the role/company pill and the role/company lines from the code box.
5. **Split into content files** — all text was moved out of `index.html` into the `content/` folder, with `render.js` building the page. This is what makes editing easy.
6. **Bug fixes** — the floating "FastAPI" chip no longer covers code, and the "Back to top" link now works (the `#top` anchor had been on a fixed header, which browsers can't scroll to).
7. **Content trims** — removed the sidebar project card and the Core CS skills card; reordered projects (Lilly first, then UVXYZ, then the personal project).
8. **Design extras** — `enhance.css` / `enhance.js`: scroll progress bar, section heading accents, card spotlight, numbered projects, timeline glow, hover polish.
9. **Whole-page responsiveness** — cursor-following background glow, hero depth effect, magnetic buttons, shine on buttons, heading gradient fill, animated menu underline, and touch "press" feedback for phones.
10. **This guide.**

**Important honesty note:** during the build, the assistant's tool for running commands and opening a browser was unavailable, so the later versions were written carefully but **not visually tested by the assistant**. You have been the tester through your screenshots. Whenever you open the site after a change, scroll through every section on both a wide window and a phone-sized window (see below).

---

## 9. Responsive design: how the layout adapts

The CSS is written **mobile-first**: base styles are for phones, then `@media (min-width: …)` rules add changes for bigger screens.

| Screen width | What changes |
|---|---|
| **Phones** (under 640px) | Single column. Hamburger menu. Stats in a 2×2 grid. |
| **480px+** | Your name appears next to the logo. |
| **640px+** (large phones / small tablets) | Stats in one row of 4. Projects and skills in 2 columns. Timeline gets more indent. |
| **900px+** (laptops) | Full menu in the header (hamburger disappears). Hero becomes two columns (text + code box). Projects in 3 columns, Skills in 3 columns, About in two columns. |
| **1200px+** | Slightly larger base text. |
| **Under 380px** (very small phones) | Buttons stack full-width; floating chips are hidden to save space. |

**How to test without a phone:** in Chrome or Edge, press `F12`, then `Ctrl + Shift + M` (device toolbar). Pick a phone model from the dropdown, or drag the page edge to resize. Check every section at roughly **360px, 768px and 1280px wide**.

Other responsive touches: text sizes use `clamp()` so they scale smoothly; the page never scrolls sideways (`overflow-x: hidden`); the dynamic viewport unit `100dvh` keeps the mobile menu correct as phone browser bars hide and show.

---

## 10. Accessibility features

Accessibility matters (and is a strength on your resume), so it's built in:

- **"Skip to content"** link for keyboard users (press `Tab` once on page load).
- **Visible focus outlines** when tabbing.
- **Semantic HTML** and **ARIA attributes**: the menu button announces open/closed (`aria-expanded`), the current menu section is marked (`aria-current`), decorative things are hidden from screen readers (`aria-hidden`).
- The animated typing text is hidden from screen readers, and a plain-text version is provided instead, so it isn't read letter by letter.
- **Reduced motion:** if a visitor's device is set to reduce motion, animations and cursor effects are switched off.
- Menu closes with `Esc`. Colour contrast was chosen for readable text in both themes.
- The site is fully usable with a keyboard only.

---

## 11. Putting the site online

Upload the **whole folder**, including `content/`, `render.js`, `enhance.css` and `enhance.js` — not just `index.html`. A missing file means a broken page.

**Easiest — Netlify Drop:**
1. Go to <https://app.netlify.com/drop>.
2. Drag the whole `sai-ganesh-portfolio` folder onto the page.
3. You get a live link immediately. Create a free account to keep it permanently.

**GitHub Pages (a long-term free link):**
1. Create a public repository on GitHub.
2. Upload all the files and folders, keeping the same structure.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two your site is at `https://<username>.github.io/<repo-name>/`.

**To update the live site later:** change your files, then upload them again (Netlify: drag the folder again; GitHub: upload the changed files and commit).

**Before publishing:** your email address and phone number are visible on the page to everyone. Remove any you don't want public (in `content/contact.js` — and delete the matching rows/buttons if you blank them).

---

## 12. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| **Changes don't appear** | Hard refresh with `Ctrl + F5`. Make sure you saved (`Ctrl + S`) and edited the right file. |
| **A section shows a red box "Could not load content/xxx.js"** | A typo in that file: a missing comma, quote or bracket. Open the file; VS Code marks the problem in red. |
| **Whole page is empty or half-built** | Press `F12` → **Console** tab. The red error shows the file and line number. Usually a content file with broken punctuation (see [section 6](#6-rules-for-editing-content-files)). Also check no `<script>` line was deleted from `index.html`. |
| **Section is missing (no error)** | Its `data-render` slot in `index.html` was removed, or its menu `href` doesn't match the section `id`. |
| **A menu link does nothing** | The `href` in `content/site.js` doesn't match any section id. Ids are lowercase: `#about`, `#experience`, `#projects`, `#skills`, `#education`, `#contact`. |
| **Text shows `**` stars** | Stars must be in pairs: `**word**`. A single star is shown literally. |
| **Strange characters (�)** | Save files as **UTF-8** (VS Code's default). |
| **Fonts look different** | Google Fonts needs internet. Offline, system fonts are used. |
| **Mouse effects feel too strong** | Open `enhance.css`; lower the `opacity` values, or delete the effect blocks (see recipes). |
| **Theme is stuck on dark/light** | It's remembered per browser. Click the sun/moon button, or clear site data. |
| **Layout looks broken only on my phone** | Test at 360px wide with the device toolbar (`F12` → `Ctrl + Shift + M`) to reproduce it. |
| **Something broke and you don't know why** | Undo with `Ctrl + Z` in VS Code, or retrace your last edit. Keep a **backup copy of the whole folder** before big changes. |

---

## 13. Things worth knowing

- **Make backups.** Before a big edit, copy the entire folder (e.g. `sai-ganesh-portfolio-backup`). Or learn Git — it's on your resume and is perfect for this.
- **Edit one thing at a time**, then refresh. It makes mistakes easy to find.
- **Don't rename files or folders** without also updating the matching `<script>` / `<link>` lines in `index.html`.
- **Order inside `content/` files equals order on the page** (jobs, projects, skills, menu links).
- **Keep text short.** Cards look best when descriptions are 2–4 lines. Very long text makes cards uneven.
- **Stats boxes:** the layout is built for four. More than four will wrap onto a second row.
- **Floating chips:** only the first three in `chips` are used.
- **Timeline:** the first job in the list gets the glowing green dot (from `enhance.css`). That's why the newest job must be first.
- **Project numbers (01, 02…)** are automatic. Don't type them.
- **No contact form on purpose.** A static site has no server to receive form data. Email and phone links are used instead.
- **Keep the resume and portfolio in sync.** When your resume changes, update the matching content file.
- **Privacy:** anything on the page is public once uploaded. Internal Lilly details are described at a high level; keep it that way and avoid naming internal systems, URLs, or data beyond what your resume says. If unsure, check your employer's policy on sharing work publicly.
- **Statements about being a "graduate" and about building the work-request platform end to end** in `content/about.js`, `content/experience.js` and `content/projects.js` are wording choices. Make sure they match what you want to say.
- **Learning path if you want to go deeper:** (1) HTML & CSS basics — MDN Web Docs (<https://developer.mozilla.org>) is the best free reference; (2) JavaScript basics (arrays, objects, functions); (3) Git & GitHub; (4) later, a framework like React or Next.js — which you already use at work.
- **Useful references:** MDN for any HTML/CSS/JS question; <https://caniuse.com> to check browser support for a CSS feature; <https://webaim.org/resources/contrastchecker/> to check colour contrast if you change colours.

---

*Guide written to match the project files as they currently exist. If you add files, update the folder map in section 2 to keep this guide accurate.*
