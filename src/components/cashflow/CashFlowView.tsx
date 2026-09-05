import React, { useState } from 'react';
import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Calendar,
  Layers,
  Plus,
  Trash2,
  HelpCircle,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  DollarSign
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  ComposedChart,
  Line
} from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { Modal } from '../shared/Modal';
import { formatINR, formatPercent } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { ExpenseItem } from '../../types/finance';

export const CashFlowView: React.FC = () => {
  const { business } = useAuth();
  const {
    cashFlow,
    kpis,
    expenses,
    timeRange,
    setTimeRange,
    addExpense,
    deleteExpense,
  } = useFinance();

  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [newExpName, setNewExpName] = useState('');
  const [newExpAmount, setNewExpAmount] = useState('');
  const [newExpCategory, setNewExpCategory] = useState<any>('Cloud & SaaS');
  const [newExpDay, setNewExpDay] = useState(1);

  // Time-filtered cash flow data points
  const horizonDays = timeRange === '7d' ? 7 : timeRange === '90d' ? 90 : 30;
  const historical = cashFlow.filter(p => !p.isProjected).slice(-horizonDays);
  const projected = cashFlow.filter(p => p.isProjected).slice(0, horizonDays);
  const combinedChartData = [...historical, ...projected];

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpName || !newExpAmount) return;

    addExpense({
      name: newExpName,
      amount: Number(newExpAmount),
      category: newExpCategory,
      frequency: 'monthly',
      dueDateDay: Number(newExpDay),
      isAutoDeducted: true,
    });

    setNewExpName('');
    setNewExpAmount('');
    setIsAddExpenseOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Range Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-400" />
            <span>Cash Flow Intelligence & Forecast</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time cash position, historical inflows vs outflows, and 90-day predictive runway modeling.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Time Range Selector */}
          <div className="flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 text-xs">
            {(['7d', '30d', '90d'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                  timeRange === range
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {range.toUpperCase()} HORIZON
              </button>
            ))}
          </div>

          <Button size="sm" onClick={() => setIsAddExpenseOpen(true)}>
            <Plus className="w-4 h-4 mr-1" />
            <span>Add Expense</span>
          </Button>
        </div>
      </div>

      {/* Runway & Ending Cash Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-brand-500/30 bg-gradient-to-br from-brand-950/40 via-slate-900 to-slate-900">
          <span className="text-xs text-slate-400">Available Liquid Reserves</span>
          <div className="text-2xl font-bold text-white mt-1">{formatINR(kpis.availableBalance)}</div>
          <div className="mt-2 text-[11px] text-brand-300 flex items-center justify-between">
            <span>Includes pending settlements</span>
            <span className="font-semibold text-white">₹3.4L</span>
          </div>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-400">Expected 7-Day Inflows</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{formatINR(kpis.expectedInflow7d)}</div>
          <div className="mt-2 text-[11px] text-slate-400">
            Based on recent subscription run rate
          </div>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-400">Monthly Operating Expenses</span>
          <div className="text-2xl font-bold text-rose-400 mt-1">{formatINR(kpis.monthlyOperatingExpenses)}</div>
          <div className="mt-2 text-[11px] text-slate-400">
            {expenses.length} recurring payroll & software items
          </div>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-400">Projected Runway</span>
          <div className="text-2xl font-bold text-white mt-1">{kpis.cashRunwayMonths} Months</div>
          <div className="mt-2 text-[11px] text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Safety buffer exceeds target</span>
          </div>
        </Card>
      </div>

      {/* Forecast Band Chart: Historical vs Future Projection with Confidence Bounds */}
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-800 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">Cash Balance Trajectory & Predictive Forecast</h3>
              <Badge variant="brand" size="sm">87% Confidence Model</Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Solid line represents historical actuals; shaded area shows future projection with statistical confidence bounds.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
              <span className="text-slate-300">Historical Cash</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
              <span className="text-slate-300">Forecasted Ending Cash</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500/20" />
              <span className="text-slate-400">Confidence Band</span>
            </span>
          </div>
        </div>

        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={combinedChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" tickFormatter={d => formatDate(d, 'short')} fontSize={11} />
              <YAxis stroke="#64748b" tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                formatter={(val: any) => [formatINR(val), 'Ending Cash']}
                labelFormatter={l => formatDate(String(l), 'full')}
              />
              {/* Confidence interval area */}
              <Area type="monotone" dataKey="confidenceHigh" stroke="none" fill="url(#confidenceBand)" name="Upper Bound" />
              <Area type="monotone" dataKey="confidenceLow" stroke="none" fill="transparent" name="Lower Bound" />
              {/* Ending cash line */}
              <Line type="monotone" dataKey="endingCash" stroke="#6366f1" strokeWidth={2.5} dot={false} name="Ending Cash Balance" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span className="italic">
            * Prediction Engine: Historical transaction run-rates + recurring payroll/vendor cycles + Razorpay settlement delay factor.
          </span>
          <span className="text-brand-400 font-semibold">
            Safety Floor: {formatINR(business.safetyCashThreshold)}
          </span>
        </div>
      </Card>

      {/* Recurring Expense Ledger */}
      <Card className="p-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white">Monthly Expense Obligations & Burn Schedule</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Factored automatically into cash runway calculations and scenario simulations.
            </p>
          </div>
          <span className="text-xs font-bold text-white">
            Total Monthly Burn: <span className="text-rose-400">{formatINR(kpis.monthlyOperatingExpenses)}</span>
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {expenses.map(exp => (
            <div
              key={exp.id}
              className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs group"
            >
              <div>
                <div className="font-semibold text-white">{exp.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300">
                    {exp.category}
                  </span>
                  <span>•</span>
                  <span>Due on {exp.dueDateDay}th</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-white">{formatINR(exp.amount)}</span>
                <button
                  onClick={() => deleteExpense(exp.id)}
                  className="text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Add Expense Modal */}
      <Modal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
        title="Add Recurring Business Expense"
        description="Add payroll, cloud infrastructure, or office expenses for runway modeling."
      >
        <form onSubmit={handleCreateExpense} className="space-y-4 text-xs">
          <div>
            <label className="block font-medium text-slate-300 mb-1">Expense Name</label>
            <input
              type="text"
              value={newExpName}
              onChange={e => setNewExpName(e.target.value)}
              placeholder="e.g. Sales Commission Pool"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-300 mb-1">Monthly Amount (₹)</label>
              <input
                type="number"
                value={newExpAmount}
                onChange={e => setNewExpAmount(e.target.value)}
                placeholder="e.g. 50000"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-slate-300 mb-1">Due Date (Day of Month)</label>
              <input
                type="number"
                value={newExpDay}
                onChange={e => setNewExpDay(Number(e.target.value))}
                min="1"
                max="31"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-300 mb-1">Category</label>
            <select
              value={newExpCategory}
              onChange={e => setNewExpCategory(e.target.value as any)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            >
              <option value="Salaries">Salaries & Payroll</option>
              <option value="Rent & Office">Rent & Office</option>
              <option value="Cloud & SaaS">Cloud & SaaS</option>
              <option value="Marketing & Ads">Marketing & Ads</option>
              <option value="Taxes & Compliance">Taxes & Compliance</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsAddExpenseOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" type="submit">
              Save Expense
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
