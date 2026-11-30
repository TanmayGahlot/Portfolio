/**
 * ============================================================================
 * TANMAY GAHLOT — PORTFOLIO SCRIPT
 * Plain Vanilla JavaScript (No Framework, Zero Build Step, Deployable on Vercel)
 * Architecture: Clean Data-Driven Layout + Web Audio Synthesis + 3D Parallax
 * ============================================================================
 */

'use strict';

/* ==========================================================================
   EDITABLE CONTENT DATA
   Update these variables or arrays directly to update portfolio content.
   ========================================================================== */

/**
 * 1. ABOUT ME PARAGRAPH
 * Single editable string for the profile summary.
 */
const ABOUT_PARAGRAPH = "I'm Tanmay Gahlot, a first-year B.Tech CSE student at Newton School of Technology, Pune. I'm deliberately exploring different areas of tech, from web apps and AI tooling to 3D, so I can find where I do my best work. I build projects quickly by working closely with AI tools like Antigravity, and I like leading and building teams. I'm looking for internships and projects across different roles so I can narrow down my specialization.";

/**
 * 2. SKILLS DATA
 * Grouped into categories with proof links to project repositories or pull requests,
 * and authentic vector/image logos.
 */
const SKILLS_DATA = [
  {
    category: "Languages",
    tag: "CORE EXECUTION",
    skills: [
      {
        name: "Python",
        description: "Tooling, agent pipelines, automation scripts, and data manipulation",
        iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088"/></svg>`
      },
      {
        name: "Go",
        description: "Concurrent systems, high-throughput microservices, and fast CLIs",
        iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z"/></svg>`
      }
    ]
  },
  {
    category: "Tools & Ecosystem",
    tag: "WORKFLOW & AGENTS",
    skills: [
      {
        name: "Antigravity",
        description: "Primary agentic IDE & AI orchestration partner for rapid shipping",
        iconImg: "antigravity.png"
      },
      {
        name: "Git & GitHub",
        description: "Version control, upstream pull request workflows, and collaborative review",
        iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
      },
      {
        name: "Vercel",
        description: "Zero-configuration edge networks, static application hosting, and instant deploys",
        iconSvg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg>`
      }
    ]
  }
];

/**
 * 3. S&AI OPEN-SOURCE CONTRIBUTIONS
 * Upstream pull requests to S-AI-Projects/mcp-for-beginners
 */
const PR_CONTRIBUTIONS_DATA = [
  {
    taskId: "R49-T021",
    prNumber: 82,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/82",
    title: "Auditable Intent-Based Tool Request Router",
    whatIChanged: "Implemented deterministic intent routing (help, calculate, fallback), ToolRequest/ToolResult/AuditRecord contracts, and a 7-case unit test suite in Module 11 Lab 06.",
    whyIChangedIt: "Resolves ambiguous tool invocations with explicit priority ordering (calculate > help) and produces an auditable decision trail without cloud/NLU model dependencies."
  },
  {
    taskId: "R49-T022",
    prNumber: 83,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/83",
    title: "Local JSON Tool Dispatcher with Strict Validation & Isolation",
    whatIChanged: "Built LocalToolDispatcher with an explicit tool allowlist, strict numeric validation rejecting booleans and strings, and 10 unit test cases under Module 03.",
    whyIChangedIt: "Guarantees failure isolation so malformed arguments or unknown tools immediately halt execution without invoking handlers or triggering secondary actions."
  },
  {
    taskId: "R49-T023",
    prNumber: 84,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/84",
    title: "Comparative Verification against Independent Calculation Oracle",
    whatIChanged: "Added dual-verification checking against an independent calculation oracle and expected-result truth table to cross-verify runtime tool outputs on identical inputs.",
    whyIChangedIt: "Prevents silent drift and type mutation across dispatch pipelines, addressing a core reliability lesson learned by early MCP adopters in enterprise production."
  },
  {
    taskId: "R49-T024",
    prNumber: 85,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/85",
    title: "Step-by-Step State Tracing & Invariant Verifier",
    whatIChanged: "Built intermediate state recording (StepRecord) across all pipeline stages (INITIALIZED to EXECUTED) and formal state-to-output invariant assertions.",
    whyIChangedIt: "Enforces enterprise auditability by linking pipeline execution stages directly to the final response envelope and verifying that validation failures halt early."
  },
  {
    taskId: "R49-T025",
    prNumber: 86,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/86",
    title: "Pluggable Service Interfaces & Deterministic Adapters",
    whatIChanged: "Placed external tool dependencies behind callable protocols (ISupportService, ICalculatorService) and implemented zero-dependency local deterministic adapters.",
    whyIChangedIt: "Enables fast, offline local testing while explicitly documenting unestablished real-world behaviors (network latency, HTTP error semantics, OAuth token refreshes)."
  },
  {
    taskId: "R49-T026",
    prNumber: 87,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/87",
    title: "Validation Decomposition & Contract Equivalence Harness",
    whatIChanged: "Extracted parameter schema validation into a dedicated NumericArgumentValidator and built an automated harness proving 100% before/after contract equivalence.",
    whyIChangedIt: "Improves modularity and single-responsibility architecture in database servers while guaranteeing zero contract breakage or drift across all input fixtures."
  },
  {
    taskId: "R49-T027",
    prNumber: 88,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/88",
    title: "MCP Capability Negotiation & Pre-Dispatch Feature Gating",
    whatIChanged: "Implemented MCPSession computing capability intersection (client ∩ server) and pre-dispatch feature gating returning UNNEGOTIATED_CAPABILITY on invalid calls.",
    whyIChangedIt: "Prevents unauthorized or unsupported feature execution by intercepting and rejecting invalid capability calls before touching backend resource providers."
  },
  {
    taskId: "R49-T028",
    prNumber: 89,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/89",
    title: "Interactive Session Recovery & Structured Error Diagnostics",
    whatIChanged: "Developed VSCodeToolDispatcher with actionable remediation diagnostics (UNKNOWN_TOOL, INVALID_ARGUMENT, MISSING_ARGUMENT) and multi-turn state recovery.",
    whyIChangedIt: "Ensures interactive AI chat assistants recover cleanly on the next valid turn after a malformed tool call without corrupting or resetting the conversation session."
  },
  {
    taskId: "R49-T029",
    prNumber: 90,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/90",
    title: "Deployment Profile Benchmarking & Telemetry Trade-offs",
    whatIChanged: "Created a local tool dispatch contract fixture and comparative benchmark across three deployment profiles (minimal_embedded, standard_container, enterprise_diagnostic).",
    whyIChangedIt: "Empirically evaluates the architectural trade-offs between retained diagnostic telemetry memory footprint and raw dispatch latency across hosting targets."
  },
  {
    taskId: "R49-T030",
    prNumber: 91,
    prUrl: "https://github.com/S-AI-Projects/mcp-for-beginners/pull/91",
    title: "Applied Case Study Verifiers & Strict Boundary Policies",
    whatIChanged: "Implemented LocalContractDispatcher and programmatic verification functions for output prediction, failure diagnosis, and cross-language boundary policy selection.",
    whyIChangedIt: "Provides rigorous, reproducible curriculum exercises enforcing strict JSON schema rejection over Python boolean coercion to avoid cross-language protocol bugs."
  }
];

/**
 * 4. FEATURED PROJECTS DATA
 * Rapidly constructed with Antigravity (AI-assisted)
 */
const PROJECTS_DATA = [
  {
    title: "Perplexity Explorer",
    tag: "AI & SYNTHETIC SEARCH",
    methodology: "Built with Antigravity (AI-assisted)",
    problem: "Understanding how autoregressive language models calculate token probabilities and perplexity without relying on expensive, black-box cloud APIs.",
    architecture: "Client-side single-page app running local DistilGPT-2 (8-bit quantized) via Transformers.js in WebAssembly/WebGPU, evaluating softmax logits, inverse probability products, and log-space geometric mean.",
    techStack: "Vanilla JavaScript, HTML5, CSS3, Transformers.js, DistilGPT-2 (ONNX/Wasm), Neo-Brutalist UI",
    myContribution: "Engineered the in-browser neural execution pipeline, token probability breakdown tables, top-8 next-token candidate visualizer, and manual interactive probability sandbox.",
    liveUrl: "https://perplexityexplorer-sand.vercel.app/",
    repoUrl: "https://github.com/TanmayGahlot/Perplexity-Explorer"
  },
  {
    title: "LLM Pipeline Explorer",
    tag: "SYSTEM VISUALIZATION",
    methodology: "Built with Antigravity (AI-assisted)",
    problem: "Demystifying the internal mathematical mechanics of Large Language Models—how raw text transforms into subwords, continuous vectors, and geometric semantic clusters.",
    architecture: "Self-contained interactive visual laboratory with Byte-Pair Encoding (BPE) segmentation, 16D semantic latent space embedding matrix, vector algebra arithmetic, and WebGL-accelerated 3D PCA projection.",
    techStack: "Vanilla JavaScript, WebGL, 3D Canvas, Mathematical PCA Engine (Power Iteration & Deflation), HTML5, CSS3",
    myContribution: "Implemented the mathematical vector engine, custom semantic token blending (linear interpolation), pairwise cosine distance heatmaps, and 5-stage Transformer inference walkthrough.",
    liveUrl: "https://llm-pipeline-explorer-lyart.vercel.app/",
    repoUrl: "https://github.com/TanmayGahlot/LLM-Pipeline-Explorer"
  },
  {
    title: "Mini Google",
    tag: "INDEXING & RETRIEVAL ENGINE",
    methodology: "Built with Antigravity (AI-assisted)",
    problem: "Demonstrating the historical paradigm shift between naive 1997 keyword stuffing and the 1998 PageRank link-graph algorithm for a first-year AI laboratory.",
    architecture: "Single-file offline search engine indexing 1,020 web pages, comparing whole-word frequency ranking against a real-time 100,000-step random surfer Markov chain simulation (85% damping, 15% teleportation).",
    techStack: "Vanilla JavaScript, HTML5, CSS3, Markov Chain Monte Carlo (MCMC) Simulation, Retro Google 1998 Interface",
    myContribution: "Built the Markov chain random surfer simulation engine, corpus inverted indexer, side-by-side comparative ranking display, and dynamic whole-word keyword highlighter.",
    liveUrl: "https://minigooglesnai.vercel.app/",
    repoUrl: "https://github.com/TanmayGahlot/mini-google"
  },
  {
    title: "NST SDC",
    tag: "COMMUNITY PLATFORM",
    methodology: "Built with Antigravity (AI-assisted)",
    problem: "Creating a centralized, responsive web platform for the Newton School of Technology Software Development Club to showcase student projects, coordinate open-source initiatives, and run interviews.",
    architecture: "Responsive, zero-dependency static portal featuring an open-source project directory, community member contributions, recruitment interview workflows, and club event schedules.",
    techStack: "HTML5, CSS3, Vanilla JavaScript, Vercel Static Hosting",
    myContribution: "Designed and built the complete club platform, implementing responsive cyber-minimalist layouts, student project showcases, open-source roadmap tracking, and recruitment interview modules.",
    liveUrl: "https://nst-sdc-taupe.vercel.app/",
    repoUrl: "https://github.com/TanmayGahlot/nst-sdc"
  }
];

/**
 * 5. EDUCATION & ACHIEVEMENTS DATA
 * Achievements are actively being curated and logged.
 */
const ACHIEVEMENTS_DATA = [
  {
    title: "Achievements are still loading...",
    status: "SYSTEM IN PROGRESS // PENDING VERIFICATIONS"
  }
];

/* ==========================================================================
   RENDER FUNCTIONS
   ========================================================================== */

function renderAbout() {
  const container = document.getElementById('about-text-container');
  if (!container) return;
  container.innerHTML = `<p>${ABOUT_PARAGRAPH}</p>`;
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  const html = SKILLS_DATA.map(category => {
    const listHtml = category.skills.map(s => {
      const iconHtml = s.iconImg 
        ? `<span class="skill-logo-icon"><img src="${s.iconImg}" alt="${s.name}" /></span>`
        : (s.iconSvg ? `<span class="skill-logo-icon">${s.iconSvg}</span>` : '');

      return `
        <div class="skill-row">
          <div class="skill-info" style="display: flex; align-items: center; gap: 14px;">
            ${iconHtml}
            <div>
              <span class="skill-title">${s.name}</span>
              <span class="skill-desc" style="display: block; margin-top: 2px;">${s.description}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="editorial-card skills-category-card">
        <div class="category-title">
          <span>${category.category}</span>
          <span class="category-tag mono-upper">${category.tag}</span>
        </div>
        <div class="skills-list">
          ${listHtml}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

function renderContributions() {
  const container = document.getElementById('contributions-container');
  if (!container) return;

  const html = PR_CONTRIBUTIONS_DATA.map(pr => {
    return `
      <article class="editorial-card pr-card">
        <div>
          <div class="pr-header">
            <span class="pr-task-badge mono-upper">TASK // ${pr.taskId}</span>
            <span class="pr-num mono-upper">PR #${pr.prNumber}</span>
          </div>
          <h3 class="pr-card-title">${pr.title}</h3>
          
          <div class="pr-body">
            <div>
              <span class="pr-detail-label mono-upper">What was changed</span>
              <p>${pr.whatIChanged}</p>
            </div>
            <div>
              <span class="pr-detail-label mono-upper">Technical rationale</span>
              <p>${pr.whyIChangedIt}</p>
            </div>
          </div>
        </div>

        <div class="pr-footer-link">
          <a href="${pr.prUrl}" target="_blank" rel="noopener noreferrer" class="pr-link-text">
            <span>View Pull Request #${pr.prNumber} on GitHub ↗</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  container.innerHTML = html;
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  const html = PROJECTS_DATA.map(p => {
    return `
      <article class="editorial-card project-card">
        <div>
          <div class="project-top-row">
            <span class="project-tag mono-upper">${p.tag}</span>
            <span class="badge-antigravity mono-upper"><img src="antigravity.png" alt="" class="badge-icon" /> ${p.methodology}</span>
          </div>
          <h3 class="project-headline">${p.title}</h3>

          <div class="project-field-list">
            <div class="field-unit">
              <span class="field-header">Problem Statement</span>
              <p class="field-content">${p.problem}</p>
            </div>
            <div class="field-unit">
              <span class="field-header">Solution Architecture</span>
              <p class="field-content">${p.architecture}</p>
            </div>
            <div class="field-unit">
              <span class="field-header">Tech Stack</span>
              <p class="field-content">${p.techStack}</p>
            </div>
            <div class="field-unit">
              <span class="field-header">My Contribution</span>
              <p class="field-content">${p.myContribution}</p>
            </div>
          </div>
        </div>

        <div class="project-button-row">
          <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="hero-btn btn-solid-chalk btn-compact">
            <span>LIVE DEMO ↗</span>
          </a>
          <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="hero-btn btn-outline-dark btn-compact">
            <span>SOURCE CODE ↗</span>
          </a>
        </div>
      </article>
    `;
  }).join('');

  container.innerHTML = html;
}

function renderAchievements() {
  const container = document.getElementById('achievements-list');
  if (!container) return;

  const html = ACHIEVEMENTS_DATA.map(item => {
    return `
      <li class="achievement-row achievement-loading-state">
        <div class="achieve-main">
          <div class="achieve-loading-title">
            <span class="tag-live-dot tag-live-pulse" aria-hidden="true"></span>
            <span class="achieve-name">${item.title}</span>
          </div>
          <span class="achieve-time mono-upper">${item.status}</span>
        </div>
      </li>
    `;
  }).join('');

  container.innerHTML = html;
}

/* ==========================================================================
   HUD TIMECODE (00:00:SS:FF Real-time ticking matching reference visual)
   ========================================================================== */
function initTimecode() {
  const timecodeEl = document.getElementById('live-timecode');
  if (!timecodeEl) return;

  let frames = 0;
  function updateTimecode() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const frameStr = String(frames).padStart(2, '0');
    
    timecodeEl.textContent = `${hours}:${minutes}:${seconds}:${frameStr}`;
    frames = (frames + 1) % 60;
  }

  setInterval(updateTimecode, 1000 / 30);
}

/* ==========================================================================
   3D MOUSE PARALLAX & TILT FOR FIG CARDS (Matching Reference Perspective)
   ========================================================================== */
function initHeroParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const stage = document.getElementById('hero-stage');
  const cards = document.querySelectorAll('.fig-card');
  if (!stage || cards.length === 0) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    targetX = x * 2;
    targetY = y * 2;
  });

  stage.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
  });

  function tick() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    cards.forEach(card => {
      const depth = parseFloat(card.getAttribute('data-depth')) || 1.0;
      const transX = currentX * 18 * depth;
      const transY = currentY * 14 * depth;
      const rotY = currentX * 12 * (depth > 0 ? 1 : -1);
      const rotX = -currentY * 10;

      card.style.transform = `translate3d(${transX.toFixed(2)}px, ${transY.toFixed(2)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   SUBTLE WEB AUDIO SYNTHESIZER (Replicating "SOUND ON" from Reference)
   ========================================================================== */
let audioCtx = null;
let soundEnabled = false;
let cachedNoiseBuffer = null;

function getWhooshNoiseBuffer(ctx) {
  if (!cachedNoiseBuffer) {
    const bufferSize = Math.floor(ctx.sampleRate * 0.4);
    cachedNoiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = cachedNoiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.8;
    }
  }
  return cachedNoiseBuffer;
}

function initAudioSystem() {
  const toggleBtn = document.getElementById('sound-toggle');
  if (!toggleBtn) return;

  function ensureAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playSynthBlip(freq = 780, duration = 0.04, gainVal = 0.03) {
    if (!soundEnabled) return;
    try {
      ensureAudioContext();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio permission or suspend
    }
  }

  /**
   * Synthesize an aerodynamic cinematic whoosh sound using bandpass-filtered noise + sub tone
   */
  function playWhooshSound(intensity = 1.0) {
    if (!soundEnabled) return;
    try {
      ensureAudioContext();
      const t = audioCtx.currentTime;
      const duration = Math.min(0.38, Math.max(0.18, 0.28 * (1 / Math.sqrt(intensity))));

      // 1. Aerodynamic Filtered Noise Layer
      const noise = audioCtx.createBufferSource();
      noise.buffer = getWhooshNoiseBuffer(audioCtx);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(2.2, t);
      filter.frequency.setValueAtTime(200, t);
      filter.frequency.exponentialRampToValueAtTime(Math.min(1400, 650 + intensity * 180), t + duration * 0.45);
      filter.frequency.exponentialRampToValueAtTime(160, t + duration);

      const noiseGain = audioCtx.createGain();
      const peakNoiseGain = Math.min(0.06, 0.02 + intensity * 0.008);
      noiseGain.gain.setValueAtTime(0.0001, t);
      noiseGain.gain.linearRampToValueAtTime(peakNoiseGain, t + duration * 0.35);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(audioCtx.destination);

      // 2. Low-frequency Sub Bass Sweep for Weight
      const subOsc = audioCtx.createOscillator();
      const subGain = audioCtx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(120, t);
      subOsc.frequency.exponentialRampToValueAtTime(55, t + duration);

      subGain.gain.setValueAtTime(0.0001, t);
      subGain.gain.linearRampToValueAtTime(peakNoiseGain * 0.6, t + duration * 0.3);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      subOsc.connect(subGain);
      subGain.connect(audioCtx.destination);

      subOsc.start(t);
      subOsc.stop(t + duration);
      noise.start(t);
      noise.stop(t + duration);
    } catch (e) {
      // Audio error safety
    }
  }

  toggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    toggleBtn.classList.toggle('is-active', soundEnabled);
    const label = toggleBtn.querySelector('.sound-label');
    if (label) {
      label.textContent = soundEnabled ? 'SOUND ON' : 'SOUND OFF';
    }

    if (soundEnabled) {
      ensureAudioContext();
      playSynthBlip(880, 0.08, 0.05);
      setTimeout(() => playWhooshSound(1.2), 60);
    }
  });

  // Hover blips for interactive elements
  document.querySelectorAll('.fig-card, .hero-btn, .nav-link').forEach(el => {
    el.addEventListener('mouseenter', () => {
      playSynthBlip(540, 0.02, 0.015);
    });
  });

  // Nav link click whoosh
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', () => {
      if (soundEnabled) {
        playWhooshSound(1.6);
      }
    });
  });

  // Whoosh sound effect on window scrolling
  let lastScrollY = window.scrollY;
  let lastWhooshTime = 0;
  const SCROLL_WHOOSH_COOLDOWN = 240; // minimum ms between whooshes to prevent cacophony

  window.addEventListener('scroll', () => {
    if (!soundEnabled) return;
    const currentScrollY = window.scrollY;
    const deltaY = Math.abs(currentScrollY - lastScrollY);
    const now = performance.now();

    if (deltaY > 30 && (now - lastWhooshTime > SCROLL_WHOOSH_COOLDOWN)) {
      const scrollVelocity = Math.min(3.0, Math.max(1.0, deltaY / 50));
      playWhooshSound(scrollVelocity);
      lastWhooshTime = now;
      lastScrollY = currentScrollY;
    }
  }, { passive: true });
}

/* ==========================================================================
   MOBILE NAVIGATION TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = document.querySelectorAll('.nav-link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-active');
    toggle.setAttribute('aria-expanded', String(open));
  });

  links.forEach(l => {
    l.addEventListener('click', () => {
      menu.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   PLACEHOLDER AUDIT CHECKER
   ========================================================================== */
function auditPlaceholders() {
  const placeholderRegex = /\[[A-Z0-9_\s,\-]+\]/g;
  const discovered = new Set();

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    const text = textWalker.currentNode.nodeValue;
    const matches = text.match(placeholderRegex);
    if (matches) {
      matches.forEach(m => discovered.add(m));
    }
  }

  document.querySelectorAll('a, img').forEach(el => {
    const href = el.getAttribute('href') || '';
    const title = el.getAttribute('title') || '';
    const alt = el.getAttribute('alt') || '';
    const combined = `${href} ${title} ${alt}`;
    const matches = combined.match(placeholderRegex);
    if (matches) {
      matches.forEach(m => discovered.add(m));
    }
  });

  if (discovered.size > 0) {
    console.warn(
      `%c[PORTFOLIO AUDIT]%c Found ${discovered.size} unresolved placeholder(s) to replace before production:\n` +
      Array.from(discovered).map(p => ` • ${p}`).join('\n'),
      'color: #f59e0b; font-weight: bold; background: #140d27; padding: 2px 6px; border-radius: 4px;',
      'color: #ececf2; font-family: monospace;'
    );
  } else {
    console.info(
      '%c[PORTFOLIO AUDIT]%c All placeholders replaced! Portfolio is production ready.',
      'color: #10b981; font-weight: bold;',
      'color: #9d6fff;'
    );
  }
}

/* ==========================================================================
   INITIALIZE APPLICATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderAbout();
  renderSkills();
  renderContributions();
  renderProjects();
  renderAchievements();
  initTimecode();
  initHeroParallax();
  initAudioSystem();
  initMobileMenu();

  // Run placeholder diagnostic audit
  auditPlaceholders();
});
