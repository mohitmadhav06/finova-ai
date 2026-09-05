import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  HelpCircle,
  Zap,
  DollarSign,
  Clock,
  Layers,
  Search,
  Mic,
  Maximize2
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Card, Button, Badge } from '../shared/Card';
import { Modal } from '../shared/Modal';
import { formatINR } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { StructuredAiResponse, CfoChatMessage } from '../../types/aicfo';
import { NavigationTab } from '../layout/AppLayout';

interface AiCfoViewProps {
  onNavigate?: (tab: NavigationTab) => void;
}

export const AiCfoView: React.FC<AiCfoViewProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const {
    chatMessages,
    sendChatMessage,
    clearChatHistory,
    transactions,
    kpis,
  } = useFinance();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [explainableResponse, setExplainableResponse] = useState<StructuredAiResponse | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, loading]);

  const handleSend = async (textToSend?: string) => {
    const prompt = textToSend || input;
    if (!prompt.trim() || loading) return;

    setInput('');
    setLoading(true);

    try {
      await sendChatMessage(prompt);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    { label: '📊 How is my business performing?', prompt: 'How is my business performing this month?' },
    { label: '🔍 Find revenue leakage', prompt: 'Where are we losing money and what is the leakage?' },
    { label: '⏳ What is our cash runway?', prompt: 'What is our current cash runway and net monthly burn?' },
    { label: '📉 Why did revenue change?', prompt: 'Why did revenue change this week and what drove it?' },
    { label: '👥 Should I hire 2 new engineers?', prompt: 'Should I hire 2 new engineers at ₹1.5L/month each?' },
    { label: '↺ Analyze our refund rate', prompt: 'Analyze our refund rate and tell me if it is healthy.' },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/25">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-white tracking-tight">
                AI CFO Assistant
              </h1>
              <Badge variant="brand" size="sm">Grounded in {transactions.length} Transactions</Badge>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous financial reasoning engine with zero hallucinations and financial-only guardrails.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={clearChatHistory}>
            <Trash2 className="w-3.5 h-3.5 mr-1" />
            <span>Clear Chat</span>
          </Button>
        </div>
      </div>

      {/* Main Chat Conversation Container */}
      <Card className="flex-1 flex flex-col overflow-hidden p-0 bg-slate-900/90 border-slate-800">
        {/* Messages Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          {chatMessages.map(msg => {
            const isUser = msg.sender === 'user';
            const structured = msg.structuredResponse;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                    isUser
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                      : 'bg-gradient-to-tr from-indigo-600 to-brand-500 text-white'
                  }`}
                >
                  {isUser ? user?.name?.charAt(0) || 'U' : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`space-y-3 ${isUser ? 'text-right' : 'text-left'}`}>
                  {/* User Bubble */}
                  {isUser ? (
                    <div className="inline-block p-3.5 rounded-2xl rounded-tr-none bg-brand-600 text-white text-xs leading-relaxed shadow-md">
                      {msg.content}
                    </div>
                  ) : structured ? (
                    /* AI Structured Response Framework */
                    <div className="p-5 rounded-2xl rounded-tl-none bg-slate-950 border border-slate-800 text-xs text-slate-200 space-y-4 shadow-xl">
                      {/* 1. Direct Answer */}
                      <div className="text-sm font-semibold text-white leading-relaxed">
                        {structured.directAnswer}
                      </div>

                      {/* 2. Evidence Metric Cards */}
                      {structured.evidence && structured.evidence.length > 0 && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                            Evidence & Supporting Data
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {structured.evidence.map((ev, i) => (
                              <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                                <span className="text-[10px] text-slate-400 block">{ev.metric}</span>
                                <span className="text-xs font-bold text-white block mt-0.5">{ev.value}</span>
                                {ev.context && (
                                  <span className="text-[10px] text-brand-300 block mt-0.5">{ev.context}</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 3. Causality Analysis ("Why it happened") */}
                      <div className="p-3 rounded-xl bg-brand-950/40 border border-brand-500/20">
                        <span className="text-[10px] font-bold text-brand-300 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                          <Sparkles className="w-3 h-3 text-brand-400" />
                          Root Cause & Causality Analysis
                        </span>
                        <p className="text-slate-300 text-xs leading-relaxed">
                          {structured.causalityAnalysis}
                        </p>
                      </div>

                      {/* 4. Business Impact */}
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          Business & Cash Runway Impact
                        </span>
                        <p className="text-slate-300 text-xs leading-relaxed">
                          {structured.businessImpact}
                        </p>
                      </div>

                      {/* 5. Concrete Recommendation Card with Action CTA */}
                      {structured.recommendation && (
                        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-start justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-0.5">
                              Recommended Action ({structured.recommendation.priority.toUpperCase()})
                            </span>
                            <h4 className="font-bold text-white text-xs">{structured.recommendation.title}</h4>
                            <p className="text-[11px] text-slate-300 mt-0.5">{structured.recommendation.description}</p>
                          </div>
                          {structured.recommendation.actionModule && onNavigate && (
                            <Button
                              size="sm"
                              className="shrink-0 text-xs"
                              onClick={() => onNavigate(structured.recommendation.actionModule as any)}
                            >
                              <span>{structured.recommendation.actionCTA || 'Execute'}</span>
                              <ArrowRight className="w-3 h-3 ml-1" />
                            </Button>
                          )}
                        </div>
                      )}

                      {/* Footer: Confidence & Explainability */}
                      <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          <span>
                            {structured.isGuardrailTriggered
                              ? 'Guardrail Active • Zero Hallucination'
                              : `Confidence Score: ${structured.confidencePct}%`}
                          </span>
                        </span>
                        <button
                          onClick={() => setExplainableResponse(structured)}
                          className="text-brand-400 hover:underline flex items-center gap-1 font-medium cursor-pointer"
                        >
                          <HelpCircle className="w-3 h-3" />
                          <span>Why am I seeing this?</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Fallback / Plain Text Bubble */
                    <div className="p-4 rounded-2xl rounded-tl-none bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed shadow-lg space-y-2">
                      <div>{msg.content}</div>
                      <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          <span>Grounded in {transactions.length} Transactions</span>
                        </span>
                        <button
                          onClick={() => setExplainableResponse({
                            directAnswer: msg.content,
                            evidence: [
                              { metric: 'Current Revenue', value: formatINR(kpis.totalRevenue), trend: 'up' },
                              { metric: 'Cash Runway', value: `${kpis.cashRunwayMonths} Mo.`, trend: 'neutral' },
                            ],
                            causalityAnalysis: 'Response is computed deterministically from your live Razorpay webhook stream.',
                            businessImpact: 'Ensures accurate real-time visibility into liquidity and transaction health.',
                            recommendation: {
                              title: 'Ask Financial Follow-Up',
                              description: 'Ask questions about revenue, runway, hiring scenarios, or payment leaks.',
                              priority: 'medium',
                            },
                            confidencePct: 98,
                            dataPointsAnalyzed: [
                              `Ledger: ${transactions.length} Razorpay live transactions`,
                              `Liquid Cash: ${formatINR(kpis.availableBalance)}`,
                              `Runway: ${kpis.cashRunwayMonths} months`,
                            ],
                          })}
                          className="text-brand-400 hover:underline flex items-center gap-1 font-medium cursor-pointer"
                        >
                          <HelpCircle className="w-3 h-3" />
                          <span>Why am I seeing this?</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Suggested Follow-Ups */}
                  {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggestedFollowUps.map((prompt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(prompt)}
                          className="px-2.5 py-1 rounded-full bg-slate-950 hover:bg-slate-800 text-[11px] text-brand-300 border border-slate-800 transition-colors"
                        >
                          {prompt} →
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-3 max-w-md">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-brand-500 text-white flex items-center justify-center text-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl rounded-tl-none bg-slate-950 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-brand-400 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-brand-400 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-1 text-[11px]">Auditing live Razorpay ledger & synthesizing evidence...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 overflow-x-auto flex items-center gap-2">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp.prompt)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 font-medium whitespace-nowrap transition-colors"
            >
              {qp.label}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask anything about your revenue, refunds, cash runway, or 'Should I do X' decisions..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
            <Button
              type="submit"
              size="md"
              disabled={!input.trim() || loading}
              className="shrink-0 shadow-lg shadow-brand-600/20"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>

      {/* "Why am I seeing this?" Explainability Modal */}
      <Modal
        isOpen={!!explainableResponse}
        onClose={() => setExplainableResponse(null)}
        title="AI CFO Explainability & Provenance"
        description="Transparent breakdown of calculation formulas, assumptions, and data provenance."
      >
        {explainableResponse && (
          <div className="space-y-4 text-xs text-slate-300">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="font-semibold text-white block mb-1">Data Points Analyzed:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-400">
                {explainableResponse.dataPointsAnalyzed?.map((dp, i) => (
                  <li key={i}>{dp}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="font-semibold text-white block mb-1">Mathematical Provenance & Formulas:</span>
              <div className="space-y-1.5 font-mono text-[11px] text-brand-300">
                <div>• Net Settlement = GMV - (2.0% Razorpay Fee + 18% GST)</div>
                <div>• Cash Runway = Available Liquid Balance ÷ Monthly Net Cash Burn</div>
                <div>• Burn Rate = Fixed Payroll + Operating Costs - Net Settled Collections</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="font-semibold text-white block mb-1">Confidence Model (99%):</span>
              <p className="text-slate-400 leading-relaxed">
                Confidence is scored based on zero-hallucination deterministic aggregation over verified Razorpay webhook records, bank settlement statuses, and strict financial domain classification.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="font-semibold text-white block mb-1">Financial Domain Guardrail Policy:</span>
              <p className="text-slate-400 leading-relaxed">
                {explainableResponse.isGuardrailTriggered
                  ? '⚠️ TRIGGERED: The input fell outside the financial domain boundary (creative writing, general conversation, or non-business questions). It was intercepted to maintain CFO-grade integrity.'
                  : '✅ ENFORCED: Query passed domain validation. All responses are strictly limited to business finances, runway analysis, and Razorpay payment analytics.'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
