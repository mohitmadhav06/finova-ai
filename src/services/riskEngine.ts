import { RiskAlert } from '../types/intelligence';
import { FinancialSummaryKPIs } from '../types/finance';
import { BusinessProfile } from '../types/auth';

export interface PriorityActionItem {
  id: string;
  title: string;
  category: string;
  urgency: 'critical' | 'high' | 'medium';
  estimatedImpact: number;
  reason: string;
  recommendedAction: string;
  actionCtaLabel: string;
  targetModule: 'intelligence' | 'aicfo' | 'cashflow' | 'transactions' | 'settings';
}

export class RiskEngine {
  /**
   * Computes the overall Financial Health Score (0 - 100)
   */
  static computeHealthScore(kpis: FinancialSummaryKPIs, business: BusinessProfile): {
    score: number;
    rating: 'Excellent' | 'Good' | 'Fair' | 'At Risk';
    reasons: string[];
  } {
    let score = 85;
    const reasons: string[] = [];

    // Runway evaluation
    if (kpis.cashRunwayMonths >= 6) {
      score += 5;
      reasons.push('Comfortable cash runway (> 6 months)');
    } else if (kpis.cashRunwayMonths < 3) {
      score -= 20;
      reasons.push('Critically low runway (< 3 months)');
    }

    // Payment Success Rate
    if (kpis.paymentSuccessRate >= 92) {
      score += 5;
      reasons.push('Healthy payment success rate (> 92%)');
    } else if (kpis.paymentSuccessRate < 85) {
      score -= 15;
      reasons.push('Elevated payment gateway dropouts');
    }

    // Refund Rate
    if (kpis.refundRate > 5) {
      score -= 15;
      reasons.push('Refund rate exceeds 5% safety threshold');
    }

    // Cash Buffer vs Safety Threshold
    if (kpis.availableBalance < business.safetyCashThreshold) {
      score -= 10;
      reasons.push('Cash balance below designated safety buffer');
    }

    score = Math.min(100, Math.max(10, score));

    let rating: 'Excellent' | 'Good' | 'Fair' | 'At Risk' = 'Good';
    if (score >= 90) rating = 'Excellent';
    else if (score >= 75) rating = 'Good';
    else if (score >= 60) rating = 'Fair';
    else rating = 'At Risk';

    return { score, rating, reasons };
  }

  /**
   * Evaluates and returns Today's #1 Top Priority Item
   */
  static getTopPriorityItem(alerts: RiskAlert[], kpis: FinancialSummaryKPIs): PriorityActionItem {
    const activeAlerts = alerts.filter(a => a.status === 'active');
    const criticalAlert = activeAlerts.find(a => a.severity === 'critical') || activeAlerts.find(a => a.severity === 'high');

    if (criticalAlert) {
      return {
        id: criticalAlert.id,
        title: criticalAlert.title,
        category: 'Gateway Anomaly',
        urgency: criticalAlert.severity as any,
        estimatedImpact: criticalAlert.estimatedImpact,
        reason: criticalAlert.aiAnalysis.whyItHappened,
        recommendedAction: criticalAlert.aiAnalysis.recommendedAction,
        actionCtaLabel: 'Deploy Automated Recovery',
        targetModule: 'intelligence',
      };
    }

    if (kpis.pendingSettlements > 200000) {
      return {
        id: 'prio_settlement',
        title: 'Review ₹3.4L in Pending Razorpay Settlements',
        category: 'Cash Flow Velocity',
        urgency: 'medium',
        estimatedImpact: kpis.pendingSettlements,
        reason: 'Bank holiday settlement queue clearing tomorrow.',
        recommendedAction: 'Verify pending UTRs and ensure payroll disbursement schedule aligns.',
        actionCtaLabel: 'View Cash Flow',
        targetModule: 'cashflow',
      };
    }

    return {
      id: 'prio_default',
      title: 'Run Q3 Scenario Lab Growth Simulation',
      category: 'Strategic Planning',
      urgency: 'medium',
      estimatedImpact: 150000,
      reason: 'Stable baseline cash runway permits hiring 2 additional engineers.',
      recommendedAction: 'Simulate hiring costs and new product launch revenue in Scenario Lab.',
      actionCtaLabel: 'Open Scenario Lab',
      targetModule: 'aicfo',
    };
  }
}
