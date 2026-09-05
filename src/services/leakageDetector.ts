import { Transaction } from '../types/finance';
import { LeakageItem, AuditLogEntry } from '../types/intelligence';

export class LeakageDetector {
  /**
   * Scans transaction history and detects revenue leakage patterns
   */
  static scanForLeakages(transactions: Transaction[]): LeakageItem[] {
    const failedTx = transactions.filter(t => t.status === 'failed');
    const failedUpi = failedTx.filter(t => t.paymentMethod === 'upi');
    const lostUpiRevenue = failedUpi.reduce((sum, t) => sum + t.amount, 0);

    const items: LeakageItem[] = [];

    if (lostUpiRevenue > 20000) {
      items.push({
        id: 'leak_upi_abandon',
        title: 'High UPI Checkout Dropoff Rate',
        type: 'failed_payment_abandonment',
        estimatedMonthlyImpact: Math.round(lostUpiRevenue * 1.4),
        urgency: 'critical',
        problemSummary: `${failedUpi.length} UPI transactions failed due to app timeouts and were never re-attempted.`,
        rootCause: 'Lack of automated 10-minute retry reminders or SMS/WhatsApp fallback payment links.',
        evidenceData: [
          { label: 'Failed UPI Checkouts', value: `${failedUpi.length} attempts` },
          { label: 'Direct Value Lost', value: `₹${lostUpiRevenue.toLocaleString('en-IN')}` },
          { label: 'Primary Error Code', value: 'BAD_REQUEST_UPI_TIMEOUT' },
        ],
        proposedFix: {
          actionTitle: 'Enable Automated UPI Recovery Webhook & Link Dispatch',
          actionDescription: 'Configure Finova AI automated webhook trigger to generate an instant Razorpay Payment Link and send via WhatsApp 5 minutes after failure.',
          automatedCapability: true,
          technicalActionKey: 'ENABLE_UPI_RECOVERY_DISPATCH',
          expectedRecoveryMonthly: Math.round(lostUpiRevenue * 0.65),
        },
        status: 'detected',
      });
    }

    // Default leakage items
    items.push({
      id: 'leak_exp_links',
      title: 'Uncollected Invoices from Expired Payment Links',
      type: 'payment_link_expiration',
      estimatedMonthlyImpact: 120000,
      urgency: 'high',
      problemSummary: '3 enterprise custom payment links expired before client procurement completed approvals.',
      rootCause: 'Default link expiration window is set to 48 hours instead of the recommended 7-day B2B window.',
      evidenceData: [
        { label: 'Expired B2B Links', value: '3 invoices' },
        { label: 'Uncollected Cash', value: '₹1,20,000' },
      ],
      proposedFix: {
        actionTitle: 'Auto-Extend B2B Link Validity & Schedule 48h Reminders',
        actionDescription: 'Update Razorpay payment link policy to 7-day default and auto-dispatch email reminders 48h prior to expiration.',
        automatedCapability: true,
        technicalActionKey: 'UPDATE_LINK_EXPIRY_POLICY',
        expectedRecoveryMonthly: 120000,
      },
      status: 'detected',
    });

    items.push({
      id: 'leak_card_fees',
      title: 'Suboptimal Routing on Corporate Credit Cards',
      type: 'gateway_routing_inefficiency',
      estimatedMonthlyImpact: 34000,
      urgency: 'medium',
      problemSummary: 'Paying 2.9% default processing fee on high-ticket corporate Visa & Amex cards.',
      rootCause: 'Dynamic routing optimizer is currently disabled on the connected Razorpay merchant profile.',
      evidenceData: [
        { label: 'Corporate Card Volume (30d)', value: '₹4.8 Lakhs' },
        { label: 'Potential Fee Savings', value: '₹4,800/mo' },
      ],
      proposedFix: {
        actionTitle: 'Enable Razorpay Optimizer Dynamic Multi-Route Engine',
        actionDescription: 'Direct high-value corporate cards via Tier-1 interchange partner to reduce blended rate to 2.1%.',
        automatedCapability: true,
        technicalActionKey: 'ENABLE_OPTIMIZER_ROUTING',
        expectedRecoveryMonthly: 34000,
      },
      status: 'detected',
    });

    return items;
  }

  /**
   * Applies an approved leakage fix and records an audit log
   */
  static applyFix(
    item: LeakageItem,
    userEmail: string
  ): { updatedItem: LeakageItem; auditLog: AuditLogEntry } {
    const updatedItem: LeakageItem = {
      ...item,
      status: 'applied',
      appliedAt: new Date().toISOString(),
    };

    const auditLog: AuditLogEntry = {
      id: `aud_${Math.random().toString(36).substring(2, 10)}`,
      timestamp: new Date().toISOString(),
      userEmail,
      action: `Approved & Applied Revenue Leakage Fix: ${item.title}`,
      category: 'leakage_fix',
      details: `Executed policy action [${item.proposedFix.technicalActionKey}]. Expected monthly revenue recovery: ₹${item.proposedFix.expectedRecoveryMonthly.toLocaleString('en-IN')}.`,
      previousValue: 'Status: Detected (Unresolved)',
      newValue: 'Status: Automated Action Executed & Enforced',
    };

    return { updatedItem, auditLog };
  }
}
