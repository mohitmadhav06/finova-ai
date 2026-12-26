<div align="center">

<img src="docs/screenshots/logo.jpg" alt="FINOVA AI Logo" width="88" height="88" style="border-radius: 18px;" />

# FINOVA AI

### Autonomous AI Financial Controller for Razorpay Businesses

**Turn raw Razorpay webhook telemetry into board-level causality, predictive cash runway visibility, automated revenue leakage recovery, and verifiable CFO decision simulations.**

<p>
  <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=0B1120" alt="React" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://recharts.org/"><img src="https://img.shields.io/badge/Recharts-2.15-22B5BF?style=for-the-badge" alt="Recharts" /></a>
  <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer_Motion-12.4-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" alt="MIT License" /></a>
</p>

<p>
  <a href="#-live-preview">Preview</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-project-structure">Project Structure</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-financial-formulas--provenance">Formulas</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

</div>

---

## 🖥️ Live Preview

<div align="center">
  <img src="docs/screenshots/dashboard.png" alt="FINOVA AI Command Center Dashboard" width="100%" />
  <br />
  <sub><em>Command Center displaying real-time INR revenue metrics, causality ribbons, T+2 settlement balance, survival runway, UPI leakage alerts, multi-phase trend charts, and live activity feed.</em></sub>
</div>

> [!NOTE]
> **Sandbox Simulation Mode:** FINOVA AI runs completely client-side with realistic synthetic Indian business data (`NexusFlow Technologies Pvt Ltd`), authentic Razorpay fee math (`2.0% + 18% GST`), and simulated webhooks persisted in `localStorage`. No live bank credentials or real Razorpay keys are required.

---

## 📌 Problem vs. Solution

Founders and operators running internet businesses on payment gateways like Razorpay often face critical financial blind spots. Here is how **FINOVA AI** bridges the gap:

| Pain Point | Traditional Payment Dashboard | FINOVA AI Financial Controller |
| :--- | :--- | :--- |
| **Revenue Changes** | Shows raw daily totals with no context | Attaches plain-English **"Why"** causality ribbons explaining the root driver |
| **Payment Failures** | Buried inside error code logs | Actively detects **UPI/Card dropouts** and proposes 1-click recovery fixes |
| **Cash Runway** | Requires manual spreadsheets & T+2 math | Live **survival runway** with 87% confidence forecast cone (30D / 90D) |
| **AI Answers** | Generic chatbots hallucinate numbers | Deterministic **AI CFO** grounded in ledger data with domain guardrails |
| **Executive Reporting** | Manual CSV exports & slide decks | One-click **Print Report**, **Download PDF**, and **Export CSV** briefings |

---

## 🚀 Key Features

| Module | What It Does | Highlights |
| :--- | :--- | :--- |
| **🎛️ Command Center** | Founder-friendly financial control room | 4 plain-English KPI cards, Simple/Advanced toggle, collapsible sidebar, Top Priority card |
| **📈 Money In vs Money Out** | Interactive cash trend visualization | Distinct **7D / 30D / 90D** phases, emerald-green inflow (`↓`) & rose-red outflow (`↑`) indicators |
| **🤖 AI CFO Assistant** | Grounded financial reasoning engine | 5-part structured answers, domain guardrails, **"Why am I seeing this?"** provenance modal |
| **🧪 Scenario Lab (What-If)** | Risk-free strategic decision simulator | Live sliders for revenue growth, headcount & ad spend with 3-way trajectory chart |
| **⚡ Revenue Leakage** | Automated silent-loss detector | Identifies failed UPI intents & expired links with Human-in-the-Loop approval flow |
| **🌊 Cash Flow & Runway** | Forward-looking liquidity forecasting | Statistical upper/lower confidence bands, recurring payroll & SaaS expense schedule |
| **🛡️ Risk Alerts** | Proactive anomaly detection | Severity badges, mitigation checklists, resolve/snooze workflows & AI drill-down |
| **💳 Transactions Ledger** | Searchable payment & fee explorer | Status filtering, fee/GST breakdown, settlement UTR tracking & refund records |
| **📄 Reports & Decks** | Board-ready executive reporting | Separate **Print Report**, **Download PDF**, and **Export CSV** actions for 4 report types |
| **📖 Built-In Guide** | Interactive 3-minute onboarding | Walkthrough modal & dedicated guide tab for first-time operators and evaluators |
| **⚙️ Settings & Audit Log** | Governance, profile & demo reset | Immutable action audit trail, business profile switcher & one-click fresh demo reset |

