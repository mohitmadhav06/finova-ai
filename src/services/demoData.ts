import { Transaction, RefundRecord, ExpenseItem, CashFlowDataPoint, FinancialSummaryKPIs } from '../types/finance';
import { RiskAlert, LeakageItem } from '../types/intelligence';
import { BusinessProfile } from '../types/auth';

export const INITIAL_BUSINESS_PROFILE: BusinessProfile = {
  id: 'biz_finova_india',
  name: 'NexusFlow Technologies Pvt Ltd',
  industry: 'SaaS / B2B Software',
  businessModel: 'Subscription (MRR)',
  monthlyRevenueRange: '₹20L - ₹50L',
  primaryCurrency: 'INR',
  country: 'India',
  employeeCount: 14,
  fixedMonthlyExpense: 850000, // ₹8.5L (Rent + Salaries)
  variableMonthlyExpense: 320000, // ₹3.2L (AWS, Ads, Tools)
  safetyCashThreshold: 1200000, // ₹12L safety cash
};

export const INITIAL_EXPENSES: ExpenseItem[] = [
  { id: 'exp_1', category: 'Salaries', name: 'Engineering & Product Payroll', amount: 550000, frequency: 'monthly', dueDateDay: 1, isAutoDeducted: true },
  { id: 'exp_2', category: 'Salaries', name: 'Sales & Support Team Payroll', amount: 200000, frequency: 'monthly', dueDateDay: 1, isAutoDeducted: true },
  { id: 'exp_3', category: 'Rent & Office', name: 'Bengaluru HSR Hub Co-working', amount: 100000, frequency: 'monthly', dueDateDay: 5, isAutoDeducted: true },
  { id: 'exp_4', category: 'Cloud & SaaS', name: 'AWS Cloud Infrastructure', amount: 145000, frequency: 'monthly', dueDateDay: 15, isAutoDeducted: true },
  { id: 'exp_5', category: 'Cloud & SaaS', name: 'HubSpot & Retool Subscriptions', amount: 45000, frequency: 'monthly', dueDateDay: 10, isAutoDeducted: true },
  { id: 'exp_6', category: 'Marketing & Ads', name: 'Google Search & LinkedIn Ads', amount: 120000, frequency: 'monthly', dueDateDay: 20, isAutoDeducted: false },
  { id: 'exp_7', category: 'Taxes & Compliance', name: 'GST & TDS Monthly Provision', amount: 80000, frequency: 'monthly', dueDateDay: 20, isAutoDeducted: true },
];

