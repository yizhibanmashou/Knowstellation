<p align="center">
  <img src="public/assets/readme/cover.png" alt="Knowstellation cover" width="100%">
</p>

<h1 align="center">Knowstellation</h1>

<p align="center">
  <strong>Navigable Knowledge Constellations for Books and Papers</strong>
  <br>
  Transform dense books and research papers into a navigable knowledge star structure.
  Search formulas, read symbols, unfold concepts, and move through the source as an interactive constellation.
</p>

<p align="center">
  <a href="https://knowstellation.13260051624.workers.dev/"><strong>Live demo</strong></a>
  |
  <a href="#quick-start"><strong>Quick start</strong></a>
  |
  <a href="#product-tour"><strong>Product tour</strong></a>
  |
  <a href="#verification"><strong>Verification</strong></a>
  |
  <a href="#deployment-notes"><strong>Deploy</strong></a>
  |
  <a href="#project-background--team"><strong>Project Background</strong></a>
</p>

<p align="center">
  <a href="https://react.dev/"><img alt="React" src="https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white"></a>
  <a href="https://vite.dev/"><img alt="Vite" src="https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white"></a>
  <a href="#verification"><img alt="Tests" src="https://img.shields.io/badge/tests-node%20%2B%20python%20%2B%20e2e-22c55e"></a>
  <a href="#llm-configuration"><img alt="LLM static-first" src="https://img.shields.io/badge/LLM-static--first%20JSON-0ea5e9"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
</p>

Knowstellation turns dense source material into an explorable knowledge constellation. It starts with math-heavy textbooks today and is designed around the broader goal of converting books and papers into navigable structures: learners can search a formula, inspect its symbols, unfold prerequisites step by step, read concept definitions in layers, and follow storyline paths through the source instead of getting lost in a linear page sequence.