---

## 🏗️ System Architecture

> [!TIP]
> **Interactive Architecture Explorer:** Open [`docs/architecture.html`](docs/architecture.html) in any browser for the full interactive diagram with **zoom & pan**, **6-phase temporal flow playback** (animated data packets), **layer filters**, **click-to-inspect node cards**, **high-contrast / reduced-motion accessibility toggles**, and full **keyboard navigation**.

### Enterprise Multi-Tier Architecture

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 42, 'rankSpacing': 52, 'padding': 16, 'curve': 'basis'}}}%%
flowchart TD
    subgraph EXT["1 · External Boundary & Operator"]
        direction LR
        OP["Founder / Operator<br/>Approvals · Queries · What-If Sliders"]
        WH["Razorpay Webhook Stream<br/>payment.captured · failed · refund.processed"]
    end

    subgraph UI["2 · Presentation & Application Shell (React 18 + Tailwind CSS)"]
        direction LR
        SHELL["App Layout Shell<br/>Collapsible Sidebar · Search"]
        CMD["Command Center<br/>4 KPIs · Green/Red Trends"]
        CFO_UI["AI CFO Assistant UI<br/>5-Part Briefings · Provenance"]
        SCEN_UI["Scenario Lab & Cash<br/>What-If Sliders · Forecast Cone"]
        REP_UI["Reports & Decks<br/>CSV · Print · Download PDF"]
    end

    subgraph STATE["3 · State Management & Event Bus (React Context API)"]
        direction LR
        AUTH["Auth Context<br/>User Session & Business Profile"]
        FIN["Finance Context<br/>Central Ledger · KPIs · Alerts · Leakages · Chat"]
    end

    subgraph ENG["4 · Deterministic Intelligence & Simulation Engines"]
        direction TB
        subgraph R1[" "]
            direction LR
            DEMO["Demo Data Engine<br/>90-Day INR Cash Flow & Presets"]
            RZP["Razorpay Service<br/>Fee Math: 2.0% + 18% GST"]
            LEAK["Leakage Detector<br/>UPI & Card Dropout Scanner"]
        end
        subgraph R2[" "]
            direction LR
            RISK["Risk Engine<br/>Health Score & Top Priority"]
            FORE["Forecasting Engine<br/>87% Confidence Projections"]
            CFO["AI CFO Engine<br/>Guardrails & Grounded Math"]
        end
    end

    subgraph GOV["5 · Governance, Export & Persistence"]
        direction LR
        STORE["Storage Service<br/>Typed Browser Local Storage"]
        AUDIT["Security Audit Trail<br/>Timestamped Approval Log"]
        EXPORT["Document Exporter<br/>Board-Ready PDF · Print · CSV"]
    end

    OP -->|"Interact"| CMD
    OP -->|"Ask Question"| CFO_UI
    WH -->|"JSON Events"| FIN
    SHELL -->|"Session"| AUTH
    CMD <-->|"KPIs & Trends"| FIN
    CFO_UI <-->|"Prompt / Reply"| FIN
    SCEN_UI <-->|"Sim Params"| FIN
    REP_UI -->|"Generate"| EXPORT
    AUTH <-->|"Persist"| STORE
    FIN <-->|"Sync State"| STORE
    FIN <-->|"Compute"| ENG
    FIN -->|"Stamp Approval"| AUDIT

    %% Refined Fintech Palette (High Contrast in Light & Dark Modes)
    classDef ext fill:#082f49,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef ui fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#f8fafc
    classDef state fill:#2e1065,stroke:#c084fc,stroke-width:2px,color:#f8fafc
    classDef eng fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#f8fafc
    classDef gov fill:#451a03,stroke:#fbbf24,stroke-width:2px,color:#f8fafc
    classDef store fill:#042f2e,stroke:#2dd4bf,stroke-width:2px,color:#f8fafc

    class OP,WH ext
    class SHELL,CMD,CFO_UI,SCEN_UI ui
    class REP_UI,AUDIT,EXPORT gov
    class AUTH,FIN state
    class DEMO,RZP,LEAK,RISK,FORE,CFO eng
    class STORE store

    style EXT fill:#f0f9ff,stroke:#0284c7,stroke-width:1.5px,color:#0c4a6e
    style UI fill:#eef2ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
    style STATE fill:#faf5ff,stroke:#7c3aed,stroke-width:1.5px,color:#4c1d95
    style ENG fill:#ecfdf5,stroke:#059669,stroke-width:1.5px,color:#064e3b
    style GOV fill:#f0fdfa,stroke:#0d9488,stroke-width:1.5px,color:#115e59
    style R1 fill:transparent,stroke:transparent
    style R2 fill:transparent,stroke:transparent
