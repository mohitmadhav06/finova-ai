import React, { useState } from 'react';
import {
  Zap,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Bot,
  Sliders,
  DollarSign,
  Activity,
  History,
  Check,
  X
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { Modal } from '../shared/Modal';
import { formatINR } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { LeakageItem, OperatingAutomationMode } from '../../types/intelligence';

export const IntelligenceView: React.FC = () => {
  const { user } = useAuth();
  const {
    leakages,
    applyLeakageFix,
    auditLogs,
    automationMode,
    setAutomationMode,
  } = useFinance();

  const [selectedLeakage, setSelectedLeakage] = useState<LeakageItem | null>(null);
  const [successToast, setSuccessToast] = useState('');

  const totalMonthlyLeakage = leakages
    .filter(l => l.status === 'detected')
    .reduce((sum, l) => sum + l.estimatedMonthlyImpact, 0);

  const totalRecoverable = leakages
    .filter(l => l.status === 'detected')
    .reduce((sum, l) => sum + l.proposedFix.expectedRecoveryMonthly, 0);

  const handleApprove = (item: LeakageItem) => {
    applyLeakageFix(item.id);
    setSelectedLeakage(null);
    setSuccessToast(`Successfully executed: ${item.proposedFix.actionTitle}`);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Operating Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <span>Revenue Leakage Detection & Intelligence</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Continuous transaction scan catching checkout dropouts, expired payment links, and fee discrepancies.
          </p>
        </div>

        {/* Automation Mode Selector */}
        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="text-[10px] text-slate-500 uppercase px-2 font-bold">Automation Mode:</span>
          {(
            [
              { id: 'advisory', label: 'Advisory Only' },
              { id: 'approval_required', label: 'Human-in-the-Loop' },
              { id: 'autonomous', label: 'Autonomous' },
            ] as const
          ).map(mode => (
            <button
              key={mode.id}
              onClick={() => setAutomationMode(mode.id)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                automationMode === mode.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Success Toast */}
      {successToast && (
        <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successToast}</span>
          </div>
          <span className="text-[10px] text-emerald-400">Enforced in live account</span>
        </div>
      )}

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-rose-500/30 bg-gradient-to-br from-rose-950/20 via-slate-900 to-slate-900">
          <span className="text-xs text-slate-400">Total Monthly Revenue Leakage</span>
          <div className="text-2xl font-bold text-rose-400 mt-1">{formatINR(totalMonthlyLeakage)}</div>
          <div className="mt-2 text-[11px] text-slate-400">
            Detected across {leakages.filter(l => l.status === 'detected').length} unresolved checkout & link bottlenecks
          </div>
        </Card>

        <Card className="p-4 border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-slate-900 to-slate-900">
          <span className="text-xs text-slate-400">Recoverable Monthly Revenue</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{formatINR(totalRecoverable)}</div>
          <div className="mt-2 text-[11px] text-emerald-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for 1-click automated remedy</span>
          </div>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-400">Operating Policy</span>
          <div className="text-lg font-bold text-white mt-1 capitalize">
            {automationMode.replace('_', ' ')}
          </div>
          <div className="mt-2 text-[11px] text-slate-400">
            Consequential actions require explicit human confirmation before execution.
          </div>
        </Card>
      </div>

      {/* Detected Leakage Items List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <span>Detected Leakage Issues & Remedies</span>
        </h3>

        <div className="space-y-4">
          {leakages.map(item => {
            const isApplied = item.status === 'applied';
            const isCritical = item.urgency === 'critical';

            return (
              <Card
                key={item.id}
                className={`p-5 transition-all ${
                  isApplied
                    ? 'border-emerald-500/30 bg-slate-900/60 opacity-90'
                    : isCritical
                    ? 'border-rose-500/40 bg-gradient-to-r from-rose-950/20 via-slate-900 to-slate-900'
                    : 'border-amber-500/30'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-3 flex-1">
                    {/* Title & Badges */}
                    <div className="flex items-center gap-2.5">
                      <h4 className="text-base font-bold text-white">{item.title}</h4>
                      <Badge
                        variant={isApplied ? 'success' : isCritical ? 'danger' : 'warning'}
                      >
                        {isApplied ? 'Applied & Active' : `${item.urgency.toUpperCase()} PRIORITY`}
                      </Badge>
                      <span className="text-xs font-bold text-amber-400">
                        Impact: ~{formatINR(item.estimatedMonthlyImpact)}/mo
                      </span>
                    </div>

                    {/* Problem Summary */}
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong>Problem:</strong> {item.problemSummary}
                    </p>

                    {/* Root cause */}
                    <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      <span className="font-semibold text-brand-400">Root Cause: </span>
                      {item.rootCause}
                    </div>

                    {/* Evidence Badges */}
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      {item.evidenceData.map((ev, i) => (
                        <div key={i} className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                          <span className="text-slate-500">{ev.label}: </span>
                          <span className="font-semibold text-white">{ev.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Proposed Fix Box */}
                    <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          Proposed Automated Remedy: {item.proposedFix.actionTitle}
                        </span>
                        <span className="font-bold text-emerald-300">
                          +{formatINR(item.proposedFix.expectedRecoveryMonthly)}/mo Recovery
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        {item.proposedFix.actionDescription}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 shrink-0 lg:w-48">
                    {!isApplied ? (
                      <>
                        <Button
                          size="sm"
                          onClick={() => setSelectedLeakage(item)}
                          className="w-full shadow-md shadow-brand-600/20"
                        >
                          <span>Review & Approve Fix</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleApprove(item)}
                          className="w-full"
                        >
                          <span>Quick 1-Click Apply</span>
                        </Button>
                      </>
                    ) : (
                      <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs text-center font-semibold">
                        ✓ Fix Active & Monitored
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Human-in-the-loop Action Approval Modal */}
      <Modal
        isOpen={!!selectedLeakage}
        onClose={() => setSelectedLeakage(null)}
        title="Human-in-the-Loop Action Approval"
        description="Review policy change and expected financial impact before live execution."
        maxWidth="lg"
      >
        {selectedLeakage && (
          <div className="space-y-4 text-xs text-slate-300">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] text-slate-500 uppercase block font-bold">Action Key</span>
              <div className="text-sm font-mono font-bold text-brand-300">
                {selectedLeakage.proposedFix.technicalActionKey}
              </div>
              <p className="text-xs text-slate-200">{selectedLeakage.proposedFix.actionDescription}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Expected Monthly Recovery</span>
                <span className="text-base font-bold text-emerald-400">
                  +{formatINR(selectedLeakage.proposedFix.expectedRecoveryMonthly)}/mo
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Execution Authority</span>
                <span className="text-slate-300 font-medium">Logged to Audit Trail</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px]">
              Upon clicking Approve, FINOVA AI will configure automated Webhook retry dispatches directly into your connected Razorpay profile.
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setSelectedLeakage(null)}>
                Cancel
              </Button>
              <Button size="sm" onClick={() => handleApprove(selectedLeakage)}>
                <span>Approve & Apply Action</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Audit Log Trail */}
      <Card className="p-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-brand-400" />
            <h3 className="text-sm font-bold text-white">Immutable Decision & Automation Audit Log</h3>
          </div>
          <span className="text-[11px] text-slate-400">{auditLogs.length} Actions Recorded</span>
        </div>

        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          {auditLogs.map(log => (
            <div
              key={log.id}
              className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-xs flex items-center justify-between"
            >
              <div>
                <div className="font-semibold text-white">{log.action}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{log.details}</div>
              </div>
              <div className="text-right shrink-0 text-[10px] text-slate-500">
                <span>{formatDate(log.timestamp, 'full')}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
