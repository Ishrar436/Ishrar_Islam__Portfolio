# Ishrar Islam, portfolio

Live at https://ishrar436.github.io/Ishrar_Islam__Portfolio/

Plain HTML, CSS and JavaScript. There is no build step and nothing to install: open `index.html`, or host the folder anywhere.

## What is in it

- A portrait that works like an object detector: each thing it finds opens a part of the site
- A job matcher: paste a job post to see which skills match and which projects show them. It runs in the browser and sends nothing
- Every project, with filters and a preview
- A playable Snake that plays itself until you take over

## Changing things

| To change | Edit |
|---|---|
| Projects, skills, papers, education, links | `js/data.js` |
| Headings, the intro and the About text | `index.html` |
| Colours, type and layout | `css/style.css` (the colours are on the first lines) |
| How things behave | `js/main.js` |

**To add a project,** copy an entry in `PROJECTS` in `js/data.js` and change it. For a picture, put a `.webp` or `.jpg` in `assets/img` and name it in `img`. Without one, the site shows the project's name instead.

**To teach the job matcher a skill,** add it to `ALIAS` in `js/main.js` with the ways people write it.