```

### Human-in-the-Loop Revenue Leakage Recovery

```mermaid
sequenceDiagram
    autonumber
    participant W as Razorpay Webhook
    participant L as Leakage Detector
    participant D as Command Center
    participant F as Founder (Operator)
    participant A as Security Audit Trail

    rect rgba(2, 132, 199, 0.14)
        Note over W,D: Phase 1 — Detection & Alerting
        W->>L: Stream captured, failed & refunded events
        L->>L: Cluster UPI timeouts & expired invoice links
        L->>D: Surface leakage alert (₹84,000 / mo recoverable)
    end

    rect rgba(5, 150, 105, 0.14)
        Note over D,F: Phase 2 — Human-in-the-Loop Approval
        D->>F: Present proposed WhatsApp retry recovery fix
        F->>D: Click "Approve & Apply Action"
    end

    rect rgba(217, 119, 6, 0.14)
        Note over D,A: Phase 3 — Immutable Audit & Confirmation
        D->>A: Stamp timestamped audit entry
        D-->>F: Update status to Applied + confirmation toast
    end
```

---

## 📁 Project Structure

```text
finova-ai/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md            # Structured bug report template
│   │   └── feature_request.md       # Feature proposal template
│   └── PULL_REQUEST_TEMPLATE.md     # Contributor PR checklist
├── docs/
│   └── screenshots/
│       ├── dashboard.png            # Command Center hero screenshot
│       └── logo.jpg                 # Brand logo used in README
├── public/
│   ├── favicon.jpg                  # Browser tab favicon
│   └── logo.jpg                     # In-app brand logo
├── src/
│   ├── components/
│   │   ├── aicfo/
│   │   │   └── AiCfoView.tsx        # AI CFO chat, guardrails & provenance modal
│   │   ├── alerts/
│   │   │   └── RiskAlertsView.tsx   # Risk monitoring, snooze & resolve flows
│   │   ├── auth/
│   │   │   └── AuthModal.tsx        # Sign-in / demo authentication modal
│   │   ├── cashflow/
│   │   │   └── CashFlowView.tsx     # Runway forecast cone & expense schedule
│   │   ├── dashboard/
│   │   │   └── CommandCenter.tsx    # 4 KPIs, trend chart, priority & live feed
│   │   ├── howtouse/
│   │   │   ├── HowToUseModal.tsx    # Quick walkthrough overlay modal
│   │   │   └── HowToUseView.tsx     # Dedicated 3-minute interactive guide tab
│   │   ├── intelligence/
│   │   │   └── IntelligenceView.tsx # Revenue leakage scanner & 1-click fixes
│   │   ├── landing/
│   │   │   └── LandingPage.tsx      # Public product marketing landing page
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx        # Collapsible sidebar, header & profile menu
│   │   │   ├── FloatingCFOButton.tsx# Quick-access floating AI CFO launcher
│   │   │   ├── GlobalSearchModal.tsx# Command palette style search (Ctrl/Cmd+K)
│   │   │   └── NotificationCenter.tsx# Alerts & activity popover
│   │   ├── onboarding/
│   │   │   └── OnboardingWizard.tsx # 2-step Razorpay connection wizard
│   │   ├── reports/
│   │   │   └── ReportsView.tsx      # Executive decks, P&L, CSV/Print/PDF export
│   │   ├── scenario/
│   │   │   └── ScenarioLabView.tsx  # What-If simulator sliders & comparisons
│   │   ├── settings/
│   │   │   └── SettingsView.tsx     # Business profile, audit log & demo reset
│   │   ├── shared/
│   │   │   ├── Card.tsx             # Card, Button & Badge primitives
│   │   │   ├── Drawer.tsx           # Slide-over inspection drawer
│   │   │   ├── EmptyState.tsx       # Graceful empty view component
│   │   │   ├── Modal.tsx            # Accessible dialog wrapper
│   │   │   └── StatMetric.tsx       # Reusable KPI metric display
│   │   └── transactions/
│   │       └── TransactionsView.tsx # Filterable transaction & fee ledger
│   ├── context/
│   │   ├── AuthContext.tsx          # Active user & business profile state
│   │   ├── FinanceContext.tsx       # Central state store & webhook simulator
│   │   └── ThemeContext.tsx         # Theme state management
│   ├── services/
│   │   ├── aiCfoEngine.ts           # Deterministic CFO logic & domain guardrail
│   │   ├── demoData.ts              # 90-day INR cash flow & preset scenarios
│   │   ├── forecastingEngine.ts     # Runway & confidence interval math
│   │   ├── leakageDetector.ts       # Checkout failure & leakage detection
│   │   ├── razorpayService.ts       # Gateway validation & fee breakdown
│   │   ├── riskEngine.ts            # Health score & top priority ranking
│   │   └── storageService.ts        # Typed localStorage persistence layer
│   ├── types/
│   │   ├── aicfo.ts                 # Chat & structured AI response interfaces
│   │   ├── auth.ts                  # User & business profile interfaces
│   │   ├── finance.ts               # Transaction, expense & KPI interfaces
│   │   ├── integration.ts           # Razorpay credentials & webhook types
│   │   ├── intelligence.ts          # Alert, leakage & audit log types
│   │   └── scenario.ts              # What-If simulation interfaces
│   ├── utils/
│   │   ├── currency.ts              # INR formatting & percentage helpers
│   │   ├── date.ts                  # Short, full & relative date formatters
│   │   └── export.ts                # CSV export & board-ready Print/PDF builder
│   ├── App.tsx                      # Root router & tab orchestration
│   ├── index.css                    # Tailwind directives & custom utilities
│   └── main.tsx                     # React DOM bootstrap entrypoint
├── .gitignore                       # Git exclusions (node_modules, dist, .env)
├── CHANGELOG.md                     # Release history
├── CONTRIBUTING.md                  # Contribution guidelines
├── index.html                       # HTML shell, title & favicon
├── LICENSE                          # MIT License
├── package.json                     # Dependencies & npm scripts
├── postcss.config.js                # PostCSS configuration
├── README.md                        # Repository documentation
├── tailwind.config.js               # Tailwind design tokens & theme
├── tsconfig.json                    # TypeScript compiler configuration
└── vite.config.ts                   # Vite bundler configuration
```

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** `v18.0.0+`
- **npm** `v9+` (or `yarn` / `pnpm`)

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/finova-ai.git

# 2. Enter the project directory
cd finova-ai

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **`http://localhost:5173/`** in your browser (Vite automatically falls back to `5174` if `5173` is already in use).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server with hot module replacement (HMR) |
| `npm run build` | Type-checks with `tsc` and builds the optimized production bundle into `dist/` |
| `npm run preview` | Locally previews the production build |

