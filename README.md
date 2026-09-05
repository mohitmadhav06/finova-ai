# FINOVA AI ⚡ 
### Autonomous AI Financial Controller for Razorpay Businesses

![FINOVA AI Banner](docs/screenshots/dashboard.png)

<div align="center">

[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Turn raw Razorpay webhook telemetry into board-level causality, predictive cash runway visibility, automated revenue leakage recovery, and verifiable CFO decision simulations.**

[Live Demo](#quick-start) • [Key Features](#key-features) • [Architecture](#system-architecture) • [Security & Compliance](#security--audit-trail)

</div>

---

## 📌 Problem Statement

Founders and operators running internet businesses on payment gateways like Razorpay often experience critical visibility gaps:
1. **Numbers without causality:** Gateways display daily totals, but never explain *why* revenue spiked, dipped, or broke.
2. **Hidden revenue leakages:** Intermittent gateway dropouts, UPI intent timeouts, and expired invoices quietly drain 3–8% of monthly top-line revenue.
3. **Runway anxiety:** Founders make hiring and expansion decisions without knowing their precise cash runway after factoring in T+2 settlement lag, 18% GST on processing fees, and fixed recurring payroll.
4. **Hallucination in AI assistants:** Generic LLMs invent numbers when asked financial questions.

---

## 🚀 Key Features

### 1. 🎛️ Command Center & Priority Engine
- **4 Vital KPIs in Plain English:** Total Sales this month with causality ribbons, Available Liquid Bank Balance (incorporating pending T+2 cycles), Survival Runway (in months), and Recoverable Money Leaks.
- **Top Priority Alerting:** Surfaces the single most pressing action item of the day with root causes and automated 1-click remedies.
- **Money In vs Money Out Trend:** Interactive 7D / 30D / 90D multi-phase trendline with directional indicators (↓ Green for customer payments, ↑ Red for operational payroll & expenses).
- **Live Activity Feed:** Real-time stream of captured transactions, payment methods, and net settlements.
- **Collapsible Sidebar:** Focus mode with a single click on the panel toggle.

### 2. 🤖 AI CFO Assistant (Grounded & Guardrailed)
- **Zero-Hallucination Deterministic Engine:** Every response is calculated directly from live transaction ledgers and bank balance reconciliations.
- **Structured 5-Part Briefings:**
  1. Direct Answer
  2. Verified Evidence Cards
  3. Root Cause & Causality Analysis
  4. Business & Runway Impact
  5. Executable Recommendation CTA
- **Financial Domain Guardrails:** Off-topic queries (e.g., general conversation, creative writing) are intercepted to maintain CFO-grade integrity.
- **Transparent Mathematical Provenance:** One-click *"Why am I seeing this?"* inspection modal detailing exact formulas and verified transaction records.

### 3. 🧪 Scenario Lab (What-If Simulator)
- Test financial decisions risk-free with interactive sliders:
  - Monthly Revenue Growth (-50% to +100%)
  - Headcount Expansion (0 to 10 new hires with configurable payroll)
  - Discretionary Marketing / Ad Spend adjustments
- **3-Way Trajectory Forecast:** Compares baseline vs. simulated 6-month ending cash balances.
- **Automatic Risk Classifier:** Labels scenarios as *Low*, *Moderate*, or *High Risk* against your designated safety buffer.

### 4. ⚡ Revenue Leakage Scanner & 1-Click Fixes
- Background detector for checkout dropouts, failed webhooks, UPI timeouts, and refund anomalies.
- **Human-in-the-Loop Safety:** Proposes concrete remediation (e.g., dispatching WhatsApp 1-click retry payment links) requiring explicit founder approval.
- **Immutable Security Audit Trail:** Every approval is stamped with timestamps and action hashes.

### 5. 📊 Cash Flow & Runway Horizon
- **87% Confidence Forecast Cone:** Projects cash bounds 30 to 90 days ahead with statistical upper and lower limits.
- Full schedule of recurring fixed expenses (salaries, office leases, AWS cloud, compliance).

### 6. 📄 Board-Ready Reports & Decks
- 1-click generation of professional executive briefings, P&L cash burn ledgers, and Razorpay fee & GST compliance audits.
- Dedicated **Export CSV**, **Print Report**, and **Download PDF** buttons with executive print styling.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, Lucide React Icons |
| **Data Visualization** | Recharts (Area charts, Bar graphs, Forecast cones) |
| **State & Persistence** | React Context API, Browser LocalStorage via StorageService |
| **Mock Engine** | Realistic Indian INR currency models, Razorpay fee formulas (2.0% + 18% GST), UPI/Card gateway failure simulators |

---

## ⚡ Quick Start

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation

`ash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/finova-ai.git

# 2. Navigate to project directory
cd finova-ai

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
`

The application will be running at http://localhost:5173/ (or http://localhost:5174/).

---

## 📁 Project Structure

`
finova-ai/
├── docs/
│   └── screenshots/         # UI screenshots for README and documentation
├── public/
│   ├── favicon.jpg          # Browser tab favicon
│   └── logo.jpg             # High-resolution application brand logo
├── src/
│   ├── components/
│   │   ├── aicfo/           # AI CFO chat interface & explainability modals
│   │   ├── alerts/          # Risk alerts & mitigation workflows
│   │   ├── cashflow/        # Cash runway charts & confidence bands
│   │   ├── dashboard/       # Command Center, KPI cards & live feeds
│   │   ├── howtouse/        # Interactive 3-minute guided walkthrough
│   │   ├── intelligence/    # Revenue leakage detection & 1-click fixes
│   │   ├── layout/          # Collapsible sidebar, header & search bar
│   │   ├── onboarding/      # 2-step Razorpay account connection wizard
│   │   ├── reports/         # Executive briefings & PDF export views
│   │   ├── scenario/        # What-If Monte Carlo decision simulator
│   │   ├── settings/        # Audit log, business profile & demo reset
│   │   └── shared/          # Reusable Card, Modal, Badge, Button components
│   ├── context/
│   │   ├── AuthContext.tsx  # User authentication & active business state
│   │   └── FinanceContext.tsx # Central financial ledger & webhook dispatch
│   ├── services/
│   │   ├── aiCfoEngine.ts   # Deterministic financial reasoning & guardrails
│   │   ├── demoData.ts      # 90-day INR transactions & scenario presets
│   │   ├── forecastingEngine.ts # Statistical cash runway projection
│   │   ├── leakageDetector.ts   # Payment failure pattern detection
│   │   ├── razorpayService.ts   # Razorpay API simulation & fee calculations
│   │   └── riskEngine.ts    # Financial health scoring algorithms
│   ├── types/               # Full TypeScript interface definitions
│   └── utils/               # Currency (INR), date formatting, CSV/PDF export
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
`

---

## 🔒 Security & Audit Trail

- **Zero-Storage of Raw Credentials:** Razorpay Key Secrets are never stored unmasked.
- **Human-in-the-Loop:** Automated financial operations strictly mandate explicit operator consent.
- **Local Sandbox Execution:** Client-side architecture ensures privacy during demonstrations without external database vulnerabilities.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