export function generateInitialTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const customerPool = [
    { name: 'Arjun Mehta', email: 'arjun@zenithlogistics.in', phone: '+91 98201 44521' },
    { name: 'Priya Sundaram', email: 'priya@cloudcraft.io', phone: '+91 99401 88320' },
    { name: 'Rohan Sharma', email: 'rohan.sharma@payvibe.co', phone: '+91 97112 00412' },
    { name: 'Ananya Verma', email: 'ananya@scaleupbrands.in', phone: '+91 98840 12398' },
    { name: 'Vikram Joshi', email: 'v.joshi@hyderabadtech.com', phone: '+91 94401 55678' },
    { name: 'Sneha Patel', email: 'sneha.patel@gujaratretail.in', phone: '+91 98250 99411' },
    { name: 'Aditya Roy', email: 'aditya@bengalurulabs.ai', phone: '+91 96110 33490' },
    { name: 'Kavita Deshmukh', email: 'kavita@puneventures.in', phone: '+91 98220 77123' },
    { name: 'Deepak Singhania', email: 'deepak@delhicapital.org', phone: '+91 98100 22345' },
    { name: 'Pooja Iyer', email: 'pooja@chennaianalytics.com', phone: '+91 98400 66789' },
    { name: 'Rahul Chawla', email: 'rahul@gurgaonsolutions.com', phone: '+91 99100 44556' },
    { name: 'Tanvi Nair', email: 'tanvi@kochidigital.io', phone: '+91 97450 11223' },
    { name: 'Manish Agarwal', email: 'manish@kolkatasystems.in', phone: '+91 98300 88990' },
    { name: 'Meera Rao', email: 'meera.rao@mangalorefin.com', phone: '+91 94800 33445' },
    { name: 'Siddharth Nair', email: 'sid@keralasaas.com', phone: '+91 97470 55667' },
  ];

  const now = new Date();
  
  // Generate 90 transactions over past 30 days
  for (let i = 0; i < 90; i++) {
    const daysAgo = Math.floor(i / 3);
    const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000 - Math.random() * 8 * 3600 * 1000);
    const customer = customerPool[i % customerPool.length];
    
    // Amount ranges: ₹4,999 (Starter), ₹14,999 (Pro), ₹34,999 (Enterprise), ₹89,999 (Annual)
    const amounts = [4999, 14999, 14999, 24999, 34999, 34999, 49999, 89999];
    const amount = amounts[Math.floor(Math.random() * amounts.length)];
    
    const baseFee = Math.round(amount * 0.02); // 2% Razorpay fee
    const gst = Math.round(baseFee * 0.18); // 18% GST
    const totalDeduction = baseFee + gst;
    const netSettlement = amount - totalDeduction;

    const methodRand = Math.random();
    let paymentMethod: 'upi' | 'card' | 'netbanking' | 'wallet' = 'upi';
    let methodDetails: any = { upiVpa: `${customer.email.split('@')[0]}@okhdfcbank` };

    if (methodRand > 0.6) {
      paymentMethod = 'card';
      methodDetails = {
        cardNetwork: Math.random() > 0.5 ? 'Visa' : 'MasterCard',
        cardLast4: String(1000 + Math.floor(Math.random() * 9000)),
      };
    } else if (methodRand > 0.45) {
      paymentMethod = 'netbanking';
      methodDetails = { bankName: Math.random() > 0.5 ? 'HDFC Bank' : 'ICICI Bank' };
    }

    // Status distribution: 85% captured, 9% failed, 4% refunded, 2% partially refunded
    let status: any = 'captured';
    let failureReason: string | undefined = undefined;
    let failureCode: string | undefined = undefined;
    let refundAmount: number | undefined = undefined;
    let refunds: RefundRecord[] | undefined = undefined;
    let aiExplanation: string | undefined = undefined;

    if (i % 11 === 0 && i !== 0) {
      status = 'failed';
      failureCode = paymentMethod === 'upi' ? 'BAD_REQUEST_UPI_TIMEOUT' : 'BANK_SERVER_UNAVAILABLE';
      failureReason = paymentMethod === 'upi' ? 'Customer UPI App timed out after 5 minutes.' : 'Issuer bank gateway timeout during 3D secure authentication.';
      aiExplanation = `Transaction failed due to ${paymentMethod.toUpperCase()} upstream response timeout. This is common during peak bank maintenance hours.`;
    } else if (i % 22 === 0 && i !== 0) {
      status = 'refunded';
      refundAmount = amount;
      refunds = [{
        id: `rfnd_${Math.random().toString(36).substring(2, 9)}`,
        paymentId: `pay_${Math.random().toString(36).substring(2, 10)}`,
        amount: amount,
        status: 'processed',
        reason: 'customer_request',
        createdAt: new Date(date.getTime() + 86400000).toISOString(),
        speed: 'normal',
        notes: 'Customer downgraded plan within 7-day money-back guarantee period.'
      }];
      aiExplanation = `Full refund of ₹${amount} was executed per the 7-day SaaS refund policy. Razorpay fees of ₹${totalDeduction} were adjusted.`;
    } else {
      aiExplanation = `Payment successfully captured via ${paymentMethod.toUpperCase()}. Net settlement of ₹${netSettlement.toLocaleString('en-IN')} (deducting ₹${baseFee} Razorpay fee + ₹${gst} GST) was credited on T+2 cycle.`;
    }

    const txId = `pay_${Math.random().toString(36).substring(2, 11)}`;

    transactions.push({
      id: txId,
      orderId: `order_${Math.random().toString(36).substring(2, 9)}`,
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      amount,
      currency: 'INR',
      status,
      paymentMethod,
      methodDetails,
      createdAt: date.toISOString(),
      capturedAt: status === 'captured' ? date.toISOString() : undefined,
      failureReason,
      failureCode,
      feeBreakdown: {
        baseFee,
        gst,
        totalDeduction,
        netSettlement,
      },
      settlementStatus: status === 'captured' ? (daysAgo > 2 ? 'settled' : 'pending') : 'failed',
      settlementDate: status === 'captured' && daysAgo > 2 ? new Date(date.getTime() + 2 * 86400000).toISOString().split('T')[0] : undefined,
      settlementUtr: status === 'captured' && daysAgo > 2 ? `UTR${Math.random().toString(36).substring(2, 12).toUpperCase()}` : undefined,
      refundAmount,
      refunds,
      aiExplanation,
    });
  }

  // Sort descending by date
  return transactions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function generateCashFlowData(transactions: Transaction[], expenses: ExpenseItem[]): CashFlowDataPoint[] {
  const points: CashFlowDataPoint[] = [];
  const now = new Date();
  const totalMonthlyExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const dailyExpenseAvg = Math.round(totalMonthlyExpenses / 30);

  // Seeded pseudo-random for reproducibility (no Math.random — deterministic)
  const seed = (n: number) => {
    const x = Math.sin(n + 1) * 10000;
    return x - Math.floor(x);
  };

  // ─── Phase definitions (days ago → inflow multiplier + base) ───────────────
  // Days 90-60 ago: Early steady growth, moderate inflow, stable outflow
  // Days 60-30 ago: Refund spike + slower growth (visible dip in outflow spike)
  // Days 30-7  ago: Strong recovery, revenue jump, enterprise renewals
  // Days 7-0   ago: Recent normalisation, high but stable

  const getDayInflow = (daysAgo: number, dayOfWeek: number, idx: number): number => {
    const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.55 : 1.0;
    const s = seed(idx);

    if (daysAgo >= 60) {
      // Phase 1: steady early growth ₹60k–₹110k/day with gentle uptrend
      const base = 65000 + (90 - daysAgo) * 800;
      return Math.round((base + s * 30000) * weekendFactor);
    } else if (daysAgo >= 30) {
      // Phase 2: refund dip period — lower inflow ₹45k–₹85k, high variance
      const base = 50000 + s * 35000;
      const dipFactor = 0.72 + seed(idx * 3) * 0.25; // deeper troughs
      return Math.round(base * dipFactor * weekendFactor);
    } else if (daysAgo >= 7) {
      // Phase 3: strong recovery — enterprise renewals push ₹90k–₹180k
      const base = 95000 + (30 - daysAgo) * 3200;
      return Math.round((base + s * 55000) * weekendFactor);
    } else {
      // Phase 4: last 7 days — high stable ₹120k–₹160k
      const base = 120000 + s * 40000;
      return Math.round(base * weekendFactor);
    }
  };

  const getDayOutflow = (daysAgo: number, idx: number): number => {
    const s = seed(idx * 7);
    if (daysAgo >= 60 && daysAgo < 75) {
      // Month-start salary spikes (days ~65-70 ago)
      return dailyExpenseAvg + Math.round(s * 18000);
    } else if (daysAgo >= 30 && daysAgo < 50) {
      // Refund spike period — extra refund outflows
      return dailyExpenseAvg + Math.round(s * 42000 + 15000);
    } else {
      return dailyExpenseAvg + Math.round(s * 12000);
    }
  };

  // ─── Generate 90 historical days ───────────────────────────────────────────
  // Start running balance 90 days ago (approx ₹18L — it grew to ₹24.5L now)
  let runningBalance = 1800000;

  for (let i = 89; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dateStr = d.toISOString().split('T')[0];
    const dayOfWeek = d.getDay();
    const idx = 89 - i;

    const inflow = getDayInflow(i, dayOfWeek, idx);
    const outflow = getDayOutflow(i, idx);
    const net = inflow - outflow;
    runningBalance += net;

    points.push({
      date: dateStr,
      inflow,
      outflow,
      net,
      endingCash: Math.max(0, runningBalance),
      isProjected: false,
    });
  }

  // ─── Future 30 days projection ──────────────────────────────────────────────
  const recentAvgInflow = Math.round(points.slice(-14).reduce((acc, p) => acc + p.inflow, 0) / 14);
  let projBalance = runningBalance;

  for (let i = 1; i <= 30; i++) {
    const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
    const dateStr = d.toISOString().split('T')[0];
    const dayOfWeek = d.getDay();
    const multiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.65 : 1.1;
    const projectedInflow = Math.round(recentAvgInflow * multiplier);
    const projectedOutflow = dailyExpenseAvg;
    const projectedNet = projectedInflow - projectedOutflow;
    projBalance += projectedNet;
    const variance = i * 28000;

    points.push({
      date: dateStr,
      inflow: projectedInflow,
      outflow: projectedOutflow,
      net: projectedNet,
      endingCash: projBalance,
      isProjected: true,
      confidenceLow: Math.max(0, projBalance - variance),
      confidenceHigh: projBalance + variance,
    });
  }

  return points;
}


