import { Transaction, ExpenseItem, CashFlowDataPoint } from '../types/finance';
import { RiskAlert, LeakageItem, AuditLogEntry, OperatingAutomationMode } from '../types/intelligence';
import { BusinessProfile, UserProfile } from '../types/auth';
import { RazorpayCredentials, WebhookConfig, WebhookEventLog } from '../types/integration';
import { CfoChatMessage } from '../types/aicfo';
import { ScenarioResult } from '../types/scenario';

const KEYS = {
  USER: 'finova_user_profile',
  BUSINESS: 'finova_business_profile',
  TRANSACTIONS: 'finova_transactions',
  EXPENSES: 'finova_expenses',
  CASHFLOW: 'finova_cashflow',
  ALERTS: 'finova_alerts',
  LEAKAGE: 'finova_leakage',
  AUDIT_LOGS: 'finova_audit_logs',
  RAZORPAY_CREDS: 'finova_rzp_creds',
  WEBHOOK_CONFIG: 'finova_webhook_config',
  WEBHOOK_LOGS: 'finova_webhook_logs',
  CHAT_MESSAGES: 'finova_cfo_messages',
  SCENARIOS: 'finova_scenarios',
  AUTOMATION_MODE: 'finova_automation_mode',
  GEMINI_API_KEY: 'finova_gemini_key',
};

export class StorageService {
  static getItem<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      if (!data) return defaultValue;
      return JSON.parse(data) as T;
    } catch {
      return defaultValue;
    }
  }

  static setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Failed to save to localStorage key: ${key}`, e);
    }
  }

  static getAutomationMode(): OperatingAutomationMode {
    return this.getItem<OperatingAutomationMode>(KEYS.AUTOMATION_MODE, 'approval_required');
  }

  static setAutomationMode(mode: OperatingAutomationMode): void {
    this.setItem(KEYS.AUTOMATION_MODE, mode);
  }

  static getGeminiApiKey(): string {
    return localStorage.getItem(KEYS.GEMINI_API_KEY) || '';
  }

  static setGeminiApiKey(key: string): void {
    localStorage.setItem(KEYS.GEMINI_API_KEY, key);
  }

  static clearAll(): void {
    localStorage.clear();
  }
}

export { KEYS };
