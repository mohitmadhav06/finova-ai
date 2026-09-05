import React, { useState } from 'react';
import {
  Sparkles,
  Building,
  Key,
  Webhook,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Copy,
  Check,
  ExternalLink,
  Zap,
  HelpCircle,
  TrendingUp,
  CreditCard
} from 'lucide-react';
import { Button, Card, Badge } from '../shared/Card';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';
import { RazorpayService } from '../../services/razorpayService';

interface OnboardingWizardProps {
  onComplete: () => void;
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
  const { business, completeOnboarding } = useAuth();
  const { updateRazorpayCreds, webhookConfig, simulateWebhookEvent } = useFinance();

  const [step, setStep] = useState<1 | 2>(1);

  // Step 1: Business Profile State
  const [bizName, setBizName] = useState(business.name || 'NexusFlow Technologies');
  const [industry, setIndustry] = useState(business.industry || 'SaaS / B2B Software');
  const [bizModel, setBizModel] = useState(business.businessModel || 'Subscription (MRR)');
  const [revenueRange, setRevenueRange] = useState(business.monthlyRevenueRange || '₹20L - ₹50L');
  const [employees, setEmployees] = useState(business.employeeCount || 14);
  const [fixedExp, setFixedExp] = useState(business.fixedMonthlyExpense || 850000);
  const [safetyBuffer, setSafetyBuffer] = useState(business.safetyCashThreshold || 1200000);

  // Step 2: Razorpay State
  const [keyId, setKeyId] = useState('rzp_live_9a8281a098');
  const [keySecret, setKeySecret] = useState('rzp_sec_99a8128712918a');
  const [connStatus, setConnStatus] = useState<'not_connected' | 'pending' | 'connected'>('not_connected');
  const [validationMsg, setValidationMsg] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [testEventSent, setTestEventSent] = useState(false);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleValidateAndConnect = () => {
    const val = RazorpayService.validateCredentials(keyId, keySecret);
    if (!val.valid) {
      setValidationMsg(val.message);
      setConnStatus('not_connected');
      return;
    }

    setValidationMsg('');
    setConnStatus('pending');

    setTimeout(() => {
      updateRazorpayCreds({ keyId, keySecret });
      setConnStatus('connected');
    }, 800);
  };

  const handleCopy = (text: string, type: 'url' | 'secret') => {
    navigator.clipboard.writeText(text);
    if (type === 'url') {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } else {
      setCopiedSecret(true);
      setTimeout(() => setCopiedSecret(false), 2000);
    }
  };

  const handleSendTestWebhook = () => {
    simulateWebhookEvent('payment.captured');
    setTestEventSent(true);
  };

