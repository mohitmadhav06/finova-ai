import React, { useState } from 'react';
import {
  HelpCircle,
  Sparkles,
  Zap,
  TrendingUp,
  Bot,
  Sliders,
  ReceiptText,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Play,
  BookOpen,
  DollarSign,
  Layers,
  Lightbulb,
  ExternalLink,
  CreditCard
} from 'lucide-react';
import { Card, Button, Badge } from '../shared/Card';
import { NavigationTab } from '../layout/AppLayout';

interface HowToUseViewProps {
  onNavigate: (tab: NavigationTab) => void;
  onAskCfo?: (prompt: string) => void;
}

export const HowToUseView: React.FC<HowToUseViewProps> = ({ onNavigate, onAskCfo }) => {
  const [activeTab, setActiveTab] = useState<'quickstart' | 'modules' | 'cheatsheet' | 'leakage' | 'jargon'>('quickstart');

  const handleAskPrompt = (prompt: string) => {
    if (onAskCfo) {
      onAskCfo(prompt);
    } else {
      onNavigate('aicfo');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span>How to Use FINOVA AI</span>
              <Badge variant="brand" size="sm">User Guide & Cheat Sheet</Badge>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Everything you need to know about understanding your finances, fixing money leaks, and using your AI CFO.
            </p>
          </div>
        </div>

        <Button size="sm" onClick={() => onNavigate('dashboard')}>
          <span>Open Command Center</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
        </Button>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 text-xs overflow-x-auto">
        {[
          { id: 'quickstart', label: '🚀 Quick Start (3 Minutes)', icon: Sparkles },
          { id: 'modules', label: '🧭 What Each Screen Does', icon: BookOpen },
          { id: 'cheatsheet', label: '💬 Top AI CFO Questions', icon: Bot },
          { id: 'leakage', label: '🛡️ How Money Leaks Work', icon: Zap },
          { id: 'jargon', label: '📖 Jargon Buster Dictionary', icon: Lightbulb },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-3.5 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === t.id
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Quick Start */}
      {activeTab === 'quickstart' && (
        <div className="space-y-5">
          <Card className="p-6 bg-gradient-to-br from-brand-950/60 via-slate-900 to-indigo-950/40 border-brand-500/30">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Welcome to FINOVA AI! Here is how it helps your business:</span>
            </h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Normally, looking at payment gateways and accounting software is exhausting. FINOVA AI takes all your raw Razorpay transactions and translates them into <strong>clear answers, safety predictions, and 1-click remedies</strong> so you never run out of cash.
            </p>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-full bg-brand-500/20 text-brand-300 font-bold flex items-center justify-center text-xs">
                  1
                </span>
                <Badge variant="brand">Step 1</Badge>
              </div>
              <h4 className="text-sm font-bold text-white">Read Your Daily Morning AI Briefing</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Check the <strong>Command Center</strong>. The AI tells you whether sales are growing, explains the exact reason why (e.g., <em>"UPI renewals surged over the weekend"</em>), and gives you today's #1 action.
              </p>
              <Button size="sm" variant="secondary" onClick={() => onNavigate('dashboard')} className="w-full mt-2">
                Go to Command Center →
              </Button>
            </Card>

            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-xs">
                  2
                </span>
                <Badge variant="warning">Step 2</Badge>
              </div>
              <h4 className="text-sm font-bold text-white">Fix Hidden Revenue Leaks</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Customers often drop off due to bank server timeouts. Finova AI spots these lost checkouts in <strong>Revenue Leakage</strong> and gives you a 1-click button to automatically dispatch WhatsApp recovery links.
              </p>
              <Button size="sm" variant="secondary" onClick={() => onNavigate('intelligence')} className="w-full mt-2">
                Review Money Leaks →
              </Button>
            </Card>

            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-xs">
                  3
                </span>
                <Badge variant="success">Step 3</Badge>
              </div>
              <h4 className="text-sm font-bold text-white">Ask Your AI CFO Anything</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Have questions like <em>"Why are my refunds increasing?"</em> or <em>"Can I afford to hire 2 new developers?"</em>? Click <strong>Ask AI CFO</strong> to get a grounded, honest answer in plain words.
              </p>
              <Button size="sm" variant="secondary" onClick={() => onNavigate('aicfo')} className="w-full mt-2">
                Open AI CFO Assistant →
              </Button>
            </Card>

            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center text-xs">
                  4
                </span>
                <Badge variant="info">Step 4</Badge>
              </div>
              <h4 className="text-sm font-bold text-white">Test "What-If" Financial Decisions</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                In <strong>Scenario Lab</strong>, test what happens if sales jump +20% or drop -15% before taking big financial risks. See your exact cash trajectory 3 to 12 months ahead.
              </p>
              <Button size="sm" variant="secondary" onClick={() => onNavigate('scenario')} className="w-full mt-2">
                Open Scenario Lab →
              </Button>
            </Card>
          </div>
        </div>
      )}

      {/* Tab 2: What Each Screen Does */}
      {activeTab === 'modules' && (
        <div className="space-y-4">
          {[
            {
              title: '1. Command Center (Your Financial Control Room)',
              tag: 'Dashboard',
              tab: 'dashboard' as NavigationTab,
              desc: 'Shows the 4 critical numbers: Total Sales, Bank Money, Survival Runway (Months Left), and Money Leaks to Fix. Includes live transaction feed and causality ribbons on every card.',
              color: 'brand',
            },
            {
              title: '2. Transactions & Refunds',
              tag: 'Ledger',
              tab: 'transactions' as NavigationTab,
              desc: 'A complete ledger of customer payments. Click any transaction to see the exact fee breakdown (2% fee + 18% GST) and AI explanations for why any payment failed or was refunded.',
              color: 'indigo',
            },
            {
              title: '3. Cash Flow & Forecast',
              tag: 'Runway',
              tab: 'cashflow' as NavigationTab,
              desc: 'Compares Money In vs Money Out. The shaded predictive graph forecasts your bank balance 30-90 days into the future so you never face cash crunches.',
              color: 'emerald',
            },
            {
              title: '4. AI CFO Assistant',
              tag: 'Conversational Brain',
              tab: 'aicfo' as NavigationTab,
              desc: 'Your 24/7 financial co-pilot. Answers queries with evidence, root causes, business impact, and concrete next actions.',
              color: 'brand',
            },
            {
              title: '5. Revenue Leakage & Auto-Fix',
              tag: 'Money Recovery',
              tab: 'intelligence' as NavigationTab,
              desc: 'Detects abandoned UPI payments, expired links, and excess fees. Fix them with a single "Approve & Execute Fix" button.',
              color: 'amber',
            },
            {
              title: '6. Scenario Lab (What-If Sandbox)',
              tag: 'Decision Modeling',
              tab: 'scenario' as NavigationTab,
              desc: 'Simulate hiring developers, increasing marketing spend, or handling a market downturn risk-free.',
              color: 'indigo',
            },
            {
              title: '7. Risk Alerts Center',
              tag: 'Safety Guard',
              tab: 'alerts' as NavigationTab,
              desc: 'Notifies you when bank settlements are delayed, refund rates spike, or runway gets low. Preview automated email alert dispatches.',
              color: 'rose',
            },
            {
              title: '8. Financial Reports & Executive Deck',
              tag: 'Board Reports',
              tab: 'reports' as NavigationTab,
              desc: 'Generates 1-click board decks, P&L summaries, fee audits, and printable PDF reports.',
              color: 'brand',
            },
          ].map((m, idx) => (
            <Card key={idx} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-brand-500/40 transition-colors">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white">{m.title}</h4>
                  <Badge variant={m.color as any} size="sm">{m.tag}</Badge>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">{m.desc}</p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => onNavigate(m.tab)} className="shrink-0">
                Go to Screen →
              </Button>
            </Card>
          ))}
        </div>
      )}

      {/* Tab 3: Cheat Sheet */}
      {activeTab === 'cheatsheet' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-400">
            Click any question to immediately test it in your AI CFO Assistant:
          </p>

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            {[
              {
                title: '📊 Overall Health Check',
                prompt: 'How is my business performing this month?',
                desc: 'Get a 360-degree executive overview of sales, profit, and bank deposits.'
              },
              {
                title: '🔍 Revenue Leakage Scan',
                prompt: 'Where are we losing money and what is the leakage?',
                desc: 'Find out how much money was lost to failed checkouts and how to fix it.'
              },
              {
                title: '⏳ Survival Cash Runway',
                prompt: 'What is our current cash runway and net monthly burn?',
                desc: 'Calculates how many months of cash you have left at current spending.'
              },
              {
                title: '📉 Sales Drop Investigation',
                prompt: 'Why did revenue change this week and what drove it?',
                desc: 'Explains the exact reason behind revenue drops or jumps.'
              },
              {
                title: '👥 Hiring Feasibility Check',
                prompt: 'Should I hire 2 new engineers at ₹1.5L/month each?',
                desc: 'Checks if your current cash flow can safely support new salaries.'
              },
              {
                title: '↺ Refund Health Audit',
                prompt: 'Analyze our refund rate and tell me if it is healthy.',
                desc: 'Checks if your refunds are below the safe 5% industry caution line.'
              },
            ].map((item, idx) => (
              <Card key={idx} className="p-4 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-bold text-white text-xs">{item.title}</h4>
                  <p className="text-xs text-brand-300 italic mt-1">"{item.prompt}"</p>
                  <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full text-xs"
                  onClick={() => handleAskPrompt(item.prompt)}
                >
                  <Bot className="w-3.5 h-3.5 mr-1 text-brand-400" />
                  <span>Ask AI CFO This Now →</span>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: How Money Leaks Work */}
      {activeTab === 'leakage' && (
        <div className="space-y-4 text-xs text-slate-300">
          <Card className="p-5 bg-gradient-to-r from-amber-950/20 to-slate-900 border-amber-500/30">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>What is Revenue Leakage?</span>
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Every month, online businesses lose <strong>5% to 15% of their revenue</strong> due to silent checkout dropouts and expired invoice links. FINOVA AI monitors these in the background and prepares 1-click automated fixes.
            </p>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-xs">1. Failed UPI Checkouts</span>
                <Badge variant="danger">~₹84,000/mo Lost</Badge>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Bank servers delay 2FA challenge screens on GooglePay/PhonePe, causing customers to leave the tab.
              </p>
              <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-emerald-300 text-[11px]">
                <strong>AI Fix:</strong> Automatically sends a WhatsApp retry payment link 5 minutes later with an optional 5% retry discount.
              </div>
            </Card>

            <Card className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-xs">2. Expired Enterprise Links</span>
                <Badge variant="warning">~₹1,20,000/mo Lost</Badge>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Corporate clients need 4-5 business days for procurement approvals, but Razorpay links default to 48 hours.
              </p>
              <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-emerald-300 text-[11px]">
                <strong>AI Fix:</strong> Auto-extends B2B invoice links to 7 days and schedules reminder notifications.
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Tab 5: Jargon Buster Dictionary */}
      {activeTab === 'jargon' && (
        <div className="space-y-3 text-xs">
          <p className="text-slate-400 mb-2">
            No finance background required! Here is what complex terms mean in plain words:
          </p>

          {[
            {
              term: 'Cash Runway',
              simple: 'How many months your business can stay alive before running out of cash if you make ₹0 in new revenue.',
              example: 'A 4.7-month runway means your bank balance covers 4.7 months of rent and salaries.'
            },
            {
              term: 'Gross Revenue vs Net Revenue',
              simple: 'Gross is the full price customers paid. Net is the exact cash deposited into your bank account after Razorpay processing fees (~2%) and GST are deducted.',
              example: 'If a customer pays ₹10,000, Razorpay deducts ₹236 fees. Your Net Revenue is ₹9,764.'
            },
            {
              term: 'Pending Settlements (T+2)',
              simple: 'Customer payments that are currently on the way from Razorpay to your Current Bank Account (usually takes 2 business days).',
              example: 'Friday payments clear into your bank account by Tuesday.'
            },
            {
              term: 'Monthly Burn Rate',
              simple: 'The total money leaving your company each month for salaries, office rent, AWS cloud, and marketing.',
              example: 'Total fixed overheads = ₹8.5 Lakhs/month.'
            },
            {
              term: 'Human-in-the-Loop',
              simple: 'The AI does the research, but NEVER takes consequential actions or changes your settings without your explicit 1-click approval button.',
              example: 'You always remain in total control.'
            },
          ].map((item, idx) => (
            <Card key={idx} className="p-3.5 space-y-1">
              <h4 className="font-bold text-brand-300 text-xs">{item.term}</h4>
              <p className="text-slate-200 leading-relaxed text-xs">{item.simple}</p>
              <p className="text-slate-400 text-[11px] italic">Example: {item.example}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