> [!TIP]
> **Fresh Demo Reset:** Before presenting or recording a demo, you can instantly wipe session edits and restore factory-fresh demo data in **3 ways**:
> 1. **Profile Menu (Top-Right)** → **Reset to Fresh Demo State**
> 2. **Settings** → Scroll to bottom → **Reset Demo Data Now**
> 3. **Browser Console (`F12`)** → `localStorage.clear(); location.reload();`

---

## 🧮 Interactive Deep Dives

<details>
<summary><strong>📐 Financial Formulas & Mathematical Provenance</strong></summary>

<br />

All KPI cards, P&L tables, and AI CFO provenance modals use transparent, deterministic formulas:

| Metric | Formula |
| :--- | :--- |
| **Razorpay Base Fee** | `GMV × 0.02` (2.00% standard rate) |
| **GST on Gateway Fee** | `Base Fee × 0.18` (18% statutory GST, ITC claimable) |
| **Effective Blended Fee** | `GMV × 0.0236` (2.36% total deduction) |
| **Net Settlement** | `GMV − (Base Fee + GST)` |
| **Monthly Net Burn** | `Fixed Payroll + Operating Costs − Net Settled Collections` |
| **Cash Survival Runway** | `Available Liquid Balance ÷ Monthly Net Burn` |

</details>

<details>
<summary><strong>🎭 Built-In Demo Scenarios (Switchable Live from Sidebar)</strong></summary>

<br />

