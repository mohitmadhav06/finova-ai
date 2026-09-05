import React, { useState } from 'react';
import {
  TrendingUp,
  CreditCard,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Bot,
  Zap,
  ShieldAlert,
  Clock,
  CheckCircle2,
  Receipt,
  Play,
  Sliders,
  DollarSign,
  Activity,
  Layers,
  Sparkles,
  HelpCircle,
  BookOpen,
  Eye,
  EyeOff,
  ArrowDown,
  ArrowUp
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { StatMetric } from '../shared/StatMetric';
import { formatINR } from '../../utils/currency';
import { formatDate, getRelativeTime } from '../../utils/date';
import { RiskEngine } from '../../services/riskEngine';
import { NavigationTab } from '../layout/AppLayout';
import { HowToUseModal } from '../howtouse/HowToUseModal';

interface CommandCenterProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({ onNavigate }) => {
  const { user, business } = useAuth();
  const {
    transactions,
    kpis,
    cashFlow,
    alerts,
    leakages,
    timeRange,
    setTimeRange,
    simulateWebhookEvent,
    applyLeakageFix,
    sendChatMessage,
  } = useFinance();

  const [isHowToUseOpen, setIsHowToUseOpen] = useState(false);
  const [showDetailedMode, setShowDetailedMode] = useState(false);

  const health = RiskEngine.computeHealthScore(kpis, business);
  const topPriority = RiskEngine.getTopPriorityItem(alerts, kpis);

  const recentCashFlow = cashFlow
    .filter(p => !p.isProjected)
    .slice(timeRange === '7d' ? -7 : timeRange === '90d' ? -90 : -30);

  const recentTransactions = transactions.slice(0, 6);
  const activeLeakage = leakages.find(l => l.status === 'detected');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. Friendly "How To Read This" Quick Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-slate-300">
          <BookOpen className="w-4 h-4 text-brand-400 shrink-0" />
          <span>
            <strong>New to Finova?</strong> Everything on this screen explains what happened to your Razorpay money in plain English.
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowDetailedMode(!showDetailedMode)}
            className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-[11px] font-medium transition-colors"
          >
            {showDetailedMode ? 'Switch to Simple Mode' : 'Show Advanced Metrics'}
          </button>
          <button
            onClick={() => setIsHowToUseOpen(true)}
            className="px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/30 text-brand-300 font-semibold text-[11px] hover:bg-brand-500/20 transition-colors"
          >
            How to use this? →
          </button>
        </div>
      </div>

      {/* 2. Top AI Executive Briefing Card (Plain English) */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-950 via-slate-900 to-indigo-950/70 border border-brand-500/30 p-5 sm:p-6 shadow-xl shadow-brand-950/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-brand-500/20 text-brand-300 border border-brand-400/30 flex items-center justify-center shrink-0 shadow-inner">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Good morning, {user?.name?.split(' ')[0] || 'Founder'}. Here is your financial summary:
                </h2>
                <Badge variant="brand" size="sm">AI Summary</Badge>
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed max-w-3xl">
                Your business generated <strong>{formatINR(kpis.totalRevenue)}</strong> in sales this month (+{kpis.revenueChangePct}% growth). You have <strong>{kpis.cashRunwayMonths} months of safety cash</strong> left.
                {activeLeakage && (
                  <span className="text-amber-300 font-medium ml-1">
                    Attention: We found ~{formatINR(activeLeakage.estimatedMonthlyImpact)}/mo in lost checkouts that can be recovered today.
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Button size="sm" variant="secondary" onClick={() => onNavigate('aicfo')}>
              <Bot className="w-3.5 h-3.5 mr-1 text-brand-400" />
              <span>Ask AI CFO</span>
            </Button>
            {activeLeakage ? (
              <Button size="sm" onClick={() => applyLeakageFix(activeLeakage.id)}>
                <Zap className="w-3.5 h-3.5 mr-1 text-amber-300" />
                <span>Fix Money Leaks</span>
              </Button>
            ) : (
              <Button size="sm" onClick={() => onNavigate('intelligence')}>
                <span>View Intelligence</span>
              </Button>
            )}
          </div>
        </div>

        {/* Soft Background Glow */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-brand-500/10 blur-3xl pointer-events-none rounded-full" />
      </div>

      {/* 3. The 4 Vital Financial Numbers (Simplified Big Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Sales */}
        <Card hover className="p-4 border-brand-500/30 bg-slate-900/90 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>💰 Total Sales This Month</span>
              <span className="text-emerald-400 text-[11px] font-bold">↑ {kpis.revenueChangePct}%</span>
            </div>
            <div className="text-2xl font-extrabold text-white mt-2">
              {formatINR(kpis.totalRevenue)}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] text-slate-400">
            <strong className="text-brand-300">Why: </strong> Strong weekend renewals on Enterprise plans.
          </div>
        </Card>

        {/* Card 2: Actual Bank Money */}
        <Card hover className="p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>🏦 Money in Bank Account</span>
              <span className="text-brand-400 text-[11px]">Available</span>
            </div>
            <div className="text-2xl font-extrabold text-emerald-400 mt-2">
              {formatINR(kpis.availableBalance)}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] text-slate-400">
            <strong className="text-brand-300">Status: </strong> Includes ₹3.4L clearing in T+2 bank cycle.
          </div>
        </Card>

        {/* Card 3: Survival Runway */}
        <Card hover className="p-4 border-indigo-500/30 bg-slate-900/90 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>🛡️ Survival Runway</span>
              <Badge variant="success" size="sm">Healthy</Badge>
            </div>
            <div className="text-2xl font-extrabold text-white mt-2">
              {kpis.cashRunwayMonths} Months Left
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] text-slate-400">
            <strong className="text-brand-300">Meaning: </strong> How long cash lasts at current monthly bills.
          </div>
        </Card>

        {/* Card 4: Money Leaks Found */}
        <Card hover className="p-4 border-amber-500/30 bg-gradient-to-br from-amber-950/20 via-slate-900 to-slate-900 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>⚠️ Money Leaks Detected</span>
              <span className="text-amber-400 text-[11px] font-bold">Fix Available</span>
            </div>
            <div className="text-2xl font-extrabold text-amber-400 mt-2">
              {activeLeakage ? formatINR(activeLeakage.estimatedMonthlyImpact) : '₹0'}
              <span className="text-xs font-normal text-slate-400">/mo</span>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] text-slate-400">
            <strong className="text-amber-300">Action: </strong> 16 customers failed UPI checkout timeout.
          </div>
        </Card>
      </div>

      {/* 4. Advanced Metrics (Shown if user toggles "Show Advanced Metrics") */}
      {showDetailedMode && (
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 animate-slide-up">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Detailed Financial Metrics</h4>
            <button onClick={() => setShowDetailedMode(false)} className="text-[11px] text-slate-400 hover:text-white">Hide</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase block">Checkout Success Rate</span>
              <span className="text-base font-bold text-white mt-0.5 block">{kpis.paymentSuccessRate}%</span>
              <span className="text-[10px] text-rose-400">2.1% dropouts on UPI</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase block">Pending Bank Payouts</span>
              <span className="text-base font-bold text-white mt-0.5 block">{formatINR(kpis.pendingSettlements)}</span>
              <span className="text-[10px] text-sky-400">Arrives tomorrow</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase block">Monthly Fixed Bills</span>
              <span className="text-base font-bold text-rose-400 mt-0.5 block">{formatINR(kpis.monthlyOperatingExpenses)}</span>
              <span className="text-[10px] text-slate-400">Salaries + Rent + AWS</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase block">Net Cash Flow Addition</span>
              <span className="text-base font-bold text-emerald-400 mt-0.5 block">{formatINR(kpis.netCashFlow, { sign: true })}</span>
              <span className="text-[10px] text-emerald-400">Profitable addition</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. Today's Top Priority Action Card */}
      <Card className="p-5 border-brand-500/30 bg-slate-900/90">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Top Action Item</span>
                <Badge variant="warning" size="sm">Needs Attention</Badge>
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">{topPriority.title}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-2xl">
                {topPriority.reason} <strong>AI Recommended Action: </strong> {topPriority.recommendedAction}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button size="sm" onClick={() => onNavigate(topPriority.targetModule as any)}>
              {topPriority.actionCtaLabel} →
            </Button>
          </div>
        </div>
      </Card>

      {/* 6. Money In vs Money Out Chart & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Simple Cash Trajectory Chart */}
        <Card className="lg:col-span-2 p-5">
          <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <h3 className="text-sm font-bold text-white">Money In vs Money Out Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Visual history of daily customer payments vs daily expenses over {timeRange.toUpperCase()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {(['7d', '30d', '90d'] as const).map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                    timeRange === range
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {range.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recentCashFlow} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" tickFormatter={d => formatDate(d, 'short')} fontSize={11} />
                <YAxis stroke="#64748b" tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} fontSize={11} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-xl p-3 shadow-xl text-xs space-y-2 min-w-[210px]">
                          <div className="font-semibold text-slate-300 border-b border-slate-800 pb-1.5">
                            {formatDate(String(label), 'full')}
                          </div>
                          {payload.map((item: any, idx: number) => {
                            const isInflow = item.dataKey === 'inflow';
                            return (
                              <div key={idx} className="flex items-center justify-between gap-3">
                                <span className="flex items-center gap-1.5 text-slate-300">
                                  {isInflow ? (
                                    <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400">
                                      <ArrowDown className="w-3 h-3 text-emerald-400 stroke-[2.5]" />
                                    </span>
                                  ) : (
                                    <span className="flex items-center justify-center w-4 h-4 rounded-full bg-rose-500/20 text-rose-400">
                                      <ArrowUp className="w-3 h-3 text-rose-400 stroke-[2.5]" />
                                    </span>
                                  )}
                                  <span>{isInflow ? 'Money In (Sales)' : 'Money Out (Bills)'}</span>
                                </span>
                                <span className={`font-bold ${isInflow ? 'text-emerald-400' : 'text-rose-400'}`}>
                                  {formatINR(item.value)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area type="monotone" dataKey="inflow" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#inflowGrad)" name="Money In (Sales)" />
                <Area type="monotone" dataKey="outflow" stroke="#f43f5e" strokeWidth={1.5} fillOpacity={1} fill="url(#outflowGrad)" name="Money Out (Bills)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400">
                  <ArrowDown className="w-3 h-3 text-emerald-400 stroke-[2.5]" />
                </span>
                <span className="text-emerald-300 font-medium">Money In (Customer Payments)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-rose-500/20 text-rose-400">
                  <ArrowUp className="w-3 h-3 text-rose-400 stroke-[2.5]" />
                </span>
                <span className="text-rose-300 font-medium">Money Out (Payroll & Costs)</span>
              </span>
            </div>
            <button onClick={() => onNavigate('cashflow')} className="text-brand-400 hover:underline">
              View Runway Forecast →
            </button>
          </div>
        </Card>

        {/* Live Recent Customer Activity */}
        <Card className="p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <h3 className="text-sm font-bold text-white">Live Activity</h3>
              </div>
              <Badge variant="neutral" size="sm">Real-Time</Badge>
            </div>

            <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {recentTransactions.map(tx => (
                <div
                  key={tx.id}
                  onClick={() => onNavigate('transactions')}
                  className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 hover:border-slate-700 text-xs flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <div className="font-semibold text-white truncate">{tx.customerName}</div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <span className="uppercase">{tx.paymentMethod}</span>
                      <span>•</span>
                      <span>{getRelativeTime(tx.createdAt)}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-white">{formatINR(tx.amount)}</div>
                    <span className={`text-[10px] font-semibold uppercase ${
                      tx.status === 'captured'
                        ? 'text-emerald-400'
                        : tx.status === 'refunded'
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onNavigate('transactions')}
              className="w-full text-xs"
            >
              View All Transactions ({transactions.length}) →
            </Button>
          </div>
        </Card>
      </div>

      {/* How to use modal */}
      <HowToUseModal
        isOpen={isHowToUseOpen}
        onClose={() => setIsHowToUseOpen(false)}
        onNavigate={onNavigate}
        onAskCfo={prompt => {
          onNavigate('aicfo');
          sendChatMessage(prompt);
          setIsHowToUseOpen(false);
        }}
      />
    </div>
  );
};
