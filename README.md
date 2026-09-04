# Ishrar Islam — Portfolio Website (Aurora Theme)

A single-page portfolio built with **React (via CDN) + HTML + CSS + JavaScript**.
No build step, no npm install — just static files.

This version has a dark "aurora" theme: a deep, muted teal/violet/pink glow,
a starfield, a simple dot cursor with a soft particle trail, and solid,
color-accented cards (projects, education, contact) instead of transparent
glass panels.

**Latest revision:** darker background shades, opaque/solid cards for
readability, a category-colored accent on projects (border, title, tags) and
platform-colored accents on contact cards, a tighter head-and-shoulders crop
on the hero photo, the hero bio line and floating badges removed, and the
cursor is now a single dot (no trailing ring) plus a soft mouse-reactive glow
behind the hero photo.

## Folder structure

```
portfolio/
├── index.html                  ← open this directly, just double-click it
├── README.md                   ← this file
├── css/
│   └── style.css               ← all styling: aurora background, colors, buttons, layout
├── js/
│   ├── data.js                 ← ALL your content lives here: bio, education,
│   │                              every project, publications, contact info
│   ├── app.jsx                 ← the React components / page logic, written in JSX
│   │                              (kept for readability/editing — not loaded directly)
│   ├── app.js                  ← app.jsx pre-compiled to plain JavaScript; this is
│   │                              the file index.html actually loads
│   └── cursor-effects.js       ← the custom cursor + particle trail, kept separate
│                                  from the page logic so it's easy to tweak or remove
└── assets/
    └── images/
        ├── profile.jpg          ← your photo (used in the hero section)
        ├── institutions/
        │   ├── aiub-logo.jpg
        │   ├── dcc-logo.jpg
        │   └── monipur-logo.jpg
        └── projects/            ← EMPTY — this is where you add project screenshots
```

## Opening it

Just **double-click `index.html`** — it opens straight in your browser, no
server needed. Earlier versions of this template used an in-browser tool
(Babel) to convert `app.jsx` to real JavaScript on the fly, which browsers
block when a page is opened directly from disk (a `file://` link) rather than
served over `http://`. That's now fixed: `app.jsx` is pre-compiled into
`js/app.js` ahead of time, and `index.html` loads that instead — so nothing
needs converting in the browser and double-clicking just works.

If you ever want to deploy it properly online, any static host works too:
GitHub Pages, Netlify, Vercel, or plain shared hosting — just upload the whole
`portfolio/` folder.

## Adding your project screenshots

Projects currently show a placeholder (a colored panel with a small icon)
because you don't have screenshots yet. To add one, drop an image into
`assets/images/projects/` named **exactly** like the project's title, all
lowercase, spaces replaced with hyphens, `.jpg` extension. Examples:

| Project name (in `data.js`)              | Expected filename                          |
|-------------------------------------------|---------------------------------------------|
| Tempest Car Wash                          | `tempest-car-wash.jpg`                       |
| ZeroHunger                                | `zerohunger.jpg`                             |
| Multimodal Ensemble — Rice, Wheat, Maize  | `multimodal-ensemble-rice-wheat-maize.jpg`   |
| Guardian of Milkyway                      | `guardian-of-milkyway.jpg`                   |

The site checks for that file automatically — if it exists, it replaces the
placeholder; if not, the placeholder just stays. No code changes needed.
(If you'd rather use `.png`, tell me and I'll adjust the code to match.)

## Editing your content

Everything text-based — your bio, skills, education, the list of projects,
publications, contact links — is in **`js/data.js`**. It's plain JavaScript
objects/arrays with comments marking each section, so you can edit names,
descriptions, links, or add new projects directly there without touching the
design code in `app.jsx` or `style.css`.

## Editing the design

- Colors, fonts, spacing, background animation → `css/style.css` (see the
  `:root` block at the top for the color palette: `--teal`, `--violet`,
  `--pink` drive the whole aurora look). Changes here apply instantly on
  reload — no compiling needed.
- Page layout / structure / behavior (nav, hero, project filtering, etc.)
  → `js/app.jsx`. **Important:** because `index.html` actually loads the
  pre-compiled `js/app.js`, any edit to `app.jsx` needs to be recompiled to
  take effect. The easiest way: paste the edited `app.jsx` content into the
  Babel REPL at https://babeljs.io/repl (with the "react" preset ticked on
  the left), copy the JavaScript it outputs on the right, and paste that
  into `js/app.js`. Or just ask Claude to make the change and hand you the
  updated `app.js` directly.
- The custom cursor, its trailing particles, and click-burst effect →
  `js/cursor-effects.js`. It's plain JavaScript (no compiling needed) and
  automatically turns itself off on touch/mobile screens.