| Scenario | Purpose |
| :--- | :--- |
| **Healthy Growth (Default)** | Balanced SaaS MRR trajectory with healthy 5+ month runway |
| **Revenue Drop** | Tests alert escalation, burn sensitivity & AI CFO recovery planning |
| **Refund Spike** | Highlights unusual disbursement spikes & policy impact |
| **Failure Leakage** | Surfaces heavy UPI/Card gateway dropout losses for recovery demo |
| **Hypergrowth** | Models accelerated expansion with rising infrastructure & hiring burn |

</details>

<details>
<summary><strong>🛠️ Complete Tech Stack & Key Dependencies</strong></summary>

<br />

| Category | Package | Version | Purpose |
| :--- | :--- | :---: | :--- |
| **Core Framework** | `react` / `react-dom` | `^18.3.1` | Component architecture & rendering |
| **Language** | `typescript` | `~5.7.2` | Strict static typing across services & UI |
| **Build Tool** | `vite` | `^6.1.0` | Fast HMR dev server & production bundling |
| **Styling** | `tailwindcss` | `^3.4.17` | Utility-first dark fintech design system |
| **Charts** | `recharts` | `^2.15.1` | Responsive Area, Bar & Forecast Cone charts |
| **Motion** | `framer-motion` | `^12.4.7` | Smooth view & panel transitions |
| **Icons** | `lucide-react` | `^0.475.0` | Crisp, consistent vector iconography |
| **Delight** | `canvas-confetti` | `^1.9.4` | Celebration feedback on approved actions |

</details>

<details>
<summary><strong>🤖 Testing the AI CFO Financial Guardrail</strong></summary>

<br />

1. Open **AI CFO Assistant** from the left sidebar.
2. Ask a **financial question**, such as:
   > *"Should I hire 2 new engineers at ₹1.5L/month each?"*
   - Returns a structured 5-part briefing with evidence cards, causality, runway impact, and a Scenario Lab CTA.
3. Ask an **off-topic question**, such as:
   > *"Write a poem"*
   - The **Financial Domain Guardrail** blocks it politely, displays `Guardrail Active • Zero Hallucination`, and lets you click **"Why am I seeing this?"** to inspect the exact classification rules, ledger grounding count, and mathematical formulas.

</details>

<details>
<summary><strong>❓ Troubleshooting & FAQ</strong></summary>

<br />

- **Port 5173 is already in use?** Vite automatically starts on `http://localhost:5174/`.
- **PowerShell script execution policy error on Windows?** Run `npm.cmd run dev` or `npm.cmd run build` instead of `npm`.
- **Print / Download PDF window doesn't open?** Make sure browser pop-ups are allowed for `localhost`.
- **Are these real Razorpay transactions?** No — all accounts, transactions, and webhook events are realistic synthetic demo data for safe evaluation and presentation.

</details>

---

## 🔒 Security & Audit Trail

- **Zero Raw Credential Storage:** Razorpay API key secrets are masked in the UI and never persisted in plaintext.
- **Human-in-the-Loop Execution:** Remediation actions (e.g., automated recovery workflows) require explicit operator approval before applying.
- **Immutable Audit Log:** Every approved fix and configuration action is recorded with a timestamp in **Settings → Security Audit Trail**.
- **Client-Side Privacy:** Runs entirely in the browser sandbox with no external database calls or third-party data leakage.

---

## 🗺️ Roadmap

- [x] Command Center with 4 plain-English KPIs, causality ribbons & Simple/Advanced toggle
- [x] Collapsible sidebar panel for full-screen dashboard focus mode
- [x] Distinct 7D / 30D / 90D Money In vs Money Out trend charts with directional arrows
- [x] Grounded AI CFO Assistant with Financial Domain Guardrails & provenance modal
- [x] Interactive Scenario Lab (What-If) simulator & Cash Flow confidence forecast cone
- [x] Board-ready Reports & Decks with dedicated CSV, Print Report & Download PDF exports
- [x] One-click Fresh Demo State reset in Profile Menu & Settings
- [ ] Live Razorpay OAuth / webhook backend connector (Node.js / Express)
- [ ] Real WhatsApp Business API integration for automated UPI retry links
- [ ] Multi-currency support (USD, EUR, GBP alongside INR)
- [ ] Automated scheduled PDF board decks via email

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and use our [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) or [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md) templates when filing issues.

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for full details.

---

<div align="center">
  <sub>Built with focus for founders, operators, and hackathon evaluators.</sub>
  <br />
  <sub>⭐ If you found FINOVA AI helpful, consider giving the repository a star!</sub>
</div>
