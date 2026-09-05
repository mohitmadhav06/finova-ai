export type TransactionStatus = 'captured' | 'failed' | 'refunded' | 'partially_refunded' | 'authorized' | 'disputed';
export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet' | 'emi';
export type SettlementStatus = 'settled' | 'pending' | 'on_hold' | 'failed';

export interface RazorpayFeeBreakdown {
  baseFee: number; // Razorpay gateway fee (e.g. 2%)
  gst: number; // 18% GST on fee
  totalDeduction: number;
  netSettlement: number;
}

export interface Transaction {
  id: string; // e.g. pay_N7x8192a
  orderId?: string; // order_9281a
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  amount: number; // in INR ₹
  currency: 'INR';
  status: TransactionStatus;
  paymentMethod: PaymentMethod;
  methodDetails?: {
    cardNetwork?: 'Visa' | 'MasterCard' | 'RuPay' | 'Amex';
    cardLast4?: string;
    upiVpa?: string;
    bankName?: string;
    walletProvider?: string;
  };
  createdAt: string; // ISO string
  capturedAt?: string;
  failureReason?: string;
  failureCode?: string;
  feeBreakdown: RazorpayFeeBreakdown;
  settlementStatus: SettlementStatus;
  settlementDate?: string;
  settlementUtr?: string;
  refundAmount?: number;
  refunds?: RefundRecord[];
  aiExplanation?: string;
  notes?: Record<string, string>;
}

export interface RefundRecord {
  id: string; // rfnd_8192a
  paymentId: string;
  amount: number;
  status: 'processed' | 'pending' | 'failed';
  reason: 'customer_request' | 'fraudulent' | 'duplicate' | 'order_cancelled' | 'service_deficiency';
  createdAt: string;
  processedAt?: string;
  speed: 'normal' | 'instant';
  notes?: string;
}

export interface PaymentLink {
  id: string; // plink_8281a
  title: string;
  amount: number;
  currency: 'INR';
  status: 'paid' | 'expired' | 'active' | 'cancelled';
  shortUrl: string;
  customerEmail?: string;
  customerPhone?: string;
  createdAt: string;
  expiresAt?: string;
  paidAt?: string;
}

export interface ExpenseItem {
  id: string;
  category: 'Salaries' | 'Rent & Office' | 'Cloud & SaaS' | 'Marketing & Ads' | 'Logistics' | 'Taxes & Compliance' | 'Contractors' | 'Other';
  name: string;
  amount: number; // monthly
  frequency: 'monthly' | 'quarterly' | 'annual' | 'one_time';
  dueDateDay: number; // 1-31
  isAutoDeducted: boolean;
}

export interface CashFlowDataPoint {
  date: string; // YYYY-MM-DD
  inflow: number; // Payments captured
  outflow: number; // Expenses + Refunds + Gateway Fees
  net: number; // inflow - outflow
  endingCash: number;
  isProjected?: boolean;
  confidenceLow?: number;
  confidenceHigh?: number;
}

export interface FinancialSummaryKPIs {
  totalRevenue: number;
  revenueChangePct: number;
  netRevenue: number;
  netRevenueChangePct: number;
  successfulTransactions: number;
  failedTransactions: number;
  paymentSuccessRate: number;
  totalRefunds: number;
  refundRate: number;
  refundRateChangePct: number;
  availableBalance: number;
  pendingSettlements: number;
  expectedInflow7d: number;
  monthlyOperatingExpenses: number;
  netCashFlow: number;
  cashRunwayMonths: number;
  averageOrderValue: number;
  gatewayFeesTotal: number;
}

export type TimeRangeOption = '7d' | '30d' | '90d' | '12m' | 'custom';