export const INITIAL_RISK_ALERTS: RiskAlert[] = [
  {
    id: 'alt_001',
    title: 'Unusual Surge in UPI Checkout Dropouts',
    category: 'payment_failure',
    severity: 'high',
    description: 'UPI payment failures rose to 9.2% over the last 48 hours (baseline: 2.8%). HDFC and SBI VPA handles experiencing timeout bursts.',
    detectedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    estimatedImpact: 84000,
    status: 'active',
    evidence: [
      '14 UPI transactions aborted during bank 2FA step',
      'Average checkout abandonment time: 4m 12s',
      'Concentrated on Starter Plan ₹4,999 checkouts',
    ],
    aiAnalysis: {
      whatHappened: 'UPI payment failure rate tripled from 2.8% to 9.2% in 48 hours.',
      whyItHappened: 'Intermittent NPCI gateway latency on HDFC Bank UPI servers caused payment intent timeouts before user approval.',
      whatIsNext: 'Estimated ₹84,000 in monthly recurring revenue will be lost if customers give up and churn.',
      recommendedAction: 'Enable Razorpay Smart Router to auto-fallback failed UPI to alternative payment handles and dispatch instant WhatsApp checkout recovery links.',
    },
    suggestedPrompt: 'Why are UPI payments failing and what is the recovery plan?',
  },
  {
    id: 'alt_002',
    title: 'Settlement Buffer Holding ₹3.4L in Pending State',
    category: 'settlement_delay',
    severity: 'warning',
    description: '₹3,42,800 across 18 transactions is currently held in pending settlement status due to weekend bank clearing holidays.',
    detectedAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    estimatedImpact: 342800,
    status: 'active',
    evidence: [
      '18 transactions awaiting NEFT clearing cycle',
      'Next expected payout window: Tomorrow 11:30 AM',
      'Cash runway remains healthy at 4.2 months',
    ],
    aiAnalysis: {
      whatHappened: '₹3.42L in captured payments is queued for Razorpay bank settlement.',
      whyItHappened: 'Standard T+2 bank settlement cycle fell across 2nd Saturday bank holiday.',
      whatIsNext: 'Funds will automatically clear into Current Account by tomorrow 11:30 AM with zero penalty.',
      recommendedAction: 'No immediate action required. If liquidity is needed urgently for payroll on the 1st, switch to Razorpay Instant Settlements.',
    },
    suggestedPrompt: 'When will my pending settlements clear into my bank account?',
  },
  {
    id: 'alt_003',
    title: 'Quarterly Advance Tax Outflow Due in 18 Days',
    category: 'expense_surge',
    severity: 'info',
    description: 'Estimated ₹1,80,000 in Advance Corporate Tax is due for Q2 filing. Projected cash balance will easily cover this with ₹18L+ buffer.',
    detectedAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    estimatedImpact: 180000,
    status: 'active',
    evidence: [
      'Estimated Q2 profit buffer: ₹4.8 Lakhs',
      'Projected ending cash on tax date: ₹22.4 Lakhs',
    ],
    aiAnalysis: {
      whatHappened: 'Upcoming regulatory tax obligation on 15th.',
      whyItHappened: 'Scheduled statutory compliance cycle.',
      whatIsNext: 'Scheduled payout of ₹1.8L will occur; cash runway will adjust from 4.6 to 4.4 months.',
      recommendedAction: 'Mark calendar and verify TDS certificates from enterprise clients.',
    },
    suggestedPrompt: 'What is our tax liability and how does it affect our cash runway?',
  },
];

