import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Mail,
  Bot,
  ArrowRight,
  Filter,
  Check,
  Sparkles,
  ExternalLink,
  Eye
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { Modal } from '../shared/Modal';
import { formatINR } from '../../utils/currency';
import { formatDate, getRelativeTime } from '../../utils/date';
import { RiskAlert, AlertSeverity } from '../../types/intelligence';
import { NavigationTab } from '../layout/AppLayout';

interface RiskAlertsViewProps {
  onNavigate?: (tab: NavigationTab) => void;
}

export const RiskAlertsView: React.FC<RiskAlertsViewProps> = ({ onNavigate }) => {
  const { user, business } = useAuth();
  const { alerts, resolveAlert, snoozeAlert, sendChatMessage } = useFinance();

  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [tab, setTab] = useState<'active' | 'resolved'>('active');
  const [previewEmailAlert, setPreviewEmailAlert] = useState<RiskAlert | null>(null);

  const filtered = alerts.filter(a => {
    if (tab === 'active' && a.status !== 'active') return false;
    if (tab === 'resolved' && a.status !== 'resolved') return false;
    if (severityFilter !== 'all' && a.severity !== severityFilter) return false;
    return true;
  });

  const handleConsultCFO = (alert: RiskAlert) => {
    sendChatMessage(alert.suggestedPrompt || `Analyze the risk: ${alert.title}`);
    if (onNavigate) onNavigate('aicfo');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <span>Risk Alert & Financial Anomaly Center</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Continuous background scanning for settlement bottlenecks, sudden revenue drops, and runway decay.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Active vs Resolved Tabs */}
          <div className="flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 text-xs">
            <button
              onClick={() => setTab('active')}
              className={`px-3 py-1 rounded-md font-medium transition-all ${
                tab === 'active' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Active ({alerts.filter(a => a.status === 'active').length})
            </button>
            <button
              onClick={() => setTab('resolved')}
              className={`px-3 py-1 rounded-md font-medium transition-all ${
                tab === 'resolved' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Resolved ({alerts.filter(a => a.status === 'resolved').length})
            </button>
          </div>
        </div>
      </div>

      {/* Severity Filter Pills */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-500 font-semibold uppercase text-[10px]">Filter Severity:</span>
        {(['all', 'critical', 'high', 'warning', 'info'] as const).map(sev => (
          <button
            key={sev}
            onClick={() => setSeverityFilter(sev)}
            className={`px-2.5 py-1 rounded-lg font-medium capitalize border transition-all ${
              severityFilter === sev
                ? 'bg-slate-800 border-slate-700 text-white'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filtered.map(alert => {
          const isCritical = alert.severity === 'critical';
          const isHigh = alert.severity === 'high';
          const isResolved = alert.status === 'resolved';

          return (
            <Card
              key={alert.id}
              className={`p-5 transition-all ${
                isResolved
                  ? 'border-slate-800 bg-slate-900/40 opacity-75'
                  : isCritical
                  ? 'border-rose-500/40 bg-gradient-to-r from-rose-950/20 via-slate-900 to-slate-900'
                  : isHigh
                  ? 'border-amber-500/40 bg-gradient-to-r from-amber-950/20 via-slate-900 to-slate-900'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-3 flex-1">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={isCritical ? 'danger' : isHigh ? 'warning' : 'info'}
                      >
                        {alert.severity.toUpperCase()} SEVERITY
                      </Badge>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {getRelativeTime(alert.detectedAt)}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-rose-400">
                      Estimated Financial Impact: {formatINR(alert.estimatedImpact)}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-base font-bold text-white">{alert.title}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{alert.description}</p>
                  </div>

                  {/* 4-Part Structured AI Analysis Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80">
                      <span className="font-bold text-slate-400 text-[10px] uppercase block">What Happened</span>
                      <p className="text-slate-300 mt-0.5">{alert.aiAnalysis.whatHappened}</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80">
                      <span className="font-bold text-slate-400 text-[10px] uppercase block">Why It Happened</span>
                      <p className="text-slate-300 mt-0.5">{alert.aiAnalysis.whyItHappened}</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80">
                      <span className="font-bold text-slate-400 text-[10px] uppercase block">What Is Next</span>
                      <p className="text-slate-300 mt-0.5">{alert.aiAnalysis.whatIsNext}</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20">
                      <span className="font-bold text-emerald-400 text-[10px] uppercase block">Recommended Action</span>
                      <p className="text-emerald-200 mt-0.5">{alert.aiAnalysis.recommendedAction}</p>
                    </div>
                  </div>
                </div>

                {/* Right Action Side Buttons */}
                <div className="flex flex-col gap-2 shrink-0 lg:w-48 pt-1">
                  {!isResolved ? (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleConsultCFO(alert)}
                        className="w-full bg-brand-600 shadow-md shadow-brand-600/20"
                      >
                        <Bot className="w-3.5 h-3.5 mr-1.5" />
                        <span>Ask AI CFO</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setPreviewEmailAlert(alert)}
                        className="w-full"
                      >
                        <Mail className="w-3.5 h-3.5 mr-1.5" />
                        <span>Preview Email Alert</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => resolveAlert(alert.id)}
                        className="w-full text-emerald-400 hover:text-emerald-300"
                      >
                        <Check className="w-3.5 h-3.5 mr-1.5" />
                        <span>Mark Resolved</span>
                      </Button>
                    </>
                  ) : (
                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-center text-xs text-slate-400">
                      ✓ Resolved on {formatDate(alert.resolvedAt || alert.detectedAt, 'short')}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-xs text-slate-400">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-white">No active financial risks detected</p>
            <p className="mt-1">All gateway systems, settlement flows, and runway metrics are within safety limits.</p>
          </div>
        )}
      </div>

      {/* Email Alert Preview Modal */}
      <Modal
        isOpen={!!previewEmailAlert}
        onClose={() => setPreviewEmailAlert(null)}
        title="Email Alert Dispatch Preview"
        description="Automated email alert dispatched to stakeholders when severe anomalies occur."
        maxWidth="lg"
      >
        {previewEmailAlert && (
          <div className="space-y-4 text-xs">
            {/* Email Container Mockup */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4 text-slate-200">
              <div className="pb-3 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <div>
                  <strong>From:</strong> alerts@finova.ai (FINOVA AI Controller)
                </div>
                <div>
                  <strong>To:</strong> {user?.email || 'founder@nexusflow.in'}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">Subject</span>
                <h3 className="text-sm font-bold text-white mt-0.5">
                  ⚠️ [FINOVA ALERT]: {previewEmailAlert.title}
                </h3>
              </div>

              <div className="p-3.5 rounded-lg bg-rose-950/30 border border-rose-500/30">
                <span className="text-xs font-bold text-rose-400">Risk Condition Detected:</span>
                <p className="text-slate-300 mt-1 leading-relaxed">{previewEmailAlert.description}</p>
                <div className="mt-2 text-xs font-bold text-white">
                  Potential Impact: {formatINR(previewEmailAlert.estimatedImpact)}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300">
                <div><strong>Why it happened:</strong> {previewEmailAlert.aiAnalysis.whyItHappened}</div>
                <div><strong>Projected outcome:</strong> {previewEmailAlert.aiAnalysis.whatIsNext}</div>
                <div><strong>Recommended action:</strong> {previewEmailAlert.aiAnalysis.recommendedAction}</div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-center">
                <Button size="sm" onClick={() => { handleConsultCFO(previewEmailAlert); setPreviewEmailAlert(null); }}>
                  Open FINOVA Dashboard & Consult AI CFO →
                </Button>
              </div>
            </div>

            <div className="flex justify-end">
              <Button size="sm" variant="ghost" onClick={() => setPreviewEmailAlert(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
