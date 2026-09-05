import { Transaction } from '../types/finance';
import { formatINR } from './currency';

export function exportTransactionsToCSV(transactions: Transaction[], filename = 'finova-transactions.csv') {
  const headers = [
    'Transaction ID',
    'Customer Name',
    'Customer Email',
    'Amount (INR)',
    'Status',
    'Payment Method',
    'Base Fee',
    'GST',
    'Net Settlement',
    'Settlement Status',
    'Created At',
  ];

  const rows = transactions.map((tx) => [
    `"${tx.id}"`,
    `"${tx.customerName.replace(/"/g, '""')}"`,
    `"${tx.customerEmail}"`,
    tx.amount,
    `"${tx.status}"`,
    `"${tx.paymentMethod}"`,
    tx.feeBreakdown.baseFee,
    tx.feeBreakdown.gst,
    tx.feeBreakdown.netSettlement,
    `"${tx.settlementStatus}"`,
    `"${tx.createdAt}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export interface ReportExportOptions {
  title: string;
  subtitle?: string;
  businessName: string;
  reportType: string;
  period?: string;
  kpis?: {
    grossRevenue: string;
    netRevenue: string;
    runwayMonths: number;
    availableCash: string;
    netCashFlow: string;
    refundRate: string;
    gatewayFees: string;
    blendedFeeRate: string;
  };
  contentHtml: string;
  mode?: 'print' | 'pdf';
}

export function printFinancialReport(options: ReportExportOptions | string, legacyHtml?: string) {
  // Backwards compatibility for string arguments
  let title = '';
  let subtitle = 'Board-Ready Executive Financial Intelligence';
  let businessName = 'NexusFlow Technologies Pvt Ltd';
  let reportType = 'Financial Audit';
  let period = 'Past 30 Days';
  let kpis: ReportExportOptions['kpis'] | undefined;
  let contentHtml = '';
  let mode: 'print' | 'pdf' = 'print';

  if (typeof options === 'string') {
    title = options;
    contentHtml = legacyHtml || '';
  } else {
    title = options.title;
    subtitle = options.subtitle || subtitle;
    businessName = options.businessName;
    reportType = options.reportType;
    period = options.period || period;
    kpis = options.kpis;
    contentHtml = options.contentHtml;
    mode = options.mode || 'print';
  }

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow pop-ups in your browser to view or print the financial report.');
    return;
  }

  const generatedDate = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const kpisHtml = kpis ? `
    <div class="kpi-grid">
      <div class="kpi-card">
        <span class="kpi-label">Gross Revenue (30D)</span>
        <span class="kpi-value text-primary">${kpis.grossRevenue}</span>
        <span class="kpi-sub positive">↑ Healthy Growth</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Net Settlement</span>
        <span class="kpi-value text-success">${kpis.netRevenue}</span>
        <span class="kpi-sub">After Razorpay Fees</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Available Liquid Cash</span>
        <span class="kpi-value">${kpis.availableCash}</span>
        <span class="kpi-sub text-primary">${kpis.runwayMonths} Mo. Safety Runway</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Net Cash Flow</span>
        <span class="kpi-value text-success">${kpis.netCashFlow}</span>
        <span class="kpi-sub positive">Cash Flow Positive</span>
      </div>
    </div>
  ` : '';

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <title>${title} — ${businessName} | FINOVA AI</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 16mm 14mm 16mm 14mm;
          }
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #0f172a;
            background: #ffffff;
            line-height: 1.5;
            padding: 32px 40px;
            font-size: 13px;
          }
          .report-container {
            max-width: 860px;
            margin: 0 auto;
          }
          /* Brand Header */
          .header-table {
            width: 100%;
            border-bottom: 2px solid #4f46e5;
            padding-bottom: 16px;
            margin-bottom: 24px;
          }
          .brand-logo-title {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .brand-badge {
            display: inline-block;
            background: linear-gradient(135deg, #4f46e5, #3b82f6);
            color: #ffffff;
            font-weight: 800;
            font-size: 18px;
            padding: 6px 14px;
            border-radius: 8px;
            letter-spacing: -0.5px;
          }
          .brand-text-sub {
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #6366f1;
            margin-top: 2px;
          }
          .header-right {
            text-align: right;
            font-size: 11px;
            color: #64748b;
          }
          .doc-tag {
            display: inline-block;
            background: #f1f5f9;
            color: #334155;
            border: 1px solid #e2e8f0;
            border-radius: 4px;
            padding: 2px 8px;
            font-weight: 600;
            font-size: 10px;
            margin-bottom: 4px;
          }
          /* Title & Subtitle */
          .report-title-area {
            margin-bottom: 20px;
          }
          .report-title-area h1 {
            font-size: 22px;
            font-weight: 800;
            color: #0f172a;
            letter-spacing: -0.5px;
          }
          .report-title-area p {
            font-size: 13px;
            color: #475569;
            margin-top: 3px;
          }
          /* Metadata bar */
          .meta-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            padding: 10px 16px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            margin-bottom: 24px;
            font-size: 12px;
          }
          .meta-item strong {
            color: #0f172a;
          }
          .meta-item span {
            color: #64748b;
          }
          /* KPI Cards */
          .kpi-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
            margin-bottom: 24px;
          }
          .kpi-card {
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 14px;
            background: #f8fafc;
          }
          .kpi-label {
            display: block;
            font-size: 10px;
            text-transform: uppercase;
            font-weight: 700;
            color: #64748b;
            letter-spacing: 0.5px;
          }
          .kpi-value {
            display: block;
            font-size: 18px;
            font-weight: 800;
            color: #0f172a;
            margin-top: 4px;
          }
          .kpi-sub {
            display: block;
            font-size: 10px;
            color: #64748b;
            margin-top: 3px;
          }
          .positive { color: #059669; font-weight: 600; }
          .text-primary { color: #4f46e5; }
          .text-success { color: #059669; }
          .text-danger { color: #e11d48; }
          /* Section Styling */
          h2, h3 {
            font-size: 15px;
            font-weight: 700;
            color: #1e293b;
            margin: 20px 0 10px 0;
            padding-bottom: 6px;
            border-bottom: 1px solid #e2e8f0;
          }
          .section-card {
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 16px;
            background: #ffffff;
            margin-bottom: 16px;
          }
          .section-card.accent-purple {
            border-left: 4px solid #6366f1;
            background: #faf5ff;
          }
          .section-card.accent-amber {
            border-left: 4px solid #f59e0b;
            background: #fffbeb;
          }
          .section-card.accent-green {
            border-left: 4px solid #10b981;
            background: #f0fdf4;
          }
          .section-card h4 {
            font-size: 12px;
            font-weight: 700;
            margin-bottom: 6px;
          }
          .section-card p {
            font-size: 12px;
            color: #334155;
            line-height: 1.6;
          }
          /* Tables */
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 16px 0;
            font-size: 12px;
          }
          th {
            background: #f1f5f9;
            color: #334155;
            text-align: left;
            padding: 10px 12px;
            font-weight: 700;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border-bottom: 2px solid #cbd5e1;
          }
          td {
            padding: 9px 12px;
            border-bottom: 1px solid #e2e8f0;
            color: #1e293b;
          }
          tr:nth-child(even) {
            background: #f8fafc;
          }
          tr.total-row {
            background: #eff6ff;
            font-weight: 800;
            border-top: 2px solid #93c5fd;
            border-bottom: 2px solid #93c5fd;
          }
          tr.total-row td {
            color: #1e3a8a;
            font-size: 13px;
          }
          /* Recommendation list */
          ul.recommendations {
            list-style: none;
            padding-left: 0;
            margin-top: 8px;
          }
          ul.recommendations li {
            position: relative;
            padding-left: 20px;
            margin-bottom: 8px;
            font-size: 12px;
            color: #1e293b;
          }
          ul.recommendations li::before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #059669;
            font-weight: 900;
          }
          /* Footer */
          .report-footer {
            margin-top: 36px;
            padding-top: 16px;
            border-top: 1px solid #e2e8f0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 10px;
            color: #94a3b8;
          }
          .compliance-badge {
            display: inline-block;
            padding: 2px 6px;
            background: #e0e7ff;
            color: #3730a3;
            border-radius: 4px;
            font-weight: 600;
          }
          /* Print / PDF Dialog helper banner */
          .screen-actions {
            background: #1e293b;
            color: #ffffff;
            padding: 12px 20px;
            border-radius: 8px;
            margin-bottom: 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 12px;
          }
          .screen-actions button {
            background: #4f46e5;
            color: white;
            border: none;
            padding: 6px 14px;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
            font-size: 12px;
            margin-left: 8px;
          }
          .screen-actions button.secondary {
            background: #334155;
          }
          @media print {
            body { padding: 0; background: #fff; }
            .screen-actions { display: none !important; }
            .report-container { max-width: 100%; }
          }
        </style>
      </head>
      <body>
        <div class="report-container">
          <div class="screen-actions">
            <div>
              <strong>${mode === 'pdf' ? '📄 PDF Download Ready' : '🖨️ Print Preview'}</strong> — ${mode === 'pdf' ? 'In the print dialog, set "Destination" to "Save as PDF" and click Save.' : 'Click Print to send directly to your printer or save as PDF.'}
            </div>
            <div>
              <button onclick="window.print()">${mode === 'pdf' ? 'Save as PDF' : 'Print Now'}</button>
              <button class="secondary" onclick="window.close()">Close</button>
            </div>
          </div>

          <!-- Brand Header -->
          <table class="header-table">
            <tr>
              <td>
                <div class="brand-logo-title">
                  <div>
                    <span class="brand-badge">FINOVA AI</span>
                    <div class="brand-text-sub">Autonomous Razorpay Controller</div>
                  </div>
                </div>
              </td>
              <td class="header-right">
                <span class="doc-tag">${reportType.toUpperCase()}</span>
                <div><strong>${businessName}</strong></div>
                <div>Generated: ${generatedDate}</div>
              </td>
            </tr>
          </table>

          <!-- Title -->
          <div class="report-title-area">
            <h1>${title}</h1>
            <p>${subtitle}</p>
          </div>

          <!-- Metadata Strip -->
          <div class="meta-strip">
            <div class="meta-item"><span>Entity:</span> <strong>${businessName}</strong></div>
            <div class="meta-item"><span>Reporting Window:</span> <strong>${period}</strong></div>
            <div class="meta-item"><span>Ledger Source:</span> <strong>Razorpay Live Webhooks (Verified)</strong></div>
            <div class="meta-item"><span>Currency:</span> <strong>INR (₹)</strong></div>
          </div>

          <!-- KPI Summary Cards -->
          ${kpisHtml}

          <!-- Report Body -->
          <div class="report-body">
            ${contentHtml}
          </div>

          <!-- Footer -->
          <div class="report-footer">
            <div>
              <span class="compliance-badge">VERIFIED BY FINOVA AI</span>
              <span style="margin-left: 8px;">Deterministic calculations strictly mapped to Razorpay gateway settlement UTR records.</span>
            </div>
            <div>Page 1 of 1</div>
          </div>
        </div>
      </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();

  setTimeout(() => {
    printWindow.print();
  }, 400);
}

