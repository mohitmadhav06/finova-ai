export interface ScenarioAssumptions {
  revenueGrowthRatePct: number; // e.g. +15% or -20%
  additionalMonthlyExpense: number; // e.g. hiring or ads
  expenseReductionPct: number; // e.g. -10% cost cuts
  refundRateShiftPct: number; // e.g. +2% refund change
  simulationMonths: number; // 3, 6, 12 months
  targetSafetyCashBuffer: number; // safety threshold in ₹
  newHiresCount: number;
  averageSalaryPerHire: number;
  marketingBudgetChange: number;
}

export interface ScenarioMonthForecast {
  monthIndex: number;
  monthName: string;
  revenue: number;
  operatingExpenses: number;
  gatewayFees: number;
  refunds: number;
  netCashFlow: number;
  endingCash: number;
  runwayMonthsRemaining: number;
}

export interface ScenarioResult {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  assumptions: ScenarioAssumptions;
  riskClassification: 'Low' | 'Moderate' | 'High' | 'Critical';
  monthlyProjection: ScenarioMonthForecast[];
  summary: {
    finalCashBalance: number;
    cashDiffFromBaseline: number;
    finalRunwayMonths: number;
    runwayDiffMonths: number;
    breakEvenMonth: number | null; // null if never
    cumulativeNetProfit: number;
    confidenceScore: number; // 0-100%
  };
  aiInsight: string;
}