  const handleFinish = () => {
    completeOnboarding({
      name: bizName,
      industry: industry as any,
      businessModel: bizModel as any,
      monthlyRevenueRange: revenueRange as any,
      employeeCount: Number(employees),
      fixedMonthlyExpense: Number(fixedExp),
      safetyCashThreshold: Number(safetyBuffer),
    });
    onComplete();
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-brand-500/30 selection:text-brand-200">
      <div className="w-full max-w-3xl">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <img
            src="/logo.jpg"
            alt="FINOVA AI"
            className="inline-block w-14 h-14 rounded-2xl object-cover shadow-xl shadow-brand-500/25 border border-brand-500/30 mb-3"
          />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome to FINOVA AI
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Let's configure your business parameters and connect your Razorpay account
          </p>

          {/* Stepper Indicator */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
              step === 1
                ? 'bg-brand-500/10 border-brand-500/40 text-brand-300'
                : 'bg-slate-900 border-slate-800 text-emerald-400'
            }`}>
              {step > 1 ? <CheckCircle2 className="w-4 h-4" /> : <Building className="w-4 h-4" />}
              <span>1. Business Profile</span>
            </div>
            <div className="w-8 h-px bg-slate-800" />
            <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
              step === 2
                ? 'bg-brand-500/10 border-brand-500/40 text-brand-300'
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}>
              <CreditCard className="w-4 h-4" />
              <span>2. Razorpay & Webhook Sync</span>
            </div>
          </div>
        </div>

        {/* Step 1: Business Profile Form */}
        {step === 1 && (
          <Card className="p-6 sm:p-8 animate-fade-in">
            <div className="mb-6 pb-4 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white">Business Financial Profile</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                These numbers empower the AI CFO to accurately calculate your burn rate, cash runway, and safety buffers.
              </p>
            </div>

            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Company / Store Name</label>
                  <input
                    type="text"
                    value={bizName}
                    onChange={e => setBizName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Industry</label>
                  <select
                    value={industry}
                    onChange={e => setIndustry(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                  >
                    <option value="SaaS / B2B Software">SaaS / B2B Software</option>
                    <option value="E-commerce & D2C">E-commerce & D2C</option>
                    <option value="Agency / Services">Agency / Services</option>
                    <option value="EdTech / Media">EdTech / Media</option>
                    <option value="Fintech">Fintech</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Primary Business Model</label>
                  <select
                    value={bizModel}
                    onChange={e => setBizModel(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                  >
                    <option value="Subscription (MRR)">Subscription (MRR)</option>
                    <option value="One-time Transactions">One-time Transactions</option>
                    <option value="Usage-based">Usage-based</option>
                    <option value="Retainer / Milestone">Retainer / Milestone</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Monthly Revenue Range</label>
                  <select
                    value={revenueRange}
                    onChange={e => setRevenueRange(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                  >
                    <option value="₹5L - ₹20L">₹5L - ₹20L</option>
                    <option value="₹20L - ₹50L">₹20L - ₹50L</option>
                    <option value="₹50L - ₹1.5Cr">₹50L - ₹1.5Cr</option>
                    <option value="₹1.5Cr+">₹1.5Cr+</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Team Size</label>
                  <input
                    type="number"
                    value={employees}
                    onChange={e => setEmployees(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Fixed Monthly Expense (₹)</label>
                  <input
                    type="number"
                    value={fixedExp}
                    onChange={e => setFixedExp(Number(e.target.value))}
                    placeholder="e.g. 850000"
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Target Safety Buffer (₹)</label>
                  <input
                    type="number"
                    value={safetyBuffer}
                    onChange={e => setSafetyBuffer(Number(e.target.value))}
                    placeholder="e.g. 1200000"
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" size="md">
                  <span>Continue to Razorpay Sync</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Step 2: Razorpay & Webhook Sync Wizard */}
        {step === 2 && (
          <Card className="p-6 sm:p-8 animate-fade-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-white">Connect Razorpay Payment Gateway</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Follow the 3-step sequence below to establish your secure real-time data link.
                </p>
              </div>
              <Badge
                variant={connStatus === 'connected' ? 'success' : connStatus === 'pending' ? 'warning' : 'neutral'}
                dot={connStatus === 'connected'}
              >
                {connStatus === 'connected' ? 'Connected' : connStatus === 'pending' ? 'Verifying...' : 'Not Connected'}
              </Badge>
            </div>

            {/* Guided Flow Instructions */}
            <div className="mt-6 space-y-6">
              {/* Sequence 1: Retrieve & Enter API Keys */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-brand-300 flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5" />
                    Step A: Enter Razorpay API Credentials
                  </span>
                  <a
                    href="https://dashboard.razorpay.com/app/keys"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-brand-400 hover:underline flex items-center gap-1"
                  >
                    <span>Open Razorpay Dashboard</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Key ID</label>
                    <input
                      type="text"
                      value={keyId}
                      onChange={e => setKeyId(e.target.value)}
                      placeholder="rzp_live_... or rzp_test_..."
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Key Secret</label>
                    <input
                      type="password"
                      value={keySecret}
                      onChange={e => setKeySecret(e.target.value)}
                      placeholder="Enter Key Secret"
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                {validationMsg && (
                  <p className="text-xs text-rose-400 mt-2">{validationMsg}</p>
                )}

                <div className="mt-3 flex justify-end">
                  <Button
                    size="sm"
                    variant={connStatus === 'connected' ? 'secondary' : 'primary'}
                    onClick={handleValidateAndConnect}
                    loading={connStatus === 'pending'}
                  >
                    {connStatus === 'connected' ? 'Credentials Verified ✓' : 'Validate Credentials'}
                  </Button>
                </div>
              </div>

              {/* Sequence 2: Generated Webhook URL & Secret */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-xs font-bold text-brand-300 flex items-center gap-1.5 mb-2">
                  <Webhook className="w-3.5 h-3.5" />
                  Step B: Copy Webhook URL to Razorpay Settings
                </span>
                <p className="text-xs text-slate-400 mb-3">
                  In Razorpay Dashboard → Settings → Webhooks, click <strong>Add New Webhook</strong> and paste these values:
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Your Unique Webhook URL</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={webhookConfig.webhookUrl}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono"
                      />
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleCopy(webhookConfig.webhookUrl, 'url')}
                      >
                        {copiedUrl ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Webhook Secret (HMAC-SHA256)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={webhookConfig.webhookSecretMasked}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono"
                      />
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleCopy(webhookConfig.webhookSecretMasked, 'secret')}
                      >
                        {copiedSecret ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Subscribed events list */}
                <div className="mt-3 pt-3 border-t border-slate-900 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                  <span className="text-slate-500">Subscribed Events:</span>
                  {webhookConfig.subscribedEvents.map((evt, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 font-mono text-[10px]">
                      {evt}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sequence 3: Test Webhook Simulation */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Step C: Test Real-Time Event Dispatch
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Trigger a mock `payment.captured` event to verify live ingestion.
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleSendTestWebhook}
                >
                  {testEventSent ? '✓ Webhook Event Ingested' : 'Send Test Event'}
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                Back to Business Profile
              </Button>
              <Button size="md" onClick={handleFinish}>
                <span>Launch FINOVA Command Center</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
