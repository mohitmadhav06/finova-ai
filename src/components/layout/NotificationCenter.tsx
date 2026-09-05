import React from 'react';
import { Bell, ShieldAlert, CheckCircle2, ArrowRight, X, Clock } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatINR } from '../../utils/currency';
import { getRelativeTime } from '../../utils/date';
import { NavigationTab } from './AppLayout';
import { Button } from '../shared/Card';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavigationTab) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { alerts, resolveAlert } = useFinance();

  if (!isOpen) return null;

  const activeAlerts = alerts.filter(a => a.status === 'active');

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl p-5 flex flex-col justify-between animate-slide-up">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-brand-400" />
                <h2 className="text-base font-bold text-white">Notifications & Alerts</h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold">
                  {activeAlerts.length} Active
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Notifications List */}
            <div className="mt-4 space-y-3 overflow-y-auto max-h-[75vh]">
              {activeAlerts.map(alert => {
                const isCritical = alert.severity === 'critical';
                const isHigh = alert.severity === 'high';
                return (
                  <div
                    key={alert.id}
                    className={`p-3.5 rounded-xl border text-xs transition-all ${
                      isCritical
                        ? 'bg-rose-950/20 border-rose-500/30'
                        : isHigh
                        ? 'bg-amber-950/20 border-amber-500/30'
                        : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-semibold text-white">{alert.title}</div>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                        isCritical ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {alert.severity}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                      {alert.description}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {getRelativeTime(alert.detectedAt)}
                      </span>
                      <span className="font-bold text-white">
                        Impact: {formatINR(alert.estimatedImpact)}
                      </span>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="text-[11px] text-slate-400 hover:text-emerald-400 font-medium transition-colors"
                      >
                        ✓ Mark Resolved
                      </button>
                      <button
                        onClick={() => {
                          onNavigate('alerts');
                          onClose();
                        }}
                        className="text-[11px] text-brand-400 font-semibold hover:underline flex items-center gap-0.5"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {activeAlerts.length === 0 && (
                <div className="text-center py-12 text-xs text-slate-400">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="font-semibold text-white">All clear!</p>
                  <p className="mt-1">No unread risk alerts or financial warnings.</p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                onNavigate('alerts');
                onClose();
              }}
              className="w-full"
            >
              Open Risk Alert Center
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
