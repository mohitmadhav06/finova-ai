import React, { useState, useMemo } from 'react';
import {
  Sliders,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Save,
  Plus,
  Trash2,
  HelpCircle,
  BarChart2,
  RotateCcw,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar
} from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { formatINR, formatPercent } from '../../utils/currency';
import { ScenarioAssumptions, ScenarioResult, ScenarioMonthForecast } from '../../types/scenario';

export const ScenarioLabView: React.FC = () => {
  const { business } = useAuth();
  const { kpis, scenarios, saveScenario, deleteScenario } = useFinance();

  // Scenario input assumptions state
  const [scenarioName, setScenarioName] = useState('Expansion: Hire 3 Engineers & Increase Ads');
  const [revGrowthPct, setRevGrowthPct] = useState(15); // +15%
  const [hiresCount, setHiresCount] = useState(2); // 2 hires
  const [salaryPerHire, setSalaryPerHire] = useState(150000); // ₹1.5L / hire
  const [marketingDelta, setMarketingDelta] = useState(100000); // +₹1.0L Ads
  const [costCutPct, setCostCutPct] = useState(0); // 0%
  const [horizonMonths, setHorizonMonths] = useState<3 | 6 | 12>(6);

  // Compute Simulation projection
  const currentMonthlyRevenue = kpis.netRevenue;
  const currentMonthlyExpense = kpis.monthlyOperatingExpenses;
  const startingCash = kpis.availableBalance;

  const simulation = useMemo(() => {
    const additionalExpense = hiresCount * salaryPerHire + marketingDelta;
    const expenseReduction = (currentMonthlyExpense * costCutPct) / 100;
    const netNewMonthlyExpense = currentMonthlyExpense + additionalExpense - expenseReduction;

    let runningCash = startingCash;
    const monthlyProjection: ScenarioMonthForecast[] = [];
    const baselineProjection: { monthName: string; baselineCash: number; scenarioCash: number; growthCash: number }[] = [];

    const monthNames = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6', 'Month 7', 'Month 8', 'Month 9', 'Month 10', 'Month 11', 'Month 12'];

    let baselineRunningCash = startingCash;

    for (let i = 0; i < horizonMonths; i++) {
      // Scenario monthly revenue with compounding ramp
      const rampFactor = 1 + (revGrowthPct / 100) * ((i + 1) / horizonMonths);
      const projectedRev = Math.round(currentMonthlyRevenue * rampFactor);
      const fees = Math.round(projectedRev * 0.0236);
      const netCash = projectedRev - netNewMonthlyExpense - fees;
      runningCash += netCash;

      // Baseline monthly cash
      const baselineNet = currentMonthlyRevenue - currentMonthlyExpense - Math.round(currentMonthlyRevenue * 0.0236);
      baselineRunningCash += baselineNet;

      // Aggressive Growth comparison (+30% rev, +₹4L spend)
      const growthRev = Math.round(currentMonthlyRevenue * (1 + 0.3 * ((i + 1) / horizonMonths)));
      const growthCash = startingCash + (growthRev - (currentMonthlyExpense + 400000)) * (i + 1);

      monthlyProjection.push({
        monthIndex: i + 1,
        monthName: monthNames[i],
        revenue: projectedRev,
        operatingExpenses: netNewMonthlyExpense,
        gatewayFees: fees,
        refunds: Math.round(projectedRev * 0.015),
        netCashFlow: netCash,
        endingCash: runningCash,
        runwayMonthsRemaining: netNewMonthlyExpense > 0 ? Number((runningCash / netNewMonthlyExpense).toFixed(1)) : 12,
      });

      baselineProjection.push({
        monthName: monthNames[i],
        baselineCash: Math.max(0, baselineRunningCash),
        scenarioCash: Math.max(0, runningCash),
        growthCash: Math.max(0, growthCash),
      });
    }

    const finalCash = monthlyProjection[monthlyProjection.length - 1].endingCash;
    const finalRunway = monthlyProjection[monthlyProjection.length - 1].runwayMonthsRemaining;
    const cashDiff = finalCash - baselineRunningCash;

    let riskClassification: 'Low' | 'Moderate' | 'High' | 'Critical' = 'Low';
    if (finalRunway < 2) riskClassification = 'Critical';
    else if (finalRunway < 3.5) riskClassification = 'High';
    else if (finalRunway < 5) riskClassification = 'Moderate';

    let aiInsight = '';
    if (finalCash > baselineRunningCash) {
      aiInsight = `Positive Outcome: Revenue expansion (+${revGrowthPct}%) outpaces additional monthly payroll (+${formatINR(additionalExpense)}). Cash reserves expand to ${formatINR(finalCash)} by Month ${horizonMonths}.`;
    } else {
      aiInsight = `Cash Burn Alert: Additional expenses outpace immediate revenue gains during ramp. Ending cash decreases by ${formatINR(Math.abs(cashDiff))} compared to baseline.`;
    }

    return {
      monthlyProjection,
      baselineProjection,
      summary: {
        finalCashBalance: finalCash,
        cashDiffFromBaseline: cashDiff,
        finalRunwayMonths: finalRunway,
        runwayDiffMonths: Number((finalRunway - kpis.cashRunwayMonths).toFixed(1)),
        breakEvenMonth: null,
        cumulativeNetProfit: monthlyProjection.reduce((sum, m) => sum + m.netCashFlow, 0),
        confidenceScore: 88,
      },
      riskClassification,
      aiInsight,
    };
  }, [revGrowthPct, hiresCount, salaryPerHire, marketingDelta, costCutPct, horizonMonths, currentMonthlyRevenue, currentMonthlyExpense, startingCash, kpis]);

  const handleSave = () => {
    const newScenario: ScenarioResult = {
      id: `scen_${Math.random().toString(36).substring(2, 9)}`,
      name: scenarioName,
      description: `Simulated ${horizonMonths} months with ${revGrowthPct}% revenue delta, ${hiresCount} new hires, and ${formatINR(marketingDelta)} ad budget.`,
      createdAt: new Date().toISOString(),
      assumptions: {
        revenueGrowthRatePct: revGrowthPct,
        additionalMonthlyExpense: hiresCount * salaryPerHire + marketingDelta,
        expenseReductionPct: costCutPct,
        refundRateShiftPct: 0,
        simulationMonths: horizonMonths,
        targetSafetyCashBuffer: business.safetyCashThreshold,
        newHiresCount: hiresCount,
        averageSalaryPerHire: salaryPerHire,
        marketingBudgetChange: marketingDelta,
      },
      riskClassification: simulation.riskClassification,
      monthlyProjection: simulation.monthlyProjection,
      summary: simulation.summary,
      aiInsight: simulation.aiInsight,
    };

    saveScenario(newScenario);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Sliders className="w-5 h-5 text-brand-400" />
            <span>Scenario Lab — What-If Simulator</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Model hypothetical financial decisions against your live Razorpay baseline.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" onClick={handleSave}>
            <Save className="w-3.5 h-3.5 mr-1.5" />
            <span>Save Scenario</span>
          </Button>
        </div>
      </div>

      {/* Projection Disclaimer Alert */}
      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2.5 text-slate-300">
          <ShieldCheck className="w-4 h-4 text-brand-400 shrink-0" />
          <span>
            <strong>Prediction Notice:</strong> All models are mathematical simulations based on historical transaction velocity, not guaranteed outcomes.
          </span>
        </div>
        <Badge variant="neutral" size="sm">Confidence: 88%</Badge>
      </div>

      {/* Main Grid: Controls + Comparison Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Interactive Parametric Controls */}
        <Card className="p-5 space-y-4">
          <div className="pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Hypothetical Assumptions</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Adjust sliders to stress-test your business</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Scenario Title</label>
            <input
              type="text"
              value={scenarioName}
              onChange={e => setScenarioName(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Revenue Growth Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-slate-300">Revenue Growth / Contraction</span>
              <span className={`font-bold ${revGrowthPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {revGrowthPct >= 0 ? `+${revGrowthPct}%` : `${revGrowthPct}%`}
              </span>
            </div>
            <input
              type="range"
              min="-40"
              max="60"
              step="5"
              value={revGrowthPct}
              onChange={e => setRevGrowthPct(Number(e.target.value))}
              className="w-full accent-brand-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>-40% Downturn</span>
              <span>0% Baseline</span>
              <span>+60% Scale</span>
            </div>
          </div>

          {/* Team Hiring Headcount */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-slate-300">New Full-Time Hires</span>
              <span className="font-bold text-white">{hiresCount} Hires (@ ₹1.5L/mo)</span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="1"
              value={hiresCount}
              onChange={e => setHiresCount(Number(e.target.value))}
              className="w-full accent-brand-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>0 Hires</span>
              <span>4 Hires</span>
              <span>8 Hires</span>
            </div>
          </div>

          {/* Marketing Budget Delta */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-slate-300">Additional Marketing Spend</span>
              <span className="font-bold text-white">{formatINR(marketingDelta)}/mo</span>
            </div>
            <input
              type="range"
              min="0"
              max="500000"
              step="25000"
              value={marketingDelta}
              onChange={e => setMarketingDelta(Number(e.target.value))}
              className="w-full accent-brand-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>₹0</span>
              <span>₹2.5L</span>
              <span>₹5.0L</span>
            </div>
          </div>

          {/* Simulation Horizon */}
          <div className="pt-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Simulation Horizon</label>
            <div className="grid grid-cols-3 gap-2">
              {[3, 6, 12].map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setHorizonMonths(m as any)}
                  className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    horizonMonths === m
                      ? 'bg-brand-600 border-brand-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {m} Months
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Right: Simulation Forecast & 3-Way Trajectory Chart */}
        <Card className="lg:col-span-2 p-5 flex flex-col justify-between">
          <div>
            {/* Summary Delta Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Ending Cash Balance</span>
                <span className="text-base font-bold text-white mt-0.5 block">
                  {formatINR(simulation.summary.finalCashBalance)}
                </span>
                <span className={`text-[10px] font-semibold ${
                  simulation.summary.cashDiffFromBaseline >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {simulation.summary.cashDiffFromBaseline >= 0 ? '+' : ''}
                  {formatINR(simulation.summary.cashDiffFromBaseline)} vs Base
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Projected Runway</span>
                <span className="text-base font-bold text-white mt-0.5 block">
                  {simulation.summary.finalRunwayMonths} Months
                </span>
                <span className="text-[10px] text-slate-400">
                  Target: 6.0 Months
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Risk Classification</span>
                <span className="text-base font-bold text-white mt-0.5 block">
                  <Badge variant={
                    simulation.riskClassification === 'Low'
                      ? 'success'
                      : simulation.riskClassification === 'Moderate'
                      ? 'warning'
                      : 'danger'
                  }>
                    {simulation.riskClassification} Risk
                  </Badge>
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase block">Cumulative Net Profit</span>
                <span className={`text-base font-bold mt-0.5 block ${
                  simulation.summary.cumulativeNetProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {formatINR(simulation.summary.cumulativeNetProfit, { sign: true })}
                </span>
              </div>
            </div>

            {/* AI Insight Narrative */}
            <div className="p-3.5 rounded-xl bg-brand-950/30 border border-brand-500/20 text-xs text-slate-300 leading-relaxed mb-5">
              <span className="font-bold text-brand-300">AI CFO Simulation Insight: </span>
              {simulation.aiInsight}
            </div>

            {/* Multi-Scenario Comparison Chart */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Ending Cash Trajectory Comparison
                </span>
                <div className="flex items-center gap-4 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                    <span>Baseline (Status Quo)</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                    <span>Active Simulation</span>
                  </span>
                </div>
              </div>

              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={simulation.baselineProjection} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="monthName" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                      formatter={(val: any) => [formatINR(val), 'Cash Balance']}
                    />
                    <Line type="monotone" dataKey="baselineCash" stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" name="Baseline Plan" dot={false} />
                    <Line type="monotone" dataKey="scenarioCash" stroke="#6366f1" strokeWidth={2.5} name="Active Scenario" dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Saved Scenarios List */}
      {scenarios.length > 0 && (
        <Card className="p-5">
          <h3 className="text-sm font-bold text-white mb-3">Saved Business Simulations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {scenarios.map(scen => (
              <div
                key={scen.id}
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2 group"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-bold text-white">{scen.name}</h4>
                  <button
                    onClick={() => deleteScenario(scen.id)}
                    className="text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{scen.description}</p>
                <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Ending Cash:</span>
                  <span className="font-bold text-white">{formatINR(scen.summary.finalCashBalance)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
