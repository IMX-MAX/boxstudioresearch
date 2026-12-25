# BoxStudio Research

Website for **BoxStudio Research**, an independent nonprofit research institute combining life sciences, natural sciences, and neural network artificial intelligence to move beyond statistical pattern matching toward human-aligned decision systems.

## Contact

- **Nathan** — Principal Investigator & Research Group Lead, BoxStudio Research
- **Email:** [nathan@boxstudio.cc](mailto:nathan@boxstudio.cc)
- **Website / Affiliated Org:** [boxstudio.cc](https://www.boxstudio.cc/)

## Site Structure

- `index.html` — Overview, thesis on why statistical pattern-trained AI falls short and what human-like biological reasoning unlocks (3 pattern limits + 6 opportunities), interactive **5-layer Bio-Neural Alignment Stack**, Throughput-Only vs. Bio-Grounded contrast, 6 research pillars, institute mission, interactive **Cognitive Load & Flow Simulator**, and Leadership & Research Groups summary.
- `research.html` — Comprehensive Science & Field Guide covering pattern limits vs. causal/human thought (with Ladder of Causation & 6-row comparison table), 8 biological foundation modules, interactive **Neuromodulator Comparator** with study citations, 6-row bio-inspired neural computation table, 8 human productivity & human–AI empirical modules, **24-term searchable/filterable glossary**, and **29-study verified, filterable literature library**.
- `framework.html` — 4-layer Bio-Affective Decision Pipeline SVG diagram plus detailed technical specifications & falsification criteria, four-phase research program, 6-row validated evaluation protocol, and ethics/non-manipulation charter.
- `people.html` — Official leadership directory with Institute Verification Facts, Principal Investigators (PIs) & Group Leads roster, and 3 enriched Research Groups with anchor literature.
- `nathan.html` — Principal Investigator & Research Group Lead profile page for Nathan with expanded research statement, core interests, 8 open questions, 16-study annotated reading shelf, and direct collaboration links.
- `styles/main.css` — Shared design system matching BoxStudio's editorial visual identity.
- `scripts/main.js` — Client-side interactivity (navigation drawer, email copy feedback, 5-layer stack explorer, flow simulator, neuromodulator tabs, glossary filter, literature library filter/search).
- `assets/` — Official BoxStudio brand assets (`wordmark-ink.png`, `stacked-ink.png`, `skip-ink.png`, `avatar.png`). Note: the source file named `Skip-Ink.svg` contained PNG binary data, so it is stored here as `skip-ink.png`.
- `server.js` — Zero-dependency static server supporting both clean routes (`/research`, `/framework`, `/people`, `/nathan`) and direct `.html` links.

## Running Locally

Requires Node.js 20 or newer (no npm install required):

```bash
npm start
```

The server listens on `PORT` (default `8080`) and serves at `http://localhost:8080`.

Because every internal link uses relative `.html` filenames and all assets live inside `assets/`, `styles/`, and `scripts/`, the site also deploys cleanly as a static site (for example, on GitHub Pages) or via `npm start`.
