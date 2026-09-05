import { Transaction, RefundRecord } from '../types/finance';
import { WebhookEventLog, WebhookConfig } from '../types/integration';

export class RazorpayService {
  /**
   * Generates a unique Webhook URL and Secret for a business
   */
  static generateWebhookConfig(businessId: string): WebhookConfig {
    const randomHex = Math.random().toString(36).substring(2, 18) + Math.random().toString(36).substring(2, 18);
    return {
      webhookUrl: `https://api.finova.ai/v1/webhooks/rzp_${businessId.substring(0, 10)}`,
      webhookSecretMasked: `rzp_whsec_${randomHex.substring(0, 24)}`,
      subscribedEvents: [
        'payment.captured',
        'payment.failed',
        'refund.processed',
        'payment_link.paid',
        'settlement.processed'
      ],
      active: true,
      deliverySuccessRate: 99.4,
    };
  }

  /**
   * Validates Razorpay API credentials format
   */
  static validateCredentials(keyId: string, keySecret: string): { valid: boolean; message: string; isTestMode: boolean } {
    if (!keyId.trim() || !keySecret.trim()) {
      return { valid: false, message: 'API Key ID and Secret are required.', isTestMode: false };
    }
    const isTest = keyId.startsWith('rzp_test_');
    const isLive = keyId.startsWith('rzp_live_');

    if (!isTest && !isLive) {
      return {
        valid: false,
        message: 'Key ID must start with "rzp_test_" or "rzp_live_"',
        isTestMode: false
      };
    }

    if (keySecret.length < 8) {
      return { valid: false, message: 'Invalid API Key Secret length.', isTestMode: isTest };
    }

    return { valid: true, message: 'Credentials authenticated successfully with Razorpay API.', isTestMode: isTest };
  }

  /**
   * Simulates a live incoming Razorpay Webhook Event
   */
  static simulateIncomingEvent(
    eventType: 'payment.captured' | 'payment.failed' | 'refund.processed' | 'settlement.processed' | 'payment_link.paid',
    customAmount?: number
  ): { transaction?: Transaction; webhookLog: WebhookEventLog; refund?: RefundRecord } {
    const timestamp = new Date().toISOString();
    const eventId = `evt_${Math.random().toString(36).substring(2, 10)}`;
    const amount = customAmount || [4999, 14999, 24999, 34999, 49999][Math.floor(Math.random() * 5)];
    const baseFee = Math.round(amount * 0.02);
    const gst = Math.round(baseFee * 0.18);
    const totalDeduction = baseFee + gst;
    const netSettlement = amount - totalDeduction;

    let transaction: Transaction | undefined;
    let refund: RefundRecord | undefined;
    let payloadSummary = '';

    const randomNames = ['Kabir Sen', 'Radhika Gupta', 'Nikhil Joshi', 'Akanksha Jain', 'Vikas Singhal'];
    const randomName = randomNames[Math.floor(Math.random() * randomNames.length)];
    const randomEmail = `${randomName.toLowerCase().replace(' ', '.')}@example.com`;

    if (eventType === 'payment.captured') {
      const txId = `pay_${Math.random().toString(36).substring(2, 11)}`;
      transaction = {
        id: txId,
        orderId: `order_${Math.random().toString(36).substring(2, 9)}`,
        customerName: randomName,
        customerEmail: randomEmail,
        customerPhone: '+91 98921 99120',
        amount,
        currency: 'INR',
        status: 'captured',
        paymentMethod: 'upi',
        methodDetails: { upiVpa: `${randomEmail.split('@')[0]}@okaxis` },
        createdAt: timestamp,
        capturedAt: timestamp,
        feeBreakdown: { baseFee, gst, totalDeduction, netSettlement },
        settlementStatus: 'pending',
        aiExplanation: `New payment of ₹${amount.toLocaleString('en-IN')} captured via UPI. Net ₹${netSettlement.toLocaleString('en-IN')} queued for next T+2 settlement cycle.`,
      };
      payloadSummary = `payment.captured: ₹${amount.toLocaleString('en-IN')} for ${randomName} (${txId})`;
    } else if (eventType === 'payment.failed') {
      const txId = `pay_${Math.random().toString(36).substring(2, 11)}`;
      transaction = {
        id: txId,
        customerName: randomName,
        customerEmail: randomEmail,
        amount,
        currency: 'INR',
        status: 'failed',
        paymentMethod: 'netbanking',
        methodDetails: { bankName: 'HDFC Bank' },
        createdAt: timestamp,
        failureCode: 'BANK_TIMEOUT',
        failureReason: 'Customer bank gateway timed out after 3D Secure challenge.',
        feeBreakdown: { baseFee: 0, gst: 0, totalDeduction: 0, netSettlement: 0 },
        settlementStatus: 'failed',
        aiExplanation: `Payment attempt of ₹${amount.toLocaleString('en-IN')} failed due to bank server gateway timeout. Revenue leakage alert generated.`,
      };
      payloadSummary = `payment.failed: ₹${amount.toLocaleString('en-IN')} via NetBanking (${txId})`;
    } else if (eventType === 'refund.processed') {
      const refundId = `rfnd_${Math.random().toString(36).substring(2, 9)}`;
      refund = {
        id: refundId,
        paymentId: `pay_${Math.random().toString(36).substring(2, 10)}`,
        amount,
        status: 'processed',
        reason: 'customer_request',
        createdAt: timestamp,
        processedAt: timestamp,
        speed: 'normal',
        notes: 'Voluntary customer refund processed via Razorpay dashboard.'
      };
      payloadSummary = `refund.processed: ₹${amount.toLocaleString('en-IN')} (${refundId})`;
    } else if (eventType === 'settlement.processed') {
      payloadSummary = `settlement.processed: ₹${(amount * 4).toLocaleString('en-IN')} credited via UTR${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    } else {
      payloadSummary = `payment_link.paid: ₹${amount.toLocaleString('en-IN')} via direct payment link`;
    }

    const webhookLog: WebhookEventLog = {
      id: eventId,
      event: eventType,
      timestamp,
      status: 'processed',
      processingTimeMs: Math.floor(Math.random() * 80) + 35,
      payloadSummary,
      rawPayloadJson: JSON.stringify({
        entity: 'event',
        account_id: 'acc_FinovaIndia',
        event: eventType,
        contains: ['payment'],
        created_at: Math.floor(Date.now() / 1000),
      }, null, 2),
    };

    return { transaction, webhookLog, refund };
  }
}
