import React, { useState } from 'react';
import {
  Settings,
  Building,
  Key,
  Webhook,
  Sliders,
  ShieldCheck,
  Bell,
  History,
  Copy,
  Check,
  RefreshCw,
  Zap,
  Save,
  Lock,
  Mail,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';
import { Card, Button, Badge } from '../shared/Card';
import { formatINR } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { OperatingAutomationMode } from '../../types/intelligence';

export const SettingsView: React.FC = () => {
  const { business, user, updateBusinessProfile, updateUserProfile } = useAuth();
  const {
    razorpayCreds,
    webhookConfig,
    updateRazorpayCreds,
    regenerateWebhook,
    simulateWebhookEvent,
    automationMode,
    setAutomationMode,
    auditLogs,
  } = useFinance();

  // Form states
  const [bizName, setBizName] = useState(business.name);
  const [industry, setIndustry] = useState(business.industry);
  const [bizModel, setBizModel] = useState(business.businessModel);
  const [safetyBuffer, setSafetyBuffer] = useState(business.safetyCashThreshold);
  const [keyId, setKeyId] = useState(razorpayCreds.keyId);
  const [keySecret, setKeySecret] = useState('••••••••••••••••••••••••');
  const [autoMode, setAutoMode] = useState<OperatingAutomationMode>(automationMode);

  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [testSent, setTestSent] = useState(false);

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

  const handleSaveAll = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessProfile({
      name: bizName,
      industry: industry as any,
      businessModel: bizModel as any,
      safetyCashThreshold: Number(safetyBuffer),
    });

    if (keyId !== razorpayCreds.keyId && keySecret !== '••••••••••••••••••••••••') {
      updateRazorpayCreds({ keyId, keySecret });
    }

    setAutomationMode(autoMode);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-brand-400" />
            <span>Settings & Integration Control</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage your Razorpay API keys, Webhook secrets, automation policies, and business preferences.
          </p>
        </div>

        {/* Global Save Button */}
        <Button size="sm" onClick={handleSaveAll} className="shadow-lg shadow-brand-600/30">
          <Save className="w-3.5 h-3.5 mr-1.5" />
          <span>Save All Changes</span>
        </Button>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>All profile, webhook, and automation settings saved successfully.</span>
        </div>
      )}

      {/* 1. Business Profile Section */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Building className="w-4 h-4 text-brand-400" />
          <h3 className="text-sm font-bold text-white">Business Profile & Solvency Thresholds</h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-slate-300 mb-1">Company / Store Name</label>
            <input
              type="text"
              value={bizName}
              onChange={e => setBizName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Industry</label>
            <select
              value={industry}
              onChange={e => setIndustry(e.target.value as any)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            >
              <option value="SaaS / B2B Software">SaaS / B2B Software</option>
              <option value="E-commerce & D2C">E-commerce & D2C</option>
              <option value="Agency / Services">Agency / Services</option>
              <option value="EdTech / Media">EdTech / Media</option>
              <option value="Fintech">Fintech</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Business Model</label>
            <select
              value={bizModel}
              onChange={e => setBizModel(e.target.value as any)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            >
              <option value="Subscription (MRR)">Subscription (MRR)</option>
              <option value="One-time Transactions">One-time Transactions</option>
              <option value="Usage-based">Usage-based</option>
              <option value="Retainer / Milestone">Retainer / Milestone</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Safety Cash Buffer Threshold (₹)</label>
            <input
              type="number"
              value={safetyBuffer}
              onChange={e => setSafetyBuffer(Number(e.target.value))}
              placeholder="e.g. 1200000"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            />
            <span className="text-[10px] text-slate-500 mt-1 block">
              AI CFO generates risk alerts if cash balance dips below this floor.
            </span>
          </div>
        </div>
      </Card>

      {/* 2. Razorpay Connection & Webhook Management */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-brand-400" />
            <h3 className="text-sm font-bold text-white">Razorpay Connection & Webhook Management</h3>
          </div>
          <Badge variant="success" dot>Connected (Live Sync)</Badge>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-slate-300 mb-1">Razorpay Key ID</label>
            <input
              type="text"
              value={keyId}
              onChange={e => setKeyId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Razorpay Key Secret</label>
            <input
              type="password"
              value={keySecret}
              onChange={e => setKeySecret(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-brand-500"
            />
            <span className="text-[10px] text-slate-500 mt-0.5 block">Encrypted and masked for security.</span>
          </div>
        </div>

        {/* Webhook URL & Secret Generator */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Webhook className="w-3.5 h-3.5 text-brand-400" />
              Generated Webhook Endpoint
            </span>
            <Button size="sm" variant="secondary" onClick={regenerateWebhook}>
              <RefreshCw className="w-3 h-3 mr-1" />
              <span>Regenerate Secret</span>
            </Button>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Webhook URL</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={webhookConfig.webhookUrl}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs"
              />
              <Button size="sm" variant="secondary" onClick={() => handleCopy(webhookConfig.webhookUrl, 'url')}>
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
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs"
              />
              <Button size="sm" variant="secondary" onClick={() => handleCopy(webhookConfig.webhookSecretMasked, 'secret')}>
                {copiedSecret ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <div className="text-[11px] text-slate-400">
              Subscribed to: <span className="font-mono text-white">payment.captured, payment.failed, refund.processed, settlement.processed</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                simulateWebhookEvent('payment.captured');
                setTestSent(true);
                setTimeout(() => setTestSent(false), 2000);
              }}
            >
              <Zap className="w-3 h-3 mr-1 text-amber-400" />
              <span>{testSent ? '✓ Event Dispatched' : 'Send Test Webhook'}</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* 3. Automation & Operating Mode */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Sliders className="w-4 h-4 text-brand-400" />
          <h3 className="text-sm font-bold text-white">Automation & Governance Mode</h3>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            {
              id: 'advisory',
              title: 'Advisory Mode',
              desc: 'AI detects issues and suggests fixes, but never prepares live execution routines.',
            },
            {
              id: 'approval_required',
              title: 'Human-in-the-Loop',
              desc: 'AI prepares exact technical remedies. Actions only execute upon your explicit 1-click approval.',
              recommended: true,
            },
            {
              id: 'autonomous',
              title: 'Controlled Automation',
              desc: 'Pre-approved low-risk remedies (like payment link extensions) execute automatically.',
            },
          ].map(m => (
            <button
              key={m.id}
              type="button"
              onClick={() => setAutoMode(m.id as any)}
              className={`p-4 rounded-xl border text-left transition-all relative ${
                autoMode === m.id
                  ? 'bg-brand-950/40 border-brand-500 shadow-md shadow-brand-500/10'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              {m.recommended && (
                <span className="absolute -top-2 right-3 px-2 py-0.5 rounded-full bg-brand-500 text-[9px] font-bold text-white uppercase">
                  Recommended
                </span>
              )}
              <h4 className="font-bold text-white text-xs">{m.title}</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">{m.desc}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* 4. Complete Audit Trail */}
      <Card className="p-6 space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-brand-400" />
            <h3 className="text-sm font-bold text-white">Full Security & Policy Audit Trail</h3>
          </div>
          <span className="text-[11px] text-slate-400">{auditLogs.length} Records</span>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {auditLogs.map(log => (
            <div
              key={log.id}
              className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs flex items-center justify-between"
            >
              <div>
                <div className="font-semibold text-white">{log.action}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{log.details}</div>
              </div>
              <div className="text-right shrink-0 text-[10px] text-slate-500 font-mono">
                {formatDate(log.timestamp, 'full')}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 5. Demo State Reset (For Demonstrations & Pitching) */}
      <Card className="p-6 border-amber-500/30 bg-gradient-to-r from-amber-950/20 to-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white">Reset to Fresh Demo State</h3>
            <Badge variant="warning" size="sm">For Demonstrations</Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-xl">
            Clears all temporary changes, simulated transactions, and approved fixes. Restores FINOVA AI back to its original pristine day-1 presentation data for judges.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (window.confirm('Reset all demo data back to factory clean state?')) {
              localStorage.clear();
              window.location.reload();
            }
          }}
          className="text-amber-400 border-amber-500/40 hover:bg-amber-500/10 shrink-0 text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          <span>Reset Demo Data Now</span>
        </Button>
      </Card>
    </div>
  );
};
