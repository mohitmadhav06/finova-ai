import React, { useState, useEffect } from 'react';
import { Search, ReceiptText, ShieldAlert, Bot, Sliders, Zap, ArrowRight, X } from 'lucide-react';
import { Modal } from '../shared/Modal';
import { useFinance } from '../../context/FinanceContext';
import { formatINR } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { NavigationTab } from './AppLayout';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavigationTab) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { transactions, alerts, leakages } = useFinance();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingTransactions = transactions
    .filter(
      t =>
        t.customerName.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.customerEmail.toLowerCase().includes(q) ||
        String(t.amount).includes(q) ||
        t.paymentMethod.toLowerCase().includes(q)
    )
    .slice(0, 5);

  const matchingAlerts = alerts
    .filter(a => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q))
    .slice(0, 3);

  const matchingLeakages = leakages
    .filter(l => l.title.toLowerCase().includes(q) || l.problemSummary.toLowerCase().includes(q))
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 text-slate-100 z-10 animate-slide-up">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-3 py-2 bg-slate-950 rounded-xl border border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search ₹50,000 transactions, UPI dropouts, customers, alerts..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results Area */}
        <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-4">
          {/* Quick Nav Options */}
          {!q && (
            <div className="space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Quick Navigation</div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-slate-800/80 text-slate-300 flex items-center justify-between"
              >
                <span>Command Center Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              </button>
              <button
                onClick={() => onNavigate('aicfo')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-slate-800/80 text-slate-300 flex items-center justify-between"
              >
                <span>AI CFO Financial Assistant</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              </button>
              <button
                onClick={() => onNavigate('scenario')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-slate-800/80 text-slate-300 flex items-center justify-between"
              >
                <span>Scenario Lab (What-If Simulator)</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              </button>
              <button
                onClick={() => onNavigate('intelligence')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-slate-800/80 text-slate-300 flex items-center justify-between"
              >
                <span>Revenue Leakage Scanner</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
          )}

          {/* Matching Transactions */}
          {matchingTransactions.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
                <ReceiptText className="w-3 h-3 text-brand-400" />
                <span>Transactions</span>
              </div>
              <div className="space-y-1 mt-1">
                {matchingTransactions.map(tx => (
                  <button
                    key={tx.id}
                    onClick={() => onNavigate('transactions')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800/80 border border-transparent hover:border-slate-800 text-xs flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-white">{tx.customerName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{tx.id} • {tx.paymentMethod.toUpperCase()}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white">{formatINR(tx.amount)}</div>
                      <span className={`text-[10px] uppercase font-semibold ${
                        tx.status === 'captured' ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching Alerts */}
          {matchingAlerts.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
                <ShieldAlert className="w-3 h-3 text-rose-400" />
                <span>Risk Alerts</span>
              </div>
              <div className="space-y-1 mt-1">
                {matchingAlerts.map(alt => (
                  <button
                    key={alt.id}
                    onClick={() => onNavigate('alerts')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800/80 border border-transparent hover:border-slate-800 text-xs flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-white">{alt.title}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-md">{alt.description}</div>
                    </div>
                    <span className="text-[10px] font-bold text-rose-400 px-2 py-0.5 rounded bg-rose-500/10">
                      {alt.severity.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching Leakages */}
          {matchingLeakages.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-amber-400" />
                <span>Revenue Leakage Items</span>
              </div>
              <div className="space-y-1 mt-1">
                {matchingLeakages.map(leak => (
                  <button
                    key={leak.id}
                    onClick={() => onNavigate('intelligence')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-slate-800/80 border border-transparent hover:border-slate-800 text-xs flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-white">{leak.title}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-md">{leak.problemSummary}</div>
                    </div>
                    <span className="text-xs font-bold text-amber-400">
                      ~{formatINR(leak.estimatedMonthlyImpact)}/mo
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {q && matchingTransactions.length === 0 && matchingAlerts.length === 0 && matchingLeakages.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400">
              No financial records found matching "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
