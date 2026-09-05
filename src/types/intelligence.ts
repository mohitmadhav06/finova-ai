export type AlertSeverity = 'critical' | 'high' | 'warning' | 'info';
export type AlertStatus = 'active' | 'resolved' | 'snoozed';
export type AlertCategory = 'revenue_drop' | 'refund_spike' | 'payment_failure' | 'cash_runway' | 'settlement_delay' | 'expense_surge' | 'leakage';

export interface RiskAlert {
  id: string;
  title: string;
  category: AlertCategory;
  severity: AlertSeverity;
  description: string;
  detectedAt: string;
  estimatedImpact: number; // in INR ₹
  status: AlertStatus;
  evidence: string[];
  aiAnalysis: {
    whatHappened: string;
    whyItHappened: string;
    whatIsNext: string;
    recommendedAction: string;
  };
  suggestedPrompt: string;
  resolvedAt?: string;
  snoozedUntil?: string;
}

export type LeakageType = 
  | 'failed_payment_abandonment'
  | 'payment_link_expiration'
  | 'gateway_routing_inefficiency'
  | 'excessive_refund_velocity'
  | 'delayed_settlement_float'
  | 'uncollected_dispute'
  | 'suboptimal_pricing_tier';

export interface LeakageItem {
  id: string;
  title: string;
  type: LeakageType;
  estimatedMonthlyImpact: number; // in INR ₹
  urgency: 'critical' | 'high' | 'medium';
  problemSummary: string;
  rootCause: string;
  evidenceData: { label: string; value: string }[];
  proposedFix: {
    actionTitle: string;
    actionDescription: string;
    automatedCapability: boolean;
    technicalActionKey: string;
    parameters?: Record<string, any>;
    expectedRecoveryMonthly: number;
  };
  status: 'detected' | 'approved' | 'rejected' | 'applied';
  appliedAt?: string;
}

export type OperatingAutomationMode = 'advisory' | 'approval_required' | 'autonomous';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userEmail: string;
  action: string;
  category: 'system' | 'auth' | 'integration' | 'ai_cfo' | 'leakage_fix' | 'settings';
  details: string;
  previousValue?: string;
  newValue?: string;
}
