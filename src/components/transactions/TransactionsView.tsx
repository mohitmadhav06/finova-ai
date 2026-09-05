import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Download,
  ReceiptText,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  ChevronRight,
  CornerDownRight,
  ShieldCheck,
  RefreshCcw,
  CreditCard,
  Building,
  Smartphone
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { Card, Button, Badge } from '../shared/Card';
import { Drawer } from '../shared/Drawer';
import { Transaction, TransactionStatus, PaymentMethod } from '../../types/finance';
import { formatINR } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { exportTransactionsToCSV } from '../../utils/export';

export const TransactionsView: React.FC = () => {
  const { transactions } = useFinance();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [tab, setTab] = useState<'all' | 'refunds' | 'failures'>('all');

  // Filter logic
  const filtered = useMemo(() => {
    return transactions.filter(tx => {
      // Tab filter
      if (tab === 'refunds' && tx.status !== 'refunded' && tx.status !== 'partially_refunded') return false;
      if (tab === 'failures' && tx.status !== 'failed') return false;

      // Status dropdown
      if (statusFilter !== 'all' && tx.status !== statusFilter) return false;

      // Method dropdown
      if (methodFilter !== 'all' && tx.paymentMethod !== methodFilter) return false;

      // Search query
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchesName = tx.customerName.toLowerCase().includes(q);
        const matchesEmail = tx.customerEmail.toLowerCase().includes(q);
        const matchesId = tx.id.toLowerCase().includes(q);
        const matchesAmount = String(tx.amount).includes(q);
        if (!matchesName && !matchesEmail && !matchesId && !matchesAmount) return false;
      }

      return true;
    });
  }, [transactions, tab, statusFilter, methodFilter, search]);

  const handleExportCSV = () => {
    exportTransactionsToCSV(filtered, `finova-transactions-${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <ReceiptText className="w-5 h-5 text-brand-400" />
            <span>Transactions & Payment Ledger</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time Razorpay transaction log with automated fee auditing and AI causality explanations.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button size="sm" variant="secondary" onClick={handleExportCSV}>
            <Download className="w-3.5 h-3.5 mr-1.5" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* Main Table Card */}
      <Card className="p-0 overflow-hidden">
        {/* Filter bar */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/60 flex flex-wrap items-center justify-between gap-3">
          {/* Sub tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            <button
              onClick={() => setTab('all')}
              className={`px-3 py-1 rounded-md font-medium transition-all ${
                tab === 'all' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({transactions.length})
            </button>
            <button
              onClick={() => setTab('refunds')}
              className={`px-3 py-1 rounded-md font-medium transition-all ${
                tab === 'refunds' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Refunds ({transactions.filter(t => t.status === 'refunded').length})
            </button>
            <button
              onClick={() => setTab('failures')}
              className={`px-3 py-1 rounded-md font-medium transition-all ${
                tab === 'failures' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Failed Drops ({transactions.filter(t => t.status === 'failed').length})
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search name, pay_id..."
                className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 text-xs w-48 focus:outline-none focus:border-brand-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Statuses</option>
              <option value="captured">Captured</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>

            <select
              value={methodFilter}
              onChange={e => setMethodFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Payment Methods</option>
              <option value="upi">UPI</option>
              <option value="card">Cards (Visa/MC)</option>
              <option value="netbanking">NetBanking</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Transaction / Customer</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Gross Amount</th>
                <th className="py-3 px-4">Fee + GST</th>
                <th className="py-3 px-4">Net Settlement</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.map(tx => {
                const isCaptured = tx.status === 'captured';
                const isFailed = tx.status === 'failed';
                const isRefunded = tx.status === 'refunded';

                return (
                  <tr
                    key={tx.id}
                    onClick={() => setSelectedTx(tx)}
                    className="hover:bg-slate-800/40 cursor-pointer transition-colors group"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-white group-hover:text-brand-300 transition-colors">
                        {tx.customerName}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {tx.id}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 font-mono uppercase text-[11px] text-slate-300 px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                        {tx.paymentMethod === 'upi' ? (
                          <Smartphone className="w-3 h-3 text-brand-400" />
                        ) : tx.paymentMethod === 'card' ? (
                          <CreditCard className="w-3 h-3 text-indigo-400" />
                        ) : (
                          <Building className="w-3 h-3 text-emerald-400" />
                        )}
                        {tx.paymentMethod}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-white">
                      {formatINR(tx.amount)}
                    </td>

                    <td className="py-3.5 px-4 text-slate-400">
                      {isCaptured ? (
                        <span>-₹{tx.feeBreakdown.totalDeduction}</span>
                      ) : (
                        <span>—</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-200">
                      {isCaptured ? (
                        <span className="text-emerald-400">
                          {formatINR(tx.feeBreakdown.netSettlement)}
                        </span>
                      ) : (
                        <span className="text-slate-500">₹0</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge
                        variant={isCaptured ? 'success' : isRefunded ? 'warning' : 'danger'}
                        size="sm"
                        dot={isCaptured}
                      >
                        {tx.status}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4 text-slate-400">
                      {formatDate(tx.createdAt, 'short')}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors inline" />
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400 text-xs">
                    No transactions found matching the applied filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Transaction Detail Drawer with AI Causality */}
      <Drawer
        isOpen={!!selectedTx}
        onClose={() => setSelectedTx(null)}
        title={selectedTx ? `Transaction: ${selectedTx.id}` : 'Transaction Details'}
        subtitle={selectedTx ? `Captured for ${selectedTx.customerName}` : ''}
        width="lg"
      >
        {selectedTx && (
          <div className="space-y-5 text-xs text-slate-300">
            {/* Finova AI Causality Explanation Box */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-brand-950 via-slate-900 to-indigo-950/50 border border-brand-500/30">
              <div className="flex items-center gap-2 mb-1.5 text-brand-300 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-brand-400" />
                <span>FINOVA AI Causality Explanation</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {selectedTx.aiExplanation ||
                  `This payment of ${formatINR(selectedTx.amount)} was processed via ${selectedTx.paymentMethod.toUpperCase()}. Razorpay applied ₹${selectedTx.feeBreakdown.baseFee} gateway fee + ₹${selectedTx.feeBreakdown.gst} GST. Net ₹${selectedTx.feeBreakdown.netSettlement.toLocaleString('en-IN')} is scheduled for bank payout.`}
              </p>
            </div>

            {/* Payment & Customer Breakdown */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Customer Name</span>
                <span className="font-semibold text-white">{selectedTx.customerName}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Customer Email</span>
                <span className="font-mono text-slate-300">{selectedTx.customerEmail}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Order Reference</span>
                <span className="font-mono text-slate-300">{selectedTx.orderId || 'Direct Pay'}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Created Timestamp</span>
                <span className="text-slate-300">{formatDate(selectedTx.createdAt, 'full')}</span>
              </div>
            </div>

            {/* Fee & Tax Breakdown Table */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h4 className="font-bold text-white mb-3 text-xs">Razorpay Settlement Math Audit</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Gross Captured Amount:</span>
                  <span className="font-bold text-white">{formatINR(selectedTx.amount)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Base Gateway Fee (2.0%):</span>
                  <span className="text-rose-400">-₹{selectedTx.feeBreakdown.baseFee.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>GST on Processing Fee (18%):</span>
                  <span className="text-rose-400">-₹{selectedTx.feeBreakdown.gst.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between font-bold text-sm">
                  <span className="text-white">Net Credit to Bank Account:</span>
                  <span className="text-emerald-400">{formatINR(selectedTx.feeBreakdown.netSettlement)}</span>
                </div>
              </div>
            </div>

            {/* Settlement Status & UTR */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Settlement Status</span>
                <span className={`font-semibold capitalize ${
                  selectedTx.settlementStatus === 'settled' ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  {selectedTx.settlementStatus} {selectedTx.settlementDate && `(on ${selectedTx.settlementDate})`}
                </span>
                {selectedTx.settlementUtr && (
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                    UTR: {selectedTx.settlementUtr}
                  </div>
                )}
              </div>
              <Badge variant={selectedTx.settlementStatus === 'settled' ? 'success' : 'warning'}>
                T+2 Bank Settlement
              </Badge>
            </div>

            {/* Failure Reason if Failed */}
            {selectedTx.status === 'failed' && (
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30">
                <span className="text-xs font-bold text-rose-400 block mb-1">Failure Code: {selectedTx.failureCode}</span>
                <p className="text-slate-300 text-xs">{selectedTx.failureReason}</p>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
};
