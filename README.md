# BoxStudio Research

Website for the **BoxStudio Research** branch of [Box Studio](https://www.boxstudio.cc/) — an interdisciplinary initiative combining life sciences, natural sciences, and neural network artificial intelligence to build decision systems grounded in how humans actually feel, think, and sustain productive work.

## Contact

- **Nathan** — Student Researcher & Lead, BoxStudio Research
- **Email:** [nathan@boxstudio.cc](mailto:nathan@boxstudio.cc)
- **Studio:** [boxstudio.cc](https://www.boxstudio.cc/)

## Site Structure

- `index.html` — Overview, mission, interactive Bio-Neural Alignment Stack, 6 research pillars, studio-to-science context, interactive Cognitive Load & Flow Simulator, and researcher spotlight.
- `research.html` — Science & Field Guide covering biological foundations, neuromodulator comparator (interactive), bio-inspired neural computation, human productivity science, searchable/filterable glossary, and verified literature library.
- `framework.html` — 4-layer Bio-Affective Decision Pipeline diagram, 4-phase student-led research roadmap, validated measurement protocol, and ethics/non-manipulation charter.
- `nathan.html` — Dedicated profile page for Nathan with personal research statement, core interests, open questions, reading shelf, and direct collaboration links.
- `styles/main.css` — Shared design system matching BoxStudio's editorial visual identity.
- `scripts/main.js` — Client-side interactivity (navigation drawer, email copy feedback, stack explorer, flow simulator, neuromodulator tabs, glossary filter).
- `assets/` — Official BoxStudio brand assets (`wordmark-ink.png`, `stacked-ink.png`, `skip-ink.png`, `avatar.png`). Note: the source file named `Skip-Ink.svg` contained PNG binary data, so it is stored here as `skip-ink.png`.
- `server.js` — Zero-dependency static server supporting both clean routes (`/research`, `/framework`, `/nathan`) and direct `.html` links.

## Running Locally

Requires Node.js 20 or newer (no npm install required):

```bash
npm start
```

The server listens on `PORT` (default `8080`) and serves at `http://localhost:8080`.

Because every internal link uses relative `.html` filenames and all assets live inside `assets/`, `styles/`, and `scripts/`, the site also deploys cleanly as a static site (for example, on GitHub Pages) or via `npm start`.
