import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Activity,
  Bot,
  Zap,
  Sliders,
  DollarSign,
  AlertTriangle,
  FileText,
  CheckCircle2,
  ChevronRight,
  Play
} from 'lucide-react';
import { Button, Card, Badge } from '../shared/Card';
import { useAuth } from '../../context/AuthContext';
import { formatINR } from '../../utils/currency';

interface LandingPageProps {
  onGetStarted: () => void;
  onExploreDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onExploreDemo }) => {
  const { loginDemo } = useAuth();
  const [activeTab, setActiveTab] = useState<'aicfo' | 'leakage' | 'scenario' | 'cashflow'>('aicfo');

  const handle1ClickDemo = (type: 'saas' | 'd2c' | 'agency') => {
    loginDemo(type);
    onExploreDemo();
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col selection:bg-brand-500/30 selection:text-brand-200">
      {/* Top Announcement & Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-navy-950/80 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="FINOVA AI"
              className="w-10 h-10 rounded-xl object-cover shadow-lg shadow-brand-500/25 border border-brand-500/30"
            />
            <div>
              <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                FINOVA AI
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold tracking-wider uppercase text-brand-400 px-2 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/20">
                Razorpay AI Controller
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#philosophy" className="hover:text-white transition-colors">Why Finova</a>
            <a href="#demo" className="hover:text-white transition-colors">Live Demos</a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => handle1ClickDemo('saas')}>
              Sign In
            </Button>
            <Button size="sm" onClick={onGetStarted} className="group">
              <span>Start Free</span>
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-300 text-xs font-medium mb-8 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autonomous AI Financial Controller for Modern Razorpay Businesses</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.12]">
            Don't just track your money.{' '}
            <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
              Understand and control it.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto font-normal leading-relaxed">
            FINOVA AI connects with your Razorpay payment gateway to explain <strong>why</strong> revenue changed, detect <strong>hidden revenue leakage</strong>, predict <strong>cash runway</strong>, and execute human-in-the-loop financial decisions.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={onGetStarted} className="w-full sm:w-auto px-8 shadow-xl shadow-brand-600/30">
              <span>Connect Razorpay & Start Free</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => handle1ClickDemo('saas')}
              className="w-full sm:w-auto px-8"
            >
              <Play className="w-4 h-4 mr-2 text-brand-400 fill-brand-400" />
              <span>Launch Instant Demo Mode</span>
            </Button>
          </div>

          {/* Quick Demo Selector */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400 flex-wrap">
            <span className="text-slate-500">Preset Demo Accounts:</span>
            <button
              onClick={() => handle1ClickDemo('saas')}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700/60"
            >
              ⚡ B2B SaaS (₹28.4L/mo)
            </button>
            <button
              onClick={() => handle1ClickDemo('d2c')}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700/60"
            >
              🛍️ E-commerce & D2C (₹82L/mo)
            </button>
            <button
              onClick={() => handle1ClickDemo('agency')}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700/60"
            >
              🚀 Growth Agency (₹32L/mo)
            </button>
          </div>

          {/* Hero Visual Mockup Preview */}
          <div className="mt-16 relative mx-auto max-w-6xl rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-2xl shadow-brand-950/50 backdrop-blur-xl">
            <div className="rounded-xl border border-slate-800/80 bg-navy-950 p-6 text-left">
              {/* Top bar */}
              <div className="flex flex-wrap items-center justify-between pb-6 border-b border-slate-800 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-400 ml-2">FINOVA COMMAND CENTER — LIVE RAZORPAY SYNC</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="success" dot>Razorpay Connected</Badge>
                  <Badge variant="brand">Autonomous Mode</Badge>
                </div>
              </div>

              {/* AI Causality Banner */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-brand-950/80 via-slate-900 to-indigo-950/40 border border-brand-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-brand-500/20 text-brand-300 shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Good morning. Here is what happened with your money today:</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Revenue is up <strong>14.2%</strong> (₹24.8L gross). However, FINOVA detected <strong>₹84,000 in revenue leakage</strong> from UPI timeouts on HDFC handles. Auto-remedy is ready for approval.
                    </p>
                  </div>
                </div>
                <Button size="sm" onClick={onExploreDemo} className="shrink-0">
                  Approve Recovery Fix
                </Button>
              </div>

              {/* Metric Row */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-xs text-slate-400">Gross Revenue (30d)</span>
                  <div className="text-xl font-bold text-white mt-1">₹24,84,900</div>
                  <span className="text-[11px] text-emerald-400 mt-1 inline-block">↑ 14.2% vs last month</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-xs text-slate-400">Payment Success Rate</span>
                  <div className="text-xl font-bold text-white mt-1">91.8%</div>
                  <span className="text-[11px] text-rose-400 mt-1 inline-block">↓ 2.4% on UPI handles</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-xs text-slate-400">Available Cash Runway</span>
                  <div className="text-xl font-bold text-white mt-1">4.7 Months</div>
                  <span className="text-[11px] text-brand-400 mt-1 inline-block">Safety buffer healthy</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <span className="text-xs text-slate-400">Pending Settlements</span>
                  <div className="text-xl font-bold text-white mt-1">₹3,42,800</div>
                  <span className="text-[11px] text-sky-400 mt-1 inline-block">Clearing in T+2 cycle</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy Comparison */}
      <section id="philosophy" className="py-20 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-brand-400 mb-2">The Finova Distinction</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Traditional Gateways vs FINOVA AI</p>
            <p className="text-sm text-slate-400 mt-3">
              Standard dashboards tell you what happened. FINOVA explains causality, forecasts the future, and acts autonomously.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-8">
            <Card className="border-slate-800 bg-slate-900/50 p-8">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Traditional Payment Gateway Dashboards
              </div>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>Shows static rows of numbers with zero context on why revenue shifted.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>Silent checkout dropouts and failed payment links cause untracked revenue loss.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>No forecasting of when cash runs out or how hiring affects monthly runway.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>Requires manual CSV exports into messy spreadsheets for finance reviews.</span>
                </li>
              </ul>
            </Card>

            <Card className="border-brand-500/40 bg-gradient-to-br from-brand-950/50 via-slate-900 to-slate-900 p-8 shadow-xl shadow-brand-500/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
                  FINOVA AI Controller
                </span>
                <Badge variant="brand">Autonomous Loop</Badge>
              </div>
              <ul className="space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Explain Causality:</strong> Every number is paired with the exact root cause and business impact.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Revenue Leakage Guard:</strong> Detects failed UPI dropouts, expired links, and fee discrepancies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Predictive Cash Runway:</strong> Forecasts 30d/90d cash curves with confidence intervals.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Human-in-the-Loop Actions:</strong> AI proposes concrete fixes and applies them directly upon approval.</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-brand-400 mb-2">Complete Feature Suite</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Built for Founders, CFOs & Finance Teams</p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            <Card hover className="p-6">
              <div className="p-3 rounded-xl bg-brand-500/10 text-brand-400 w-fit mb-4">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">AI CFO Assistant</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Ask natural financial questions grounded directly in your live Razorpay ledger. Strict financial guardrails prevent hallucinations.
              </p>
            </Card>

            <Card hover className="p-6">
              <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 w-fit mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Revenue Leakage Detection</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Continuously scans for failed UPI dropouts, expired invoice links, and excessive gateway fees with 1-click human-in-the-loop auto-remedy.
              </p>
            </Card>

            <Card hover className="p-6">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Cash Flow & Runway Forecast</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Visualize inflows vs outflows across 7d, 30d, and 90d horizons. Projected runway metrics warn before safety thresholds are breached.
              </p>
            </Card>

            <Card hover className="p-6">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit mb-4">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Scenario Lab (What-If)</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Simulate hiring 3 engineers, changing marketing spend, or experiencing a 20% downturn. Model multi-month cash impact with side-by-side comparisons.
              </p>
            </Card>

            <Card hover className="p-6">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 w-fit mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Razorpay Webhook Engine</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Connect live API keys or use our built-in real-time webhook simulator to test events (`payment.captured`, `refund.processed`, `settlement.processed`).
              </p>
            </Card>

            <Card hover className="p-6">
              <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 w-fit mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">AI Executive Briefings & Reports</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Generate 1-click board decks, P&L breakdowns, fee analysis, and PDF reports with automated executive narrative summaries.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-slate-900/30 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-brand-400 mb-2">Autonomous Control Loop</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">How FINOVA AI Operates</p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-6 gap-4 text-center">
            {[
              { step: '01', title: 'OBSERVE', desc: 'Ingest live Razorpay webhooks & expense records.' },
              { step: '02', title: 'UNDERSTAND', desc: 'Break down gross revenue, gateway fees & GST.' },
              { step: '03', title: 'EXPLAIN', desc: 'Analyze why transaction volume or refunds changed.' },
              { step: '04', title: 'PREDICT', desc: 'Forecast cash runway and bank settlement velocity.' },
              { step: '05', title: 'RECOMMEND', desc: 'Formulate revenue recovery actions.' },
              { step: '06', title: 'APPROVE & ACT', desc: 'Apply automated fixes upon user confirmation.' },
            ].map((item, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-slate-900 border border-slate-800 relative group hover:border-brand-500/50 transition-colors">
                <span className="text-2xl font-black text-slate-700 group-hover:text-brand-400 transition-colors">{item.step}</span>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mt-2">{item.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-gradient-to-b from-navy-950 to-slate-950 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Take Intelligent Control of Your Business Finances Today
          </h2>
          <p className="mt-4 text-base text-slate-400 max-w-2xl mx-auto">
            Connect Razorpay in 2 minutes or explore the full interactive demo with realistic Indian SaaS and D2C data.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button size="lg" onClick={onGetStarted} className="px-8 shadow-xl shadow-brand-600/30">
              Get Started with Razorpay
            </Button>
            <Button size="lg" variant="secondary" onClick={() => handle1ClickDemo('saas')}>
              Explore Demo Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span className="font-bold text-slate-300">FINOVA AI</span>
            <span>— AI-Powered Financial Controller</span>
          </div>
          <div>© {new Date().getFullYear()} FINOVA AI Technologies Pvt Ltd. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};
