# TG. // Tanmay Gahlot — Developer Portfolio

> **High-contrast, cyber-editorial personal portfolio engineered in plain vanilla HTML, CSS, and JavaScript with zero frameworks, zero dependencies, and zero build steps.**

![Portfolio Preview Concept](me.png)

---

## ⚡ Overview

A performance-first personal portfolio website built for **Tanmay Gahlot** (First-Year B.Tech CSE student at **Newton School of Technology, Pune**). The site is designed for immediate static deployment on **Vercel** or **GitHub Pages** with root `index.html`, instantaneous first-contentful paint, and interactive Web Audio synthesis.

### Visual Architecture & Aesthetic
* **Monolithic Typography & Difference Inversion**: Name headline (`TANMAY GAHLOT`) rendered in bold **Space Grotesk** at `11.2vw` using `mix-blend-mode: difference`. Characters dynamically invert to pitch-black wherever they cross over the white cutout silhouette while glowing chalk-white outside it.
* **Solid Silhouette Masking**: Profile portrait ([`me.png`](me.png)) rendered as a solid chalk-white silhouette centered at the base of the viewport using pure CSS filters (`brightness(0) invert(1)`).
* **Floating 3D FIG Skill Cards**: Interactive cards (`FIG. 01` to `FIG. 06`) with authentic vector/image logos (Python, Go, Antigravity, AI-Assisted Dev, Vercel, GitHub) floating around the head with independent 3D tilt, depth transforms, and mouse-directed parallax.
* **Procedural Web Audio Engine**: Integrated Web Audio API micro-synth sound effects. Features subtle high-frequency blips on interaction and an aerodynamic, velocity-aware bandpass **whoosh sound effect on window scrolling** and section transitions.
* **Telemetry HUD**: Military/cyberpunk HUD accents including corner crop marks, technical category focus brackets (`[ AI ORCHESTRATION ]`), real-time 30fps film timecode clock (`HH:MM:SS:FF`), and Pune coordinate beacons.

---

## 📂 Repository Structure

```text
Portfolio/
├── index.html        # Semantic, accessible HTML5 layout across all 6 sections
├── style.css         # Responsive cyber-editorial CSS, CSS variables & 3D transforms
├── script.js         # Modular vanilla JavaScript (audio synth, parallax, data drivers)
├── me.png            # Portrait cutout for the hero centerpiece silhouette
├── antigravity.png   # High-resolution Antigravity icon asset
└── README.md         # Architecture and documentation
```

---

## 📑 Portfolio Sections

The portfolio is structured into 6 sections:

1. **`01 // DOSSIER` — About Me**:
   - Single editable variable (`ABOUT_PARAGRAPH`) in `script.js` detailing academic background, AI-assisted development philosophy, and exploration across systems and tools.
2. **`02 // ARSENAL` — Technical Skills**:
   - Categorized into *Core Execution* (Python, Go) and *Workflow & Ecosystem* (Antigravity), directly mapping competencies to upstream proof PRs and project codebases.
3. **`03 // UPSTREAM CONTRIBUTIONS` — S&AI Contributions**:
   - 10 upstream pull requests merged to [`S-AI-Projects/mcp-for-beginners`](https://github.com/S-AI-Projects/mcp-for-beginners) (PRs `#82` through `#91`), covering Tool Request Routers, JSON Dispatchers, Structured Error Pipelines, and Verification Suites.
4. **`04 // SELECTED BUILDS` — Featured Projects**:
   - **Perplexity Explorer**: In-browser DistilGPT-2 (ONNX/Wasm) autoregressive token probability & perplexity calculator via Transformers.js.
   - **LLM Pipeline Explorer**: Interactive 16D semantic latent space visualizer with BPE tokenizer, vector arithmetic, and 3D WebGL PCA projection.
   - **Mini Google**: Educational search engine comparing 1997 keyword repetition ranking with the 1998 PageRank 100,000-step random surfer Markov chain simulation across 1,020 indexed pages.
   - **NST SDC**: Software Development Club community platform for student project showcases, open-source initiatives, and interview drives.
5. **`05 // BACKGROUND` — Education & Achievements**:
   - B.Tech CSE at **Newton School of Technology, Pune**, coupled with an active milestone tracker.
6. **`06 // TRANSMISSION` — Contact**:
   - Direct `mailto:TanmayGahlott@gmail.com` link, verified GitHub profile ([`TanmayGahlot`](https://github.com/TanmayGahlot)), and LinkedIn.

---

## 🚀 Running Locally

Because this project uses vanilla web standards with no build step, you can run it with any lightweight HTTP server:

```bash
# Python 3
python3 -m http.server 3000

# Node.js (npx)
npx serve .

# Or simply open index.html directly in any modern browser
open index.html
```

---

## 🌐 Deployment

### Vercel
Deploy directly to Vercel with zero configuration:
```bash
vercel --prod
```

### GitHub Pages
1. Go to repository **Settings** → **Pages**.
2. Under **Build and deployment**, select `Deploy from a branch`.
3. Choose branch `main` and folder `/ (root)`.
4. Click **Save**.

---

## 🛠️ Built With

* **HTML5 & CSS3**: Custom properties, 3D perspective, CSS Grid, Flexbox, `mix-blend-mode: difference`.
* **Vanilla JavaScript (ES6+)**: Zero runtime dependencies, Web Audio API procedural synthesis, requestAnimationFrame mouse parallax tracking.
* **Antigravity**: Rapid agentic AI orchestration and software architecture.

---

## 👤 Author

**Tanmay Gahlot**
* **GitHub**: [@TanmayGahlot](https://github.com/TanmayGahlot)
* **Email**: [TanmayGahlott@gmail.com](mailto:TanmayGahlott@gmail.com)
* **LinkedIn**: [Tanmay Gahlot](https://www.linkedin.com/in/tanmay-gahlot-aba5b8288/)
