import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Transaction, ExpenseItem, CashFlowDataPoint, FinancialSummaryKPIs, TimeRangeOption, RefundRecord } from '../types/finance';
import { RiskAlert, LeakageItem, AuditLogEntry, OperatingAutomationMode } from '../types/intelligence';
import { RazorpayCredentials, WebhookConfig, WebhookEventLog, IntegrationStatus } from '../types/integration';
import { CfoChatMessage, StructuredAiResponse } from '../types/aicfo';
import { ScenarioResult } from '../types/scenario';
import { useAuth } from './AuthContext';
import {
  generateInitialTransactions,
  generateCashFlowData,
  INITIAL_EXPENSES,
  INITIAL_RISK_ALERTS,
  INITIAL_LEAKAGE_ITEMS,
} from '../services/demoData';
import { ForecastingEngine } from '../services/forecastingEngine';
import { RazorpayService } from '../services/razorpayService';
import { LeakageDetector } from '../services/leakageDetector';
import { AiCfoEngine } from '../services/aiCfoEngine';
import { formatINR } from '../utils/currency';
import { StorageService, KEYS } from '../services/storageService';

interface FinanceContextType {
  transactions: Transaction[];
  expenses: ExpenseItem[];
  cashFlow: CashFlowDataPoint[];
  kpis: FinancialSummaryKPIs;
  alerts: RiskAlert[];
  leakages: LeakageItem[];
  auditLogs: AuditLogEntry[];
  scenarios: ScenarioResult[];
  chatMessages: CfoChatMessage[];
  webhookLogs: WebhookEventLog[];
  razorpayCreds: RazorpayCredentials;
  webhookConfig: WebhookConfig;
  integrationStatus: IntegrationStatus;
  automationMode: OperatingAutomationMode;
  timeRange: TimeRangeOption;
  searchQuery: string;
  isSimulatingLive: boolean;
  activeScenarioName: string;
  
  // Actions
  setTimeRange: (range: TimeRangeOption) => void;
  setSearchQuery: (query: string) => void;
  setAutomationMode: (mode: OperatingAutomationMode) => void;
  setIsSimulatingLive: (active: boolean) => void;
  addTransaction: (tx: Transaction) => void;
  simulateWebhookEvent: (eventType: 'payment.captured' | 'payment.failed' | 'refund.processed' | 'settlement.processed' | 'payment_link.paid') => void;
  applyLeakageFix: (leakageId: string) => void;
  resolveAlert: (alertId: string) => void;
  snoozeAlert: (alertId: string) => void;
  saveScenario: (scenario: ScenarioResult) => void;
  deleteScenario: (scenarioId: string) => void;
  sendChatMessage: (prompt: string) => Promise<CfoChatMessage>;
  clearChatHistory: () => void;
  updateRazorpayCreds: (creds: { keyId: string; keySecret: string }) => boolean;
  regenerateWebhook: () => void;
  switchDemoScenario: (scenarioKey: 'healthy' | 'revenue_drop' | 'refund_spike' | 'failure_leakage' | 'hypergrowth') => void;
  addExpense: (expense: Omit<ExpenseItem, 'id'>) => void;
  deleteExpense: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { business, user } = useAuth();