export const INITIAL_LEAKAGE_ITEMS: LeakageItem[] = [
  {
    id: 'leak_001',
    title: 'Unrecovered Failed UPI Checkouts',
    type: 'failed_payment_abandonment',
    estimatedMonthlyImpact: 84000,
    urgency: 'critical',
    problemSummary: '16 high-intent customers failed UPI checkout in the last 7 days and never re-attempted purchase.',
    rootCause: 'No automated abandoned checkout reminder or dynamic payment link dispatch is currently configured for failed transactions.',
    evidenceData: [
      { label: 'Failed Checkouts (7d)', value: '16 orders' },
      { label: 'Lost Cart Value', value: '₹84,000' },
      { label: 'Avg Customer Intent', value: 'High (Visited pricing 3x)' },
    ],
    proposedFix: {
      actionTitle: 'Deploy Automated WhatsApp Checkout Recovery Bot',
      actionDescription: 'Auto-trigger an instant WhatsApp message with a 1-click Razorpay payment link 10 minutes after a failed transaction with an optional 5% retry discount.',
      automatedCapability: true,
      technicalActionKey: 'ENABLE_WHATSAPP_CHECKOUT_RECOVERY',
      expectedRecoveryMonthly: 58000,
    },
    status: 'detected',
  },
  {
    id: 'leak_002',
    title: 'Expired Enterprise Payment Links',
    type: 'payment_link_expiration',
    estimatedMonthlyImpact: 120000,
    urgency: 'high',
    problemSummary: '3 enterprise custom payment links worth ₹1,20,000 expired without automated extension or reminder.',
    rootCause: 'Default link validity set to 48 hours, whereas B2B accounts approval cycles require 5 business days.',
    evidenceData: [
      { label: 'Expired Links', value: '3 links' },
      { label: 'Uncollected Pipeline', value: '₹1,20,000' },
      { label: 'Client Accounts', value: 'Zenith Logistics, Pune Ventures' },
    ],
    proposedFix: {
      actionTitle: 'Auto-Extend B2B Payment Link Expiry to 7 Days & Auto-Remind',
      actionDescription: 'Re-issue expired invoice links with fresh 7-day validity and schedule automated email notifications on Day 2 and Day 5.',
      automatedCapability: true,
      technicalActionKey: 'AUTO_EXTEND_B2B_LINKS',
      expectedRecoveryMonthly: 120000,
    },
    status: 'detected',
  },
  {
    id: 'leak_003',
    title: 'Suboptimal Gateway Routing on Amex / International Cards',
    type: 'gateway_routing_inefficiency',
    estimatedMonthlyImpact: 28000,
    urgency: 'medium',
    problemSummary: 'Higher 3% flat fee applied on premium cards due to standard routing rules.',
    rootCause: 'Direct corporate card routing rules not configured on Razorpay account.',
    evidenceData: [
      { label: 'Amex Transactions (30d)', value: '₹4.2 Lakhs' },
      { label: 'Extra Fee Incurred', value: '₹4,200 / month' },
    ],
    proposedFix: {
      actionTitle: 'Enable Razorpay Optimizer Dynamic Multi-Route Engine',
      actionDescription: 'Route high-ticket corporate cards via optimal interchange tiers to reduce blended gateway fee from 2.8% to 2.1%.',
      automatedCapability: true,
      technicalActionKey: 'OPTIMIZE_CARD_ROUTING',
      expectedRecoveryMonthly: 24000,
    },
    status: 'detected',
  },
];
