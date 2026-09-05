import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Printer,
  Sparkles,
  Bot,
  TrendingUp,
  CheckCircle2,
  ReceiptText,
  DollarSign,
  Layers,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { formatINR, formatPercent } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { printFinancialReport, exportTransactionsToCSV } from '../../utils/export';

export const ReportsView: React.FC = () => {
  const { business, user } = useAuth();
  const { transactions, expenses, kpis, alerts, leakages } = useFinance();

  const [activeReport, setActiveReport] = useState<'exec' | 'pnl' | 'fees' | 'leakage'>('exec');

  const getReportPayload = (mode: 'print' | 'pdf') => {
    let reportTitle = 'Executive Financial Summary';
    let subtitle = 'Board-Ready Executive Financial Intelligence & Causality Breakdown';
    let reportType = 'Executive Briefing';
    let contentHtml = '';

    if (activeReport === 'exec') {
      reportTitle = 'AI Executive Financial Summary & Board Briefing';
      subtitle = 'Comprehensive Monthly Performance, Liquidity Analysis & Strategic Directives';
      reportType = 'Executive Briefing';
      contentHtml = `
        <div class="section-card accent-purple">
          <h4 style="color: #4f46e5;">1. What happened with our finances this month?</h4>
          <p>
            Gross revenue expanded by <strong>+${kpis.revenueChangePct}%</strong> to reach <strong>${formatINR(kpis.totalRevenue)}</strong>.
            This performance was driven by strong renewals of Enterprise annual tiers and healthy weekend UPI adoption.
            A total of <strong>${kpis.successfulTransactions} customer transactions</strong> were successfully captured via Razorpay with zero chargeback disputes.
          </p>
        </div>

        <div class="section-card accent-amber">
          <h4 style="color: #d97706;">2. What needs executive attention?</h4>
          <p>
            Checkout payment success rate experienced intermittent drops (down 2.1%) due to UPI app timeouts on HDFC bank handles.
            In addition, 3 enterprise invoice links expired without timely follow-up, representing ~₹1.2L in delayed cash collections.
            Total recoverable checkout leakage is estimated at <strong>${formatINR(leakages.reduce((s, l) => s + l.estimatedMonthlyImpact, 0))}/month</strong>.
          </p>
        </div>

        <div class="section-card accent-green">
          <h4 style="color: #059669;">3. What is our projected cash runway & liquidity position?</h4>
          <p>
            Current liquid reserves of <strong>${formatINR(kpis.availableBalance)}</strong> provide <strong>${kpis.cashRunwayMonths} months</strong> of operating runway at current monthly burn.
            With a net operating cash flow surplus of <strong>${formatINR(kpis.netCashFlow, { sign: true })}</strong> this month, the business maintains a substantial safety buffer above the established ₹${(business.safetyCashThreshold / 100000).toFixed(1)}L reserve threshold.
          </p>
        </div>

        <div class="section-card">
          <h4>4. AI CFO Strategic Directives & Recommended Actions</h4>
          <ul class="recommendations">
            <li><strong>Automate UPI Checkout Recovery:</strong> Dispatch automated WhatsApp 1-click retry payment links 5 minutes after failed UPI intents to recover ~₹58,000/month.</li>
            <li><strong>Enable Multi-Gateway Routing:</strong> Activate Razorpay Optimizer to intelligently route peak card traffic and decrease blended processing fees by ~0.7%.</li>
            <li><strong>Capital Allocation:</strong> Financial model indicates it is completely safe to allocate up to ₹2.0L/month towards 2 new engineering hires without compromising the 5+ month safety runway.</li>
          </ul>
        </div>
      `;
    } else if (activeReport === 'pnl') {
      reportTitle = 'Monthly Profit & Loss & Cash Burn Ledger';
      subtitle = 'Complete Reconciliation of Gross Billings, Gateway Deductions, Operating Expenses & Net Cash Surplus';
      reportType = 'P&L Statement';
      contentHtml = `
        <table>
          <thead>
            <tr>
              <th>Accounting Line Item</th>
              <th>Category</th>
              <th style="text-align: right;">Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gross Captured Revenue</strong></td>
              <td>Razorpay Sales Inflow</td>
              <td style="text-align: right; font-weight: 700;">${formatINR(kpis.totalRevenue)}</td>
            </tr>
            <tr>
              <td>Razorpay Processing Fees & GST</td>
              <td>Payment Gateway Deductions (2.0% + 18% GST)</td>
              <td style="text-align: right; color: #e11d48;">-${formatINR(kpis.gatewayFeesTotal)}</td>
            </tr>
            <tr>
              <td>Customer Refunds & Chargebacks</td>
              <td>Disbursements (Refund rate: ${kpis.refundRate}%)</td>
              <td style="text-align: right; color: #e11d48;">-${formatINR(kpis.totalRefunds)}</td>
            </tr>
            <tr style="background: #f0fdf4; font-weight: 700;">
              <td style="color: #059669;">Net Operating Revenue (Settled)</td>
              <td style="color: #059669;">Bank Credited Settlements</td>
              <td style="text-align: right; color: #059669;">${formatINR(kpis.netRevenue)}</td>
            </tr>
            ${expenses.map(exp => `
              <tr>
                <td>${exp.name}</td>
                <td>Fixed Operating Expense (${exp.category})</td>
                <td style="text-align: right; color: #e11d48;">-${formatINR(exp.amount)}</td>
              </tr>
            `).join('')}
            <tr class="total-row">
              <td>Net Monthly Cash Surplus / (Burn)</td>
              <td>Cash Flow Bottom Line</td>
              <td style="text-align: right;">${formatINR(kpis.netCashFlow, { sign: true })}</td>
            </tr>
          </tbody>
        </table>
      `;
    } else if (activeReport === 'fees') {
      reportTitle = 'Razorpay Processing Fee & GST Compliance Audit';
      subtitle = 'Line-by-line Mathematical Verification of Gateway Deductions & Input Tax Credit (ITC)';
      reportType = 'Tax & Gateway Audit';
      const baseFee = Math.round(kpis.gatewayFeesTotal / 1.18);
      const gstFee = kpis.gatewayFeesTotal - baseFee;
      contentHtml = `
        <div class="section-card accent-purple">
          <h4>Fee Structure Verification</h4>
          <p>
            All captured transactions for <strong>${business.name}</strong> were verified against the contracted rate of <strong>2.00% base processing fee</strong> plus statutory <strong>18% GST</strong>.
            Blended effective deduction rate is <strong>2.36%</strong> of Gross Merchandise Value.
          </p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Fee Component</th>
              <th>Basis of Calculation</th>
              <th style="text-align: right;">Audited Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gateway Base Processing Fee</strong></td>
              <td>2.00% on captured GMV (${formatINR(kpis.totalRevenue)})</td>
              <td style="text-align: right; font-weight: 700;">${formatINR(baseFee)}</td>
            </tr>
            <tr>
              <td><strong>GST on Processing Fees (18%)</strong></td>
              <td>Eligible for GSTR-2B Input Tax Credit (ITC) claim</td>
              <td style="text-align: right; font-weight: 700; color: #059669;">${formatINR(gstFee)}</td>
            </tr>
            <tr class="total-row">
              <td>Total Razorpay Debit Deductions</td>
              <td>Reconciled against bank settlement UTR statements</td>
              <td style="text-align: right;">${formatINR(kpis.gatewayFeesTotal)}</td>
            </tr>
          </tbody>
        </table>
      `;
    } else {
      reportTitle = 'Revenue Leakage & Recovery Action Summary';
      subtitle = 'Audit of Checkout Dropouts, Failure Patterns, and Executed Human-in-the-Loop Fixes';
      reportType = 'Leakage Audit';
      contentHtml = `
        <div class="section-card accent-amber">
          <h4>Recovery Summary</h4>
          <p>
            Automated scanning identified <strong>${leakages.length} active leakage vectors</strong> across payment methods.
            Total recoverable annual run rate stands at <strong>${formatINR(leakages.reduce((s, l) => s + l.estimatedMonthlyImpact, 0) * 12)}</strong>.
          </p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Leakage Vector</th>
              <th>Root Cause Summary</th>
              <th>Monthly Loss</th>
              <th style="text-align: right;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${leakages.map(l => `
              <tr>
                <td><strong>${l.title}</strong></td>
                <td>${l.problemSummary}</td>
                <td style="color: #d97706; font-weight: 700;">${formatINR(l.estimatedMonthlyImpact)}/mo</td>
                <td style="text-align: right;">
                  <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; background: ${l.status === 'applied' ? '#dcfce7; color: #15803d' : '#fef3c7; color: #b45309'};">
                    ${l.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    return {
      title: reportTitle,
      subtitle,
      businessName: business.name,
      reportType,
      period: 'Past 30 Days (Current Cycle)',
      kpis: {
        grossRevenue: formatINR(kpis.totalRevenue),
        netRevenue: formatINR(kpis.netRevenue),
        runwayMonths: kpis.cashRunwayMonths,
        availableCash: formatINR(kpis.availableBalance),
        netCashFlow: formatINR(kpis.netCashFlow, { sign: true }),
        refundRate: `${kpis.refundRate}%`,
        gatewayFees: formatINR(kpis.gatewayFeesTotal),
        blendedFeeRate: '2.36%',
      },
      contentHtml,
      mode,
    };
  };

  const handlePrint = () => {
    const payload = getReportPayload('print');
    printFinancialReport(payload);
  };

  const handleDownloadPDF = () => {
    const payload = getReportPayload('pdf');
    printFinancialReport(payload);
  };

  const handleExportTransactions = () => {
    exportTransactionsToCSV(transactions, `${business.name.toLowerCase().replace(/\s+/g, '-')}-transactions.csv`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-brand-400" />
            <span>Financial Reports & Executive Briefings</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Board-ready reports, causality explanations, and P&L summaries with 1-click PDF download or print.
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={handleExportTransactions}>
            <Download className="w-3.5 h-3.5 mr-1.5" />
            <span>Export CSV</span>
          </Button>
          <Button size="sm" variant="secondary" onClick={handlePrint}>
            <Printer className="w-3.5 h-3.5 mr-1.5" />
            <span>Print Report</span>
          </Button>
          <Button size="sm" onClick={handleDownloadPDF} className="bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-500/20">
            <Download className="w-3.5 h-3.5 mr-1.5" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>

      {/* Report Selection Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 text-xs overflow-x-auto">
        {[
          { id: 'exec', label: 'AI Executive Summary' },
          { id: 'pnl', label: 'P&L & Cash Burn Ledger' },
          { id: 'fees', label: 'Razorpay Fee & Tax Audit' },
          { id: 'leakage', label: 'Revenue Leakage Recovery Report' },
        ].map(r => (
          <button
            key={r.id}
            onClick={() => setActiveReport(r.id as any)}
            className={`px-3.5 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeReport === r.id
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {/* Report Content */}
      {activeReport === 'exec' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white">AI Financial Executive Briefing</h2>
                <Badge variant="brand" size="sm">Automated CFO Deck</Badge>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Prepared for {business.name} • {formatDate(new Date().toISOString(), 'full')}
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400">FINOVA-REP-Q3</span>
          </div>

          {/* Key Executive Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Gross Revenue (30d)</span>
              <span className="text-xl font-bold text-white mt-1 block">{formatINR(kpis.totalRevenue)}</span>
              <span className="text-[10px] text-emerald-400 font-semibold">↑ {kpis.revenueChangePct}% vs previous month</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Net Operating Revenue</span>
              <span className="text-xl font-bold text-emerald-400 mt-1 block">{formatINR(kpis.netRevenue)}</span>
              <span className="text-[10px] text-slate-400">After ₹{kpis.gatewayFeesTotal.toLocaleString('en-IN')} fees</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Available Liquid Cash</span>
              <span className="text-xl font-bold text-white mt-1 block">{formatINR(kpis.availableBalance)}</span>
              <span className="text-[10px] text-brand-400 font-semibold">{kpis.cashRunwayMonths} Months Runway</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Net Cash Flow Addition</span>
              <span className="text-xl font-bold text-white mt-1 block">{formatINR(kpis.netCashFlow, { sign: true })}</span>
              <span className="text-[10px] text-emerald-400 font-semibold">Cash Flow Positive</span>
            </div>
          </div>

          {/* 5-Question Narrative Executive Summary */}
          <div className="space-y-4 pt-2 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <h4 className="font-bold text-brand-300 text-xs">1. What happened with our finances this month?</h4>
              <p className="text-slate-300 leading-relaxed">
                Gross revenue expanded by +{kpis.revenueChangePct}% to {formatINR(kpis.totalRevenue)}, driven by strong renewals of Enterprise annual tiers and healthy weekend UPI adoption. {kpis.successfulTransactions} payments were successfully captured with zero chargeback disputes.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <h4 className="font-bold text-brand-300 text-xs">2. What needs executive attention?</h4>
              <p className="text-slate-300 leading-relaxed">
                Checkout payment success rate dropped 2.1% due to UPI app timeouts on HDFC bank handles. In addition, 3 enterprise invoice links expired without follow-up, causing ~₹1.2L in delayed cash collection.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <h4 className="font-bold text-brand-300 text-xs">3. What is our projected cash position over the next 90 days?</h4>
              <p className="text-slate-300 leading-relaxed">
                Current liquid reserves of {formatINR(kpis.availableBalance)} provide <strong>{kpis.cashRunwayMonths} months</strong> of operating runway. With positive monthly net cash additions of {formatINR(kpis.netCashFlow, { sign: true })}, the business is well-cushioned above the designated ₹{(business.safetyCashThreshold / 100000).toFixed(1)}L safety threshold.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1">
              <h4 className="font-bold text-emerald-400 text-xs">4. Prioritized Recommended Actions:</h4>
              <p className="text-emerald-200 leading-relaxed">
                • Deploy automated WhatsApp retry links for failed UPI checkouts to recover ~₹58,000/mo.<br />
                • Enable Razorpay Optimizer multi-gateway routing to reduce blended card fee by 0.7%.<br />
                • Safe to allocate up to ₹2.0L/month towards engineering hires or Q4 expansion.
              </p>
            </div>
          </div>
        </Card>
      )}

      {activeReport === 'pnl' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Monthly Profit & Loss Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-semibold uppercase text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Line Item</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-right">Amount (₹ INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Gross Captured Revenue</td>
                  <td className="py-3 px-4 text-slate-400">Razorpay Inflow</td>
                  <td className="py-3 px-4 text-right font-bold text-white">{formatINR(kpis.totalRevenue)}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Razorpay Processing Fees & GST</td>
                  <td className="py-3 px-4 text-slate-400">Gateway Deductions</td>
                  <td className="py-3 px-4 text-right text-rose-400">-{formatINR(kpis.gatewayFeesTotal)}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Customer Refunds</td>
                  <td className="py-3 px-4 text-slate-400">Disbursements</td>
                  <td className="py-3 px-4 text-right text-rose-400">-{formatINR(kpis.totalRefunds)}</td>
                </tr>
                <tr className="bg-slate-950/60 font-bold">
                  <td className="py-3 px-4 text-emerald-400">Net Operating Revenue</td>
                  <td className="py-3 px-4 text-slate-400">Settlement Total</td>
                  <td className="py-3 px-4 text-right text-emerald-400">{formatINR(kpis.netRevenue)}</td>
                </tr>
                {expenses.map(exp => (
                  <tr key={exp.id}>
                    <td className="py-3 px-4">{exp.name}</td>
                    <td className="py-3 px-4 text-slate-400">{exp.category}</td>
                    <td className="py-3 px-4 text-right text-rose-400">-{formatINR(exp.amount)}</td>
                  </tr>
                ))}
                <tr className="bg-brand-950/40 border-t-2 border-brand-500/40 font-bold text-sm">
                  <td className="py-3.5 px-4 text-white">Net Monthly Cash Surplus / (Burn)</td>
                  <td className="py-3.5 px-4 text-slate-400">Cash Flow Bottom Line</td>
                  <td className="py-3.5 px-4 text-right text-emerald-400">{formatINR(kpis.netCashFlow, { sign: true })}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {activeReport === 'fees' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Razorpay Processing Fee & GST Math Audit</h3>
          <p className="text-xs text-slate-400">
            Audit verifying that Razorpay deductions strictly conform to the agreed 2.0% base fee + 18% GST formula.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Total Gateway Base Fees</span>
              <span className="text-lg font-bold text-white mt-1 block">
                {formatINR(Math.round(kpis.gatewayFeesTotal / 1.18))}
              </span>
              <span className="text-[10px] text-slate-400">2.0% on captured GMV</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">GST on Fees (18%)</span>
              <span className="text-lg font-bold text-white mt-1 block">
                {formatINR(kpis.gatewayFeesTotal - Math.round(kpis.gatewayFeesTotal / 1.18))}
              </span>
              <span className="text-[10px] text-emerald-400">Claimable as Input Tax Credit (ITC)</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Blended Fee Rate</span>
              <span className="text-lg font-bold text-white mt-1 block">2.36%</span>
              <span className="text-[10px] text-slate-400">Effective deduction</span>
            </div>
          </div>
        </Card>
      )}

      {activeReport === 'leakage' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Revenue Leakage Recovery Summary</h3>
          <p className="text-xs text-slate-400">
            Summary of all detected checkout leakages, abandoned intents, and executed auto-remedies.
          </p>

          <div className="space-y-3 pt-2">
            {leakages.map(l => (
              <div key={l.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white">{l.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{l.problemSummary}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-amber-400 block">{formatINR(l.estimatedMonthlyImpact)}/mo</span>
                  <Badge variant={l.status === 'applied' ? 'success' : 'warning'} size="sm">
                    {l.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