  // State
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    return StorageService.getItem<Transaction[]>(KEYS.TRANSACTIONS, generateInitialTransactions());
  });

  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    return StorageService.getItem<ExpenseItem[]>(KEYS.EXPENSES, INITIAL_EXPENSES);
  });

  const [alerts, setAlerts] = useState<RiskAlert[]>(() => {
    return StorageService.getItem<RiskAlert[]>(KEYS.ALERTS, INITIAL_RISK_ALERTS);
  });

  const [leakages, setLeakages] = useState<LeakageItem[]>(() => {
    return StorageService.getItem<LeakageItem[]>(KEYS.LEAKAGE, INITIAL_LEAKAGE_ITEMS);
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    return StorageService.getItem<AuditLogEntry[]>(KEYS.AUDIT_LOGS, [
      {
        id: 'aud_init_1',
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        userEmail: user?.email || 'founder@nexusflow.in',
        action: 'Connected Razorpay Gateway',
        category: 'integration',
        details: 'Validated API Key ID rzp_live_9a8281a with Webhook events subscription enabled.',
        previousValue: 'Not Connected',
        newValue: 'Connected (Live)',
      }
    ]);
  });

  const [scenarios, setScenarios] = useState<ScenarioResult[]>(() => {
    return StorageService.getItem<ScenarioResult[]>(KEYS.SCENARIOS, []);
  });

  const [chatMessages, setChatMessages] = useState<CfoChatMessage[]>(() => {
    return StorageService.getItem<CfoChatMessage[]>(KEYS.CHAT_MESSAGES, [
      {
        id: 'msg_welcome',
        sender: 'assistant',
        timestamp: new Date().toISOString(),
        content: `Good morning, ${user?.name?.split(' ')[0] || 'Founder'}. I am your FINOVA AI CFO. I've analyzed your live Razorpay data across 90 transactions. Your current cash runway is 4.7 months and revenue is trending +14.2% up. What financial question or strategic decision can I help you with today?`,
        suggestedFollowUps: [
          'How is my business performing?',
          'Why did revenue change this month?',
          'Find revenue leakage',
          'What is our cash runway?',
          'Should I hire 2 new engineers?',
        ],
      }
    ]);
  });

  const [webhookLogs, setWebhookLogs] = useState<WebhookEventLog[]>(() => {
    return StorageService.getItem<WebhookEventLog[]>(KEYS.WEBHOOK_LOGS, [
      {
        id: 'evt_init_1',
        event: 'payment.captured',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        status: 'processed',
        processingTimeMs: 42,
        payloadSummary: 'payment.captured: ₹34,999 Enterprise Tier (Arjun Mehta)',
      },
      {
        id: 'evt_init_2',
        event: 'settlement.processed',
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
        status: 'processed',
        processingTimeMs: 58,
        payloadSummary: 'settlement.processed: ₹1,82,400 via UTR92819281',
      },
    ]);
  });

  const [razorpayCreds, setRazorpayCreds] = useState<RazorpayCredentials>(() => {
    return StorageService.getItem<RazorpayCredentials>(KEYS.RAZORPAY_CREDS, {
      keyId: 'rzp_live_9a8281a098',
      keySecretMasked: '••••••••••••••••••••••••',
      isTestMode: false,
      connectedAt: new Date(Date.now() - 86400000 * 30).toISOString(),
      lastSyncAt: new Date().toISOString(),
    });
  });

  const [webhookConfig, setWebhookConfig] = useState<WebhookConfig>(() => {
    return StorageService.getItem<WebhookConfig>(KEYS.WEBHOOK_CONFIG, RazorpayService.generateWebhookConfig(business.id));
  });

  const [automationMode, setAutomationMode] = useState<OperatingAutomationMode>(() => {
    return StorageService.getAutomationMode();
  });

  const [timeRange, setTimeRange] = useState<TimeRangeOption>('30d');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSimulatingLive, setIsSimulatingLive] = useState<boolean>(false);
  const [activeScenarioName, setActiveScenarioName] = useState<string>('Healthy High-Growth SaaS');

  // Computed Financial Metrics
  const kpis = useMemo(() => {
    return ForecastingEngine.computeFinancialKPIs(transactions, expenses);
  }, [transactions, expenses]);

  const cashFlow = useMemo(() => {
    return generateCashFlowData(transactions, expenses);
  }, [transactions, expenses]);

  const integrationStatus: IntegrationStatus = razorpayCreds.keyId ? 'connected' : 'not_connected';

  // Persistence Effects
  useEffect(() => {
    StorageService.setItem(KEYS.TRANSACTIONS, transactions);
  }, [transactions]);

  useEffect(() => {
    StorageService.setItem(KEYS.EXPENSES, expenses);
  }, [expenses]);

  useEffect(() => {
    StorageService.setItem(KEYS.ALERTS, alerts);
  }, [alerts]);

  useEffect(() => {
    StorageService.setItem(KEYS.LEAKAGE, leakages);
  }, [leakages]);

  useEffect(() => {
    StorageService.setItem(KEYS.AUDIT_LOGS, auditLogs);
  }, [auditLogs]);

  useEffect(() => {
    StorageService.setItem(KEYS.CHAT_MESSAGES, chatMessages);
  }, [chatMessages]);

  useEffect(() => {
    StorageService.setItem(KEYS.SCENARIOS, scenarios);
  }, [scenarios]);

  useEffect(() => {
    StorageService.setItem(KEYS.WEBHOOK_CONFIG, webhookConfig);
  }, [webhookConfig]);

  useEffect(() => {
    StorageService.setItem(KEYS.WEBHOOK_LOGS, webhookLogs);
  }, [webhookLogs]);

  useEffect(() => {
    StorageService.setItem(KEYS.RAZORPAY_CREDS, razorpayCreds);
  }, [razorpayCreds]);

  useEffect(() => {
    StorageService.setAutomationMode(automationMode);
  }, [automationMode]);

  // Live Event Streamer Timer
  useEffect(() => {
    if (!isSimulatingLive) return;

    const interval = setInterval(() => {
      const eventTypes: Array<'payment.captured' | 'payment.failed' | 'payment_link.paid'> = [
        'payment.captured',
        'payment.captured',
        'payment.captured',
        'payment.failed',
        'payment_link.paid',
      ];
      const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      simulateWebhookEvent(type);
    }, 12000); // Trigger every 12 seconds in live demo mode

    return () => clearInterval(interval);
  }, [isSimulatingLive]);

  // Action Handlers
  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const simulateWebhookEvent = (eventType: 'payment.captured' | 'payment.failed' | 'refund.processed' | 'settlement.processed' | 'payment_link.paid') => {
    const result = RazorpayService.simulateIncomingEvent(eventType);

    if (result.transaction) {
      setTransactions(prev => [result.transaction!, ...prev]);
    }

    if (result.refund) {
      setTransactions(prev => {
        return prev.map(t => {
          if (t.id === result.refund!.paymentId) {
            return {
              ...t,
              status: 'refunded',
              refundAmount: result.refund!.amount,
              refunds: [...(t.refunds || []), result.refund!],
            };
          }
          return t;
        });
      });
    }

    setWebhookLogs(prev => [result.webhookLog, ...prev.slice(0, 49)]);

    // Check if new leakage or risk alert is triggered
    if (eventType === 'payment.failed') {
      const newAlert: RiskAlert = {
        id: `alt_${Math.random().toString(36).substring(2, 9)}`,
        title: 'Immediate Checkout Failure Captured',
        category: 'payment_failure',
        severity: 'high',
        description: `New payment failure captured via Webhook for ${result.transaction?.customerName}. Error: ${result.transaction?.failureReason}`,
        detectedAt: new Date().toISOString(),
        estimatedImpact: result.transaction?.amount || 14999,
        status: 'active',
        evidence: [`Transaction ID: ${result.transaction?.id}`, `Amount: ₹${result.transaction?.amount}`],
        aiAnalysis: {
          whatHappened: 'Payment failure occurred on checkout.',
          whyItHappened: result.transaction?.failureReason || 'Bank gateway timeout.',
          whatIsNext: 'Customer likely to abandon cart unless re-engaged.',
          recommendedAction: 'Send WhatsApp 1-click retry payment link.',
        },
        suggestedPrompt: 'How can I recover this recent failed transaction?',
      };
      setAlerts(prev => [newAlert, ...prev]);
    }
  };

  const applyLeakageFix = (leakageId: string) => {
    const item = leakages.find(l => l.id === leakageId);
    if (!item) return;

    const { updatedItem, auditLog } = LeakageDetector.applyFix(item, user?.email || 'founder@nexusflow.in');

    setLeakages(prev => prev.map(l => (l.id === leakageId ? updatedItem : l)));
    setAuditLogs(prev => [auditLog, ...prev]);

    // Add confirmation message in CFO chat
    const confirmMessage: CfoChatMessage = {
      id: `msg_${Math.random().toString(36).substring(2, 9)}`,
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      content: `I have executed the automated fix: **${item.proposedFix.actionTitle}**. Expected monthly revenue recovery is ₹${item.proposedFix.expectedRecoveryMonthly.toLocaleString('en-IN')}. The action is logged to your immutable Audit Trail.`,
      suggestedFollowUps: ['Show my updated cash runway', 'What other leakage items exist?'],
    };
    setChatMessages(prev => [...prev, confirmMessage]);
  };

  const resolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => (a.id === alertId ? { ...a, status: 'resolved', resolvedAt: new Date().toISOString() } : a)));
    setAuditLogs(prev => [
      {
        id: `aud_${Math.random().toString(36).substring(2, 9)}`,
        timestamp: new Date().toISOString(),
        userEmail: user?.email || 'founder@nexusflow.in',
        action: 'Resolved Risk Alert',
        category: 'ai_cfo',
        details: `Marked alert ${alertId} as resolved.`,
      },
      ...prev,
    ]);
  };

  const snoozeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(a => (a.id === alertId ? { ...a, status: 'snoozed', snoozedUntil: new Date(Date.now() + 86400000 * 3).toISOString() } : a)));
  };

  const saveScenario = (scenario: ScenarioResult) => {
    setScenarios(prev => [scenario, ...prev]);
    setAuditLogs(prev => [
      {
        id: `aud_${Math.random().toString(36).substring(2, 9)}`,
        timestamp: new Date().toISOString(),
        userEmail: user?.email || 'founder@nexusflow.in',
        action: `Saved Simulation Scenario: ${scenario.name}`,
        category: 'ai_cfo',
        details: `Simulated ${scenario.assumptions.simulationMonths}-month horizon with ${scenario.assumptions.revenueGrowthRatePct}% revenue change.`,
      },
      ...prev,
    ]);
  };

  const deleteScenario = (scenarioId: string) => {
    setScenarios(prev => prev.filter(s => s.id !== scenarioId));
  };

  const sendChatMessage = async (prompt: string): Promise<CfoChatMessage> => {
    const userMsg: CfoChatMessage = {
      id: `msg_user_${Math.random().toString(36).substring(2, 9)}`,
      sender: 'user',
      timestamp: new Date().toISOString(),
      content: prompt,
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Financial Guardrail Check
    const guardrail = AiCfoEngine.checkFinancialGuardrail(prompt);
    if (!guardrail.isAllowed) {
      const guardrailStructured: StructuredAiResponse = {
        directAnswer: guardrail.guardrailResponse!,
        evidence: [
          { metric: 'Domain Policy', value: 'Financial Only', trend: 'neutral', context: 'Non-financial queries strictly filtered' },
          { metric: 'Hallucination Risk', value: '0.0%', trend: 'down', context: 'Prevented by domain boundary classifier' },
          { metric: 'Ledger Grounding', value: `${transactions.length} Txns`, trend: 'neutral', context: 'Active Razorpay ledger ready' },
        ],
        causalityAnalysis: `The query "${prompt}" does not request financial, accounting, cash runway, or Razorpay metrics. The Financial Domain Guardrail intercepted the input to prevent off-topic AI hallucination.`,
        businessImpact: 'Ensures board-level financial compliance, zero hallucination rate, and keeps executive discussions grounded in verified company ledger records.',
        recommendation: {
          title: 'Switch to Business or Financial Query',
          description: 'Try asking about your revenue growth, cash runway, payment leakage, or hiring scenarios.',
          priority: 'medium',
          actionCTA: 'Explore Command Center',
          actionModule: 'dashboard',
        },
        confidencePct: 99,
        dataPointsAnalyzed: [
          'Financial Domain Guardrail v2.4 Classification Rules',
          `Verified Ledger: ${transactions.length} Razorpay live transactions`,
          `Current Available Cash: ${formatINR(kpis.availableBalance)}`,
          `Runway Model: ${kpis.cashRunwayMonths} months`,
        ],
        isGuardrailTriggered: true,
      };

      const guardrailMsg: CfoChatMessage = {
        id: `msg_asst_${Math.random().toString(36).substring(2, 9)}`,
        sender: 'assistant',
        timestamp: new Date().toISOString(),
        content: guardrail.guardrailResponse!,
        structuredResponse: guardrailStructured,
        suggestedFollowUps: [
          'How is my revenue this month?',
          'What is our cash runway?',
          'Find revenue leakage',
        ],
      };
      setChatMessages(prev => [...prev, guardrailMsg]);
      return guardrailMsg;
    }

    // Grounded Reasoning Computation
    const structured = AiCfoEngine.processFinancialQuery(prompt, {
      transactions,
      expenses,
      kpis,
      alerts,
      leakages,
      business,
      cashFlow,
    });

    const assistantMsg: CfoChatMessage = {
      id: `msg_asst_${Math.random().toString(36).substring(2, 9)}`,
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      content: structured.directAnswer,
      structuredResponse: structured,
      suggestedFollowUps: [
        structured.recommendation.actionCTA || 'What should I focus on today?',
        'How does this impact my cash runway?',
        'Show evidence and calculation logic',
      ],
    };

    setChatMessages(prev => [...prev, assistantMsg]);
    return assistantMsg;
  };

  const clearChatHistory = () => {
    setChatMessages([
      {
        id: 'msg_welcome_reset',
        sender: 'assistant',
        timestamp: new Date().toISOString(),
        content: `Chat history cleared. I am grounded in your live financial data (${transactions.length} transactions). What would you like to examine?`,
        suggestedFollowUps: ['How is my business performing?', 'Find revenue leakage', 'What is our cash runway?'],
      },
    ]);
  };

  const updateRazorpayCreds = (creds: { keyId: string; keySecret: string }): boolean => {
    const validation = RazorpayService.validateCredentials(creds.keyId, creds.keySecret);
    if (!validation.valid) return false;

    setRazorpayCreds({
      keyId: creds.keyId,
      keySecretMasked: '••••••••••••••••••••••••',
      isTestMode: validation.isTestMode,
      connectedAt: new Date().toISOString(),
      lastSyncAt: new Date().toISOString(),
    });

    setAuditLogs(prev => [
      {
        id: `aud_${Math.random().toString(36).substring(2, 9)}`,
        timestamp: new Date().toISOString(),
        userEmail: user?.email || 'founder@nexusflow.in',
        action: 'Updated Razorpay API Credentials',
        category: 'integration',
        details: `Connected API Key ID ${creds.keyId.substring(0, 12)}...`,
      },
      ...prev,
    ]);

    return true;
  };

  const regenerateWebhook = () => {
    const fresh = RazorpayService.generateWebhookConfig(business.id);
    setWebhookConfig(fresh);
    setAuditLogs(prev => [
      {
        id: `aud_${Math.random().toString(36).substring(2, 9)}`,
        timestamp: new Date().toISOString(),
        userEmail: user?.email || 'founder@nexusflow.in',
        action: 'Regenerated Webhook URL & Secret',
        category: 'integration',
        details: `New Webhook endpoint: ${fresh.webhookUrl}`,
      },
      ...prev,
    ]);
  };

  const switchDemoScenario = (scenarioKey: 'healthy' | 'revenue_drop' | 'refund_spike' | 'failure_leakage' | 'hypergrowth') => {
    if (scenarioKey === 'healthy') {
      setActiveScenarioName('Healthy High-Growth SaaS');
      setTransactions(generateInitialTransactions());
      setAlerts(INITIAL_RISK_ALERTS);
      setLeakages(INITIAL_LEAKAGE_ITEMS);
    } else if (scenarioKey === 'revenue_drop') {
      setActiveScenarioName('Crisis: Revenue Drop (-18%)');
      const base = generateInitialTransactions();
      const dropped = base.map((t, idx) => {
        if (idx < 25) {
          return { ...t, status: 'failed' as const, failureReason: 'Customer card expired / insufficient funds' };
        }
        return t;
      });
      setTransactions(dropped);
      setAlerts([
        {
          id: 'alt_rev_drop',
          title: 'Critical: Sudden 18.4% Revenue Contraction',
          category: 'revenue_drop',
          severity: 'critical',
          description: 'Recurring monthly subscription renewals failed for 25 high-ticket accounts.',
          detectedAt: new Date().toISOString(),
          estimatedImpact: 375000,
          status: 'active',
          evidence: ['25 failed renewal invoices', 'Churn acceleration from 1.2% to 4.8%'],
          aiAnalysis: {
            whatHappened: 'Gross revenue dropped 18.4% in the last 14 days.',
            whyItHappened: 'Expired card tokens and failed auto-debit on corporate credit cards.',
            whatIsNext: 'Cash runway will decay from 4.7 to 2.8 months if unaddressed.',
            recommendedAction: 'Trigger Razorpay automated dunning smart-retry sequence and email update prompts.',
          },
          suggestedPrompt: 'Why did revenue contract by 18% and how do we stabilize it?',
        },
        ...INITIAL_RISK_ALERTS,
      ]);
    } else if (scenarioKey === 'refund_spike') {
      setActiveScenarioName('Anomaly: Refund Surge (+42%)');
      const base = generateInitialTransactions();
      const refunded = base.map((t, idx) => {
        if (idx % 4 === 0) {
          return {
            ...t,
            status: 'refunded' as const,
            refundAmount: t.amount,
            aiExplanation: 'Refunded due to recent software deployment incident.',
          };
        }
        return t;
      });
      setTransactions(refunded);
      setAlerts([
        {
          id: 'alt_rfnd_surge',
          title: 'High Alert: Refund Rate Surged to 8.4%',
          category: 'refund_spike',
          severity: 'critical',
          description: 'Spike in customer refund requests following v2.4 API breaking update.',
          detectedAt: new Date().toISOString(),
          estimatedImpact: 210000,
          status: 'active',
          evidence: ['18 refunds requested in 72 hours', 'Reason: Service deficiency / migration bug'],
          aiAnalysis: {
            whatHappened: 'Refund velocity spiked by 42% week-on-week.',
            whyItHappened: 'API breaking change on v2.4 release caused workflow interruptions for Starter plan users.',
            whatIsNext: 'Elevated chargeback risk on Razorpay if refund velocity continues.',
            recommendedAction: 'Deploy hotfix v2.4.1, roll back breaking endpoint, and offer 1 month free credit.',
          },
          suggestedPrompt: 'Analyze our refund spike and formulate customer retention plan.',
        },
      ]);
    } else if (scenarioKey === 'failure_leakage') {
      setActiveScenarioName('Revenue Leakage: UPI Failure Surge');
      const base = generateInitialTransactions();
      const leakTx = base.map((t, idx) => {
        if (t.paymentMethod === 'upi' && idx % 2 === 0) {
          return {
            ...t,
            status: 'failed' as const,
            failureCode: 'BAD_REQUEST_UPI_TIMEOUT',
            failureReason: 'HDFC NPCI bank gateway server latency timeout.',
          };
        }
        return t;
      });
      setTransactions(leakTx);
    } else {
      setActiveScenarioName('Hypergrowth Scale (+35% QoQ)');
      const base = generateInitialTransactions();
      const highGrowth = base.map(t => ({
        ...t,
        amount: Math.round(t.amount * 1.35),
        feeBreakdown: {
          baseFee: Math.round(t.amount * 1.35 * 0.02),
          gst: Math.round(t.amount * 1.35 * 0.02 * 0.18),
          totalDeduction: Math.round(t.amount * 1.35 * 0.02 * 1.18),
          netSettlement: Math.round(t.amount * 1.35 * (1 - 0.0236)),
        }
      }));
      setTransactions(highGrowth);
    }
  };

  const addExpense = (newExp: Omit<ExpenseItem, 'id'>) => {
    const item: ExpenseItem = {
      ...newExp,
      id: `exp_${Math.random().toString(36).substring(2, 9)}`,
    };
    setExpenses(prev => [...prev, item]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        expenses,
        cashFlow,
        kpis,
        alerts,
        leakages,
        auditLogs,
        scenarios,
        chatMessages,
        webhookLogs,
        razorpayCreds,
        webhookConfig,
        integrationStatus,
        automationMode,
        timeRange,
        searchQuery,
        isSimulatingLive,
        activeScenarioName,
        setTimeRange,
        setSearchQuery,
        setAutomationMode,
        setIsSimulatingLive,
        addTransaction,
        simulateWebhookEvent,
        applyLeakageFix,
        resolveAlert,
        snoozeAlert,
        saveScenario,
        deleteScenario,
        sendChatMessage,
        clearChatHistory,
        updateRazorpayCreds,
        regenerateWebhook,
        switchDemoScenario,
        addExpense,
        deleteExpense,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = (): FinanceContextType => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
