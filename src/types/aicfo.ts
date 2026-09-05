export type MessageSender = 'user' | 'assistant' | 'system';

export interface StructuredAiResponse {
  directAnswer: string;
  evidence: {
    metric: string;
    value: string;
    trend?: 'up' | 'down' | 'neutral';
    context?: string;
  }[];
  causalityAnalysis: string; // The "Why it happened"
  businessImpact: string;
  recommendation: {
    title: string;
    description: string;
    priority: 'immediate' | 'high' | 'medium';
    actionCTA?: string;
    actionModule?: string;
  };
  confidencePct: number;
  dataPointsAnalyzed: string[];
  isGuardrailTriggered?: boolean;
}

export interface CfoChatMessage {
  id: string;
  sender: MessageSender;
  timestamp: string;
  content: string; // fallback or raw text
  structuredResponse?: StructuredAiResponse;
  suggestedFollowUps?: string[];
  isStreaming?: boolean;
  sqlOrQueryDetails?: string;
  pinnedToDashboard?: boolean;
}

export interface QuickPrompt {
  id: string;
  label: string;
  prompt: string;
  category: 'performance' | 'risks' | 'leakage' | 'runway' | 'decision';
  iconName: string;
}
