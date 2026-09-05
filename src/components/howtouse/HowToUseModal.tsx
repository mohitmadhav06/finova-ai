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
  Copy,
  Check,
  BookOpen,
  DollarSign,
  Layers,
  Lightbulb,
  X
} from 'lucide-react';
import { Modal } from '../shared/Modal';
import { Card, Button, Badge } from '../shared/Card';
import { NavigationTab } from '../layout/AppLayout';

interface HowToUseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavigationTab) => void;
  onAskCfo?: (prompt: string) => void;
}

export const HowToUseModal: React.FC<HowToUseModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onAskCfo,
}) => {
  const [activeTab, setActiveTab] = useState<'quickstart' | 'modules' | 'cheatsheet' | 'jargon' | 'leakage'>('quickstart');

  if (!isOpen) return null;

  const handleAskPrompt = (prompt: string) => {
    onClose();
    if (onAskCfo) {
      onAskCfo(prompt);
    } else {
      onNavigate('aicfo');
    }
  };

  const handleGoToModule = (tab: NavigationTab) => {
    onClose();
    onNavigate(tab);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="How to Use FINOVA AI — Plain English Guide"
      description="Learn how Finova AI acts as your automated financial controller in simple, friendly steps."
      maxWidth="3xl"
    >
      {/* Navigation Pills */}
      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-3 mb-5 overflow-x-auto text-xs">
        {[
          { id: 'quickstart', label: '🚀 Quick Start (3 Mins)', icon: Sparkles },
          { id: 'modules', label: '🧭 What Each Screen Does', icon: BookOpen },
          { id: 'cheatsheet', label: '💬 Top AI CFO Questions', icon: Bot },
          { id: 'leakage', label: '🛡️ How Money Leaks Work', icon: Zap },
          { id: 'jargon', label: '📖 Jargon Buster (Dictionary)', icon: Lightbulb },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === t.id
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Tab 1: Quick Start in 3 Minutes */}
      {activeTab === 'quickstart' && (
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-brand-950/60 to-indigo-950/40 border border-brand-500/30 text-slate-200">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>What is FINOVA AI in simple terms?</span>
            </h4>
            <p className="mt-1 leading-relaxed text-xs text-slate-300">
              Think of FINOVA AI as having a <strong>super-smart 24/7 Chief Financial Officer (CFO)</strong> sitting inside your Razorpay payment gateway. It doesn't just show tables of numbers — it translates them into plain English, warns you before cash runs low, and catches money slipping through checkout errors.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
            {/* Step 1 */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="w-6 h-6 rounded-full bg-brand-500/20 text-brand-400 font-bold flex items-center justify-center text-xs">
                  1
                </span>
                <Badge variant="brand" size="sm">First Step</Badge>
              </div>
              <h5 className="font-bold text-white text-xs">Check Your Daily AI Briefing</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Open the <strong>Command Center</strong>. The top purple card tells you exactly what happened with your sales today, whether revenue is up or down, and the #1 action to take.
              </p>
              <button
                onClick={() => handleGoToModule('dashboard')}
                className="text-[11px] text-brand-400 font-semibold hover:underline flex items-center gap-1 pt-1"
              >
                <span>Go to Command Center</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-xs">
                  2
                </span>
                <Badge variant="warning" size="sm">Save Money</Badge>
              </div>
              <h5 className="font-bold text-white text-xs">Fix Hidden Revenue Leaks</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Go to <strong>Revenue Leakage</strong>. Whenever customers fail a UPI checkout or an invoice link expires, Finova prepares a 1-click automated fix to recover your lost money.
              </p>
              <button
                onClick={() => handleGoToModule('intelligence')}
                className="text-[11px] text-amber-400 font-semibold hover:underline flex items-center gap-1 pt-1"
              >
                <span>Check Revenue Leaks</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-xs">
                  3
                </span>
                <Badge variant="success" size="sm">Ask Anything</Badge>
              </div>
              <h5 className="font-bold text-white text-xs">Chat with Your AI CFO</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Ask simple questions like <em>"Why did my sales drop?"</em> or <em>"Should I hire 2 people?"</em>. The AI checks your real bank balance and gives you an honest, evidence-backed answer.
              </p>
              <button
                onClick={() => handleGoToModule('aicfo')}
                className="text-[11px] text-emerald-400 font-semibold hover:underline flex items-center gap-1 pt-1"
              >
                <span>Open AI CFO Chat</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Step 4 */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center text-xs">
                  4
                </span>
                <Badge variant="info" size="sm">Test Decisions</Badge>
              </div>
              <h5 className="font-bold text-white text-xs">Simulate "What-If" Scenarios</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Before spending ₹2 Lakhs on ads or hiring a developer, open <strong>Scenario Lab</strong>. Move the sliders to see how your bank balance looks 6 months from now!
              </p>
              <button
                onClick={() => handleGoToModule('scenario')}
                className="text-[11px] text-indigo-400 font-semibold hover:underline flex items-center gap-1 pt-1"
              >
                <span>Open Scenario Simulator</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Module by Module Guide */}
      {activeTab === 'modules' && (
        <div className="space-y-3.5 text-xs text-slate-300 max-h-[60vh] overflow-y-auto pr-1">
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-xs">1. Command Center (Dashboard)</h4>
                <button onClick={() => handleGoToModule('dashboard')} className="text-brand-400 hover:underline text-[11px]">View Page →</button>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">
                Your daily control room. Tells you how much total money came in, what's arriving in your bank account tomorrow, your survival runway (months of cash left), and today's top priority task.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
              <ReceiptText className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-xs">2. Transactions & Refunds</h4>
                <button onClick={() => handleGoToModule('transactions')} className="text-indigo-400 hover:underline text-[11px]">View Page →</button>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">
                A clean list of all customer payments. Click any row to see the math audit (e.g. <em>"₹10,000 paid minus ₹200 Razorpay fee & ₹36 GST = ₹9,764 deposited to your bank"</em>) and AI explanations for why any payment failed.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-xs">3. Cash Flow & Forecast</h4>
                <button onClick={() => handleGoToModule('cashflow')} className="text-emerald-400 hover:underline text-[11px]">View Page →</button>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">
                Shows Money Coming In vs Money Going Out (salaries, rent, software). The shaded chart predicts your future bank balance 30 to 90 days ahead so you never run out of money unexpectedly.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400 shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-xs">4. AI CFO Assistant</h4>
                <button onClick={() => handleGoToModule('aicfo')} className="text-brand-400 hover:underline text-[11px]">View Page →</button>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">
                A smart conversational advisor. Type any business question in plain words. It reads your actual transactions to give you clear, honest financial answers with next steps.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-xs">5. Revenue Leakage & Auto-Fix</h4>
                <button onClick={() => handleGoToModule('intelligence')} className="text-amber-400 hover:underline text-[11px]">View Page →</button>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">
                Catches customers who dropped off during checkout or unpaid invoice links. Click <strong>"Approve & Execute Fix"</strong> to automatically trigger WhatsApp retry links or update payment rules.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
              <Sliders className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-xs">6. Scenario Lab (What-If Sandbox)</h4>
                <button onClick={() => handleGoToModule('scenario')} className="text-indigo-400 hover:underline text-[11px]">View Page →</button>
              </div>
              <p className="text-slate-400 mt-1 leading-relaxed">
                Test future decisions risk-free. Move sliders for <em>"What if sales grow 20%?"</em> or <em>"What if we hire 3 developers?"</em> to see your ending cash and runway months.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: AI CFO Cheat Sheet (Top Prompts to try) */}
      {activeTab === 'cheatsheet' && (
        <div className="space-y-4 text-xs text-slate-300">
          <p className="text-slate-400">
            Click any question below to instantly test it in your live AI CFO chat:
          </p>

          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              {
                title: '📊 Overall Performance',
                prompt: 'How is my business performing this month?',
                desc: 'Breaks down your sales growth, bank deposits, and profit margin.'
              },
              {
                title: '🔍 Revenue Leakage',
                prompt: 'Where are we losing money and what is the leakage?',
                desc: 'Identifies checkout dropouts and calculates how much cash was lost.'
              },
              {
                title: '⏳ Cash Runway',
                prompt: 'What is our current cash runway and net monthly burn?',
                desc: 'Tells you exactly how many months of money you have left.'
              },
              {
                title: '📉 Why Sales Changed',
                prompt: 'Why did revenue change this week and what drove it?',
                desc: 'Explains the root cause behind sales jumps or slowdowns.'
              },
              {
                title: '👥 Hiring Decision',
                prompt: 'Should I hire 2 new engineers at ₹1.5L/month each?',
                desc: 'Tests if your current bank cash can safely support new salaries.'
              },
              {
                title: '↺ Refunds Health Check',
                prompt: 'Analyze our refund rate and tell me if it is healthy.',
                desc: 'Checks if your refund percentage is below the 5% industry caution line.'
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <h5 className="font-bold text-white text-xs">{item.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-1 italic">"{item.prompt}"</p>
                  <p className="text-[10px] text-slate-500 mt-1">{item.desc}</p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-3 w-full text-xs"
                  onClick={() => handleAskPrompt(item.prompt)}
                >
                  <Bot className="w-3.5 h-3.5 mr-1 text-brand-400" />
                  <span>Ask AI CFO This Now →</span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: How Money Leaks Work */}
      {activeTab === 'leakage' && (
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-slate-200">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>What is Revenue Leakage?</span>
            </h4>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed">
              Every month, online businesses lose <strong>5% to 15% of their revenue</strong> not because customers don't want to buy, but because of silent technical dropouts! Finova AI finds these leaks and repairs them for you.
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <span className="flex items-center gap-1.5 text-rose-400">
                  <span>1. Failed UPI App Timeouts</span>
                </span>
                <span className="text-amber-400">~₹84,000/mo Lost</span>
              </div>
              <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">
                <strong>Why it happens:</strong> A customer tries to pay with GooglePay/PhonePe, but their bank server delays the notification. The user gets frustrated and leaves.
              </p>
              <div className="mt-2 p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-[11px] text-emerald-300">
                <strong>Finova AI Remedy:</strong> Auto-sends a 1-click retry payment link via WhatsApp 5 minutes later with a small 5% retry incentive.
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <span>2. Expired Invoice / Payment Links</span>
                </span>
                <span className="text-amber-400">~₹1,20,000/mo Lost</span>
              </div>
              <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">
                <strong>Why it happens:</strong> High-value clients take 4-5 days to get purchase approvals from their finance team, but default Razorpay links expire in 48 hours.
              </p>
              <div className="mt-2 p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-[11px] text-emerald-300">
                <strong>Finova AI Remedy:</strong> Automatically extends B2B payment link validity to 7 days and schedules friendly reminder emails.
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button size="sm" onClick={() => handleGoToModule('intelligence')}>
              <span>View & Fix Leaks Now</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Tab 5: Jargon Buster / Plain English Dictionary */}
      {activeTab === 'jargon' && (
        <div className="space-y-3 text-xs text-slate-300 max-h-[60vh] overflow-y-auto pr-1">
          <p className="text-slate-400 mb-2">
            No accounting degree required! Here is what complex finance words mean in normal everyday language:
          </p>

          {[
            {
              term: 'Cash Runway',
              simple: 'How many months you can survive before running out of money if you make ₹0 in new sales.',
              example: 'A 4.7-month runway means your bank balance covers 4.7 months of rent, salaries, and software.'
            },
            {
              term: 'Gross Revenue vs Net Revenue',
              simple: 'Gross is total customer price paid. Net is the exact money deposited into your bank account after Razorpay fees and GST are deducted.',
              example: 'If a customer pays ₹10,000, Razorpay takes ₹236 (~2.36%). Your Net Revenue is ₹9,764.'
            },
            {
              term: 'Pending Settlements (T+2)',
              simple: 'Money already paid by customers that is currently on its way to your bank account.',
              example: 'Razorpay deposits funds into your Current Account within 2 business days (T+2).'
            },
            {
              term: 'Burn Rate (Monthly Outflow)',
              simple: 'The total money leaving your company every month to pay employees, office rent, AWS cloud, and ads.',
              example: 'If salaries are ₹5.5L, rent is ₹1L, and software is ₹2L, your monthly burn is ₹8.5L.'
            },
            {
              term: 'Human-in-the-Loop',
              simple: 'Finova AI does all the detective work, but NEVER touches your money or changes your settings without your explicit 1-click approval button.',
              example: 'You always remain in 100% control.'
            },
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <h5 className="font-bold text-brand-300 text-xs">{item.term}</h5>
              <p className="text-slate-200 leading-relaxed text-[11px]">{item.simple}</p>
              <p className="text-slate-400 text-[10px] italic">Example: {item.example}</p>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-500">
          Need more help? Ask the AI CFO anytime by clicking the button at the bottom right.
        </span>
        <Button size="sm" onClick={onClose}>
          Got It, Let's Explore!
        </Button>
      </div>
    </Modal>
  );
};
