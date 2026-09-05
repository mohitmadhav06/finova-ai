import React from 'react';
import { ArrowUpRight, ArrowDownRight, HelpCircle } from 'lucide-react';
import { Card } from './Card';
import { cn } from './Card';

interface StatMetricProps {
  title: string;
  value: string;
  subValue?: string;
  changePct?: number;
  changeLabel?: string;
  trend?: 'up' | 'down' | 'neutral';
  tooltip?: string;
  icon?: React.ReactNode;
  highlight?: boolean;
  whyInsight?: string; // Finova Causality explanation
}

export const StatMetric: React.FC<StatMetricProps> = ({
  title,
  value,
  subValue,
  changePct,
  changeLabel = 'vs prev period',
  trend,
  tooltip,
  icon,
  highlight,
  whyInsight,
}) => {
  const isPositive = trend === 'up' || (changePct !== undefined && changePct > 0);
  const isNegative = trend === 'down' || (changePct !== undefined && changePct < 0);

  return (
    <Card
      hover
      className={cn(
        'relative overflow-hidden group transition-all duration-200',
        highlight && 'border-brand-500/40 bg-gradient-to-br from-brand-950/40 via-slate-900 to-slate-900 shadow-brand-500/5'
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <span>{title}</span>
          {tooltip && (
            <div className="group/tip relative inline-block">
              <HelpCircle className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer" />
              <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tip:block w-48 p-2 bg-slate-950 border border-slate-800 text-[11px] text-slate-300 rounded-lg shadow-xl z-30">
                {tooltip}
              </div>
            </div>
          )}
        </div>
        {icon && (
          <div className="p-2 rounded-lg bg-slate-800/80 text-brand-400 group-hover:bg-brand-500/20 group-hover:text-brand-300 transition-colors">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-2xl font-bold tracking-tight text-white">{value}</div>
        {subValue && <div className="text-xs text-slate-400">{subValue}</div>}
      </div>

      {(changePct !== undefined || changeLabel) && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs">
          {changePct !== undefined && (
            <span
              className={cn(
                'inline-flex items-center font-semibold px-1.5 py-0.5 rounded',
                isPositive && 'bg-emerald-500/10 text-emerald-400',
                isNegative && 'bg-rose-500/10 text-rose-400',
                !isPositive && !isNegative && 'bg-slate-800 text-slate-400'
              )}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
              ) : isNegative ? (
                <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
              ) : null}
              {Math.abs(changePct)}%
            </span>
          )}
          <span className="text-slate-500 text-[11px]">{changeLabel}</span>
        </div>
      )}

      {/* Finova Causality Badge ("Why it happened") */}
      {whyInsight && (
        <div className="mt-3 pt-2.5 border-t border-slate-800/70 text-[11px] text-slate-400 flex items-start gap-1.5">
          <span className="font-semibold text-brand-400 shrink-0">Why:</span>
          <span className="line-clamp-2 leading-relaxed">{whyInsight}</span>
        </div>
      )}
    </Card>
  );
};
