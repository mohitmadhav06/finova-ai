export type IntegrationStatus = 'connected' | 'not_connected' | 'pending' | 'error' | 'reauth_required';

export interface RazorpayCredentials {
  keyId: string; // rzp_test_... or rzp_live_...
  keySecretMasked: string; // •••••••••••••••••
  isTestMode: boolean;
  connectedAt?: string;
  lastSyncAt?: string;
}

export interface WebhookConfig {
  webhookUrl: string;
  webhookSecretMasked: string;
  subscribedEvents: string[];
  active: boolean;
  deliverySuccessRate: number;
}

export interface WebhookEventLog {
  id: string; // evt_9128a
  event: 'payment.captured' | 'payment.failed' | 'refund.processed' | 'payment_link.paid' | 'settlement.processed' | 'refund.speed_changed';
  timestamp: string;
  status: 'processed' | 'failed' | 'retrying';
  processingTimeMs: number;
  payloadSummary: string;
  rawPayloadJson?: string;
  errorMessage?: string;
}
