# Ishrar Islam, portfolio

Live at https://ishrar436.github.io/Ishrar_Islam__Portfolio/

Plain HTML, CSS and JavaScript. There is no build step and nothing to install: open `index.html`, or host the folder anywhere.

## What is in it

- A 3D network (three.js) where every point is a project and a line means two projects share technology. Drag to turn it, pick a point to open it
- A moving background that takes a new shape in each section: a neural network, a data landscape, a 3D grid, a loss surface, a knot and `</>`
- A portrait that works like an object detector: each thing it finds opens a part of the site
- A job matcher: paste a job post to see which skills match and which projects show them. It runs in the browser and sends nothing
- Every project, with filters and a preview
- Two games, Dino Run and Snake, that play themselves until you take over
- A 404 page with Dino Run on it (`404.html`)

## Changing things

| To change | Edit |
|---|---|
| Projects, skills, papers, education, links | `js/data.js` |
| Headings, the intro and the About text | `index.html` |
| Colours, type and layout | `css/style.css` (the main colours are on the first lines) |
| How things behave | `js/main.js` |
| The 3D network and background | `js/scene.js` (the network builds itself from `js/data.js`; section colours are in `GLOW`) |

**To add a project,** copy an entry in `PROJECTS` in `js/data.js` and change it. For a picture, put a `.webp` or `.jpg` in `assets/img` and name it in `img`. Without one, the site draws a small network instead. The project joins the 3D network by itself, linked by its `tech` list.

**To teach the job matcher a skill,** add it to `ALIAS` in `js/main.js` with the ways people write it.