Live demo: [https://knowstellation.13260051624.workers.dev/](https://knowstellation.13260051624.workers.dev/)

> **Research Project**: Developed at the **School of Mathematics and Artificial Intelligence, Beijing Institute of Mathematical Sciences and Applications (BIMSA)** (北京雁栖湖应用数学研究院 数学与人工智能学院). See [Project Background & Team](#project-background--team) for advisors, contributors, and citation details.

## Why Knowstellation

Books and papers are usually written as linear pages, but their ideas are not linear. Knowstellation treats a source as a sky of connected knowledge stars: formulas, symbols, concepts, prerequisites, citations, and narrative routes become visible nodes that learners can navigate. The current release focuses on formula-heavy textbook material, while the product direction is broader: turn dense academic sources into inspectable, searchable, source-backed constellations.

The project is intentionally strict about graph quality. Exact references, exact or canonical symbol matches, compound formula groups, and explicit text definitions can enter the main graph. Family-only symbol matches stay as ambiguous audit candidates instead of becoming accepted prerequisite edges.

## Highlights

- **Knowledge constellation reading**: dense chapters become connected stars of formulas, concepts, prerequisites, and source-backed evidence.
- **Formula-first graph reading**: Guided mode combines step-by-step expansion with symbol callouts; Explore opens the chapter-scale graph.
- **Chapter star map**: each chapter opens as a navigable constellation of formulas and recommended entry points.
- **Inline symbol annotations**: hover, focus, or tap symbols and compound groups inside a rendered formula to see compact semantic labels. Runtime LaTeX scanning fills gaps when the offline symbol index misses local variables.
- **Concept and formula maps**: chapter-scale Concept Map and Formula Map views put vocabulary structure and formula prerequisites side by side.
- **Layered concept graph**: Concept mode starts from the concept defined by the current formula, opens prerequisite context in controlled layers, keeps formula evidence folded by default, and lets learners drag concept cards apart when arranging a dense local view.
- **Storyline learning paths**: curated narrative routes connect formulas that share a mathematical idea.
- **Conservative dependency builder**: keeps operator pollution, family-only matches, and fallback definitions out of the accepted graph.
- **Static-first explanations (optional proxy)**: ships pre-generated sharded caches and local textbook explanations cleanly in pure static builds (`VITE_LLM_STATIC_ONLY=true`), with optional server-side DeepSeek proxy support when explicitly enabled.

## Product Tour

### Home star map

Start from the whole book instead of a blank search box. The home view turns chapters, formulas, and curated routes into a navigable constellation, so learners can enter by chapter, formula, or storyline.

<p align="center">
  <img src="public/assets/readme/home.png" alt="Knowstellation home star map" width="100%">
</p>

### Chapter learning entry

Each chapter opens as its own star map. Formula nodes keep the dependency structure visible, while lighter concept entry points give learners a first path into the chapter vocabulary before they start expanding formulas.

<p align="center">
  <img src="public/assets/readme/chapter.png" alt="Chapter star map with concept and formula learning entry points" width="100%">
</p>

### Guided formula reading

Guided mode keeps the learner inside a single formula card first. Hover or tap highlighted terms to see compact semantic notes, then unfold prerequisites or successors when the formula is ready to connect. The left panel keeps the full-formula reading concise: one quick takeaway plus the formula's role in the chapter, while the canvas shows the immediate dependency neighborhood.

<p align="center">
  <img src="public/assets/readme/guided.png" alt="Guided formula reading" width="100%">
</p>

### Concept Map and Formula Map

Concept Map and Formula Map are the chapter-scale navigation pair. Concept Map organizes the vocabulary of a chapter into prerequisite and follow-up relationships, so learners can scan the conceptual terrain before entering a specific formula. Formula Map exposes the formula dependency structure directly, making it easier to see which results prepare, branch into, or depend on a target equation.

<table>
  <tr>
    <th>Concept Map</th>
    <th>Formula Map</th>
  </tr>
  <tr>
    <td><img src="public/assets/readme/concept.png" alt="Chapter concept map" width="100%"></td>
    <td><img src="public/assets/readme/minimap.png" alt="Chapter formula map" width="100%"></td>
  </tr>
</table>

### Storyline paths

Storylines turn scattered formulas into a readable sequence. Each route explains why the current formula matters, what came before, and which graph view to open next.

<p align="center">
  <img src="public/assets/readme/storyline.png" alt="Storyline path" width="100%">
</p>

## Demo Flow

```text
Home star map -> Chapter entry point -> Guided formula graph
               -> Inline symbol reading
               -> Chapter concept entry
               -> Concept graph explanation
               -> Explore full chapter graph
               -> Storyline path review
```

The UI is optimized around the current reading model:

| Mode | Purpose |
| --- | --- |
| `guided` | Default study flow. Expand prerequisites and successors gradually while reading symbol-level callouts in the formula card. |
| `concept` | Layered concept view. Start from the formula's defined concept, reveal prerequisite context, drag cards to arrange dense neighborhoods, and continue through chapter concepts without returning to the chapter map. |
| `explore` | Full chapter overview for browsing the formula network. |

## Quick Start

Requirements:

- Node.js 20 or newer
- Python 3.10 or newer
- npm

Install dependencies:

```powershell
npm install
pip install -r requirements.lock
npm run test:e2e:install
```

Run the local app:

```powershell
npm run dev
```

Open:

```text
http://127.0.0.1:5173/
```

Build for production:

```powershell
npm run build
```

Preview the production build:

```powershell
npm run preview
```

## LLM Configuration

The deployed application and default production build (`VITE_LLM_STATIC_ONLY=true`) run as a **100% static frontend + pre-generated JSON data** bundle (`public/data/`, including sharded static explanation caches under `public/data/llm_cache/` and local rule-based textbook fallbacks). Forking and hosting `dist/` on any static web server (Nginx, Cloudflare Workers/Pages, GitHub Pages, etc.) works directly with **zero backend required**.

Realtime LLM generation via `/api/llm` is **optional and disabled by default** (`LLM_PROXY_ENABLED=false`). If you self-host on a platform with serverless/Node support (such as Vercel) and want live generation on cache misses, create `.env.local` from `.env.example`:

```powershell
Copy-Item .env.example .env.local
```

Then fill in `.env.local`:

```dotenv
DEEPSEEK_API_KEY=
DEEPSEEK_API_BASE=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
LLM_PROXY_ENABLED=false
VITE_LLM_STATIC_ONLY=true
```

Do not expose provider keys through `VITE_*` variables. Realtime LLM access is disabled by default; set `LLM_PROXY_ENABLED=true` and `VITE_LLM_STATIC_ONLY=false` together only when the deployment also has durable edge or platform-level rate limiting and budget alerts. The repository proxy additionally enforces a fixed model, JSON-only request contract, request and token limits, a short upstream timeout, and best-effort per-instance rate limiting. When the proxy is unavailable, the app falls back to static or local textbook explanations.

## Data Pipeline

Build all frontend dependency data:

```powershell
python scripts\build_dependencies.py --all
```

Sync generated data into `public/data`:

```powershell
npm run sync:data
```

Audit graph quality:

```powershell
npm run audit:graph
```

Expected high-level audit invariants for the conservative graph:

- `family_candidate_prerequisites` is `0`
- `nonaccepted_prerequisites` is `0`
- `fallback_definitions` is `0`
- `operator_pollution_chapters` is empty

## Symbol Sense Workflow

Symbol Sense exports prompts for external LLM review, imports validated results, and converts them into frontend-ready dependency data.

```powershell
npm run symbol-sense -- export-prompts
npm run symbol-sense -- import-results --chapter chapter6 --input path\to\raw.json
npm run symbol-sense -- convert --chapter chapter6
```

Intermediate files live under `data/frontend/symbol_sense/`. Conversion updates `data/frontend/dependency`; run `npm run sync:data` before publishing those changes to the frontend.

## Project Structure

```text
api/                     Serverless LLM proxy
data/frontend/           Generated frontend data before publishing
docs/                    Design notes and implementation prep
public/data/             Static data served by Vite
scripts/                 Dependency, audit, and Symbol Sense tools
src/
  features/graph/       Formula and concept graph canvas, nodes, controls
  features/starfield/   Three.js chapter/formula star maps
  features/search/      Search UI and matching logic
  shared/               Shared components, services, types, and utilities
  pages/                 Home, chapter, storyline, graph pages
test/                    Node and Python tests
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Vite on `127.0.0.1`. |
| `npm run build` | Type-check and build production assets. |
| `npm run preview` | Preview the production build locally. |
| `npm run test:node` | Run TypeScript/Node tests. |
| `npm run test:python` | Run Python pipeline tests. |
| `npm run test:e2e:install` | Install the Chromium runtime required by Playwright. |
| `npm run test:e2e` | Run Playwright browser interaction tests. |
| `npm run security:audit` | Audit production dependencies with reviewed applicability exceptions. |
| `npm run lint` | Run the TypeScript, React Hooks, API, and focused script lint gate. |
| `npm run sync:data` | Copy generated data into `public/data`. |
| `npm run audit:graph` | Audit dependency graph quality. |
| `npm run symbol-sense` | Export/import/convert Symbol Sense review data. |

## Verification

Before opening a PR or deploying:

```powershell
npm run test:node
npm run test:python
npm run test:e2e
npm run build
```

### Manual QA Checklist

For frontend checks, manually verify:

- `/` on desktop and mobile landscape widths
- `/chapter/<chapterId>` from the home star map
- search result navigation into a formula graph
- `/graph/<formulaId>?chapterId=<chapterId>&mode=formula` symbol hover/tap callouts, including indexed symbols such as `d_s` / `p_s`
- fraction annotations: hover the fraction bar or surrounding fraction body for the whole-ratio meaning, then hover numerator/denominator symbols for their own labels
- concept view for a formula with several prerequisites: verify one concept layer opens by default, formula evidence stays folded, concept cards do not overlap, cards can be dragged, and the left minimap does not force a vertical scrollbar
- `/graph/chapter/<chapterId>?mode=explore` minimap node selection
- `/storyline/<storylineId>` and its "open graph" path

## Deployment Notes

- **Static-first hosting (default)**: Run `npm run build` and deploy `dist/` as pure static assets (for example on Nginx, Cloudflare Workers/Pages, or GitHub Pages). With the default `VITE_LLM_STATIC_ONLY=true`, the browser never calls `/api/llm` and serves explanations directly from `public/data/llm_cache/` and local textbook fallbacks.
- **SPA fallback**: Keep `vercel.json` (or an equivalent host rewrite to `index.html` for non-asset routes) so direct links such as `/chapter/chapter2` or `/graph/formula_2.1` resolve cleanly.
- **Optional realtime LLM proxy**: Only if you intentionally want live generation beyond the pre-generated cache, deploy `api/llm.js` at `/api/llm`, configure `DEEPSEEK_API_KEY` / `DEEPSEEK_API_BASE` in the server environment, and set `LLM_PROXY_ENABLED=true` together with `VITE_LLM_STATIC_ONLY=false` alongside platform-level rate limiting and spend controls.
- Keep `public/data` in sync with the latest generated data.
- Run `npm run audit:graph` before publishing a new textbook or chapter batch.
- Keep the generated screenshots under `public/assets/readme` current when the visual design changes.
- The UI includes user-readable fallbacks for data loading, LLM proxy failure, and WebGL initialization failure; check those paths before a public deployment.

## Project Background & Team

Knowstellation is a research project developed at the **School of Mathematics and Artificial Intelligence, Beijing Institute of Mathematical Sciences and Applications (BIMSA)** (北京雁栖湖应用数学研究院 数学与人工智能学院). It explores how dense mathematical textbooks and research papers can be transformed into source-backed, navigable knowledge constellations combining 3D starfield navigation, conservative formula/concept dependency graphs, inline symbol annotations, and narrative storylines.

The current open-source release is built on a 35-chapter population and quantitative genetics textbook dataset (2,601 formulas across Chapters 2–30 and Appendices 1–6) and ships as a self-contained static web application with pre-computed dependency graphs, concept graphs, and sharded explanation caches.

### Advisors (指导老师)

All advisors are faculty members / researchers at the **Beijing Institute of Mathematical Sciences and Applications (BIMSA)**:

- **Prof. Mingming Sun (孙明明)** — Researcher (研究员), Artificial Intelligence and Machine Learning Research Group, BIMSA
- **Prof. Qi Wu (吴琦)** — Associate Researcher (副研究员), Probability, Applied Statistics and Data Science Research Group, BIMSA
- **Dr. Miao He (何苗)** — Assistant Researcher (助理研究员), Artificial Intelligence and Machine Learning Research Group, BIMSA

### Collaborators (合作完成)

Completed collaboratively by students from the **School of Mathematics and Artificial Intelligence, BIMSA** (北京雁栖湖应用数学研究院 数学与人工智能学院):

- **Yixian Yang (杨逸贤)** — [@yizhibanmashou](https://github.com/yizhibanmashou)
- **Shichang Cheng (程仕畅)** — [@mysteriousFourier](https://github.com/mysteriousFourier)
- **Jiarui Wang (王佳睿)** — [@jerrymoca](https://github.com/jerrymoca)

### Citation

If you use Knowstellation in your research or teaching, please cite this repository via GitHub's **"Cite this repository"** button or [`CITATION.cff`](CITATION.cff).

## Roadmap

- Move more Guided symbol annotations from runtime LLM calls into offline JSON.
- Add richer graph QA reports for ambiguous and rejected edges.
- Validate zero-code textbook transfer on a second book.

## Contributing

Issues and pull requests are welcome. For graph-related changes, include the audit output or describe why the accepted-edge invariants still hold. For UI changes, include the routes and viewport sizes you checked.

## License

Knowstellation is licensed under the [MIT License](LICENSE).
