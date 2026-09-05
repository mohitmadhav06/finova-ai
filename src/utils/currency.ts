/**
 * Formats numbers into Indian Rupee (₹) notations
 * Supports full formatting, Lakhs (L), and Crores (Cr).
 */

export function formatINR(amount: number, options?: { compact?: boolean; hideDecimals?: boolean; sign?: boolean }): string {
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const signPrefix = isNegative ? '-₹' : options?.sign && amount > 0 ? '+₹' : '₹';

  if (options?.compact) {
    if (absAmount >= 10000000) {
      // Crores (1 Cr = 1,00,00,000)
      const inCr = (absAmount / 10000000).toFixed(2);
      return `${signPrefix}${inCr} Cr`;
    }
    if (absAmount >= 100000) {
      // Lakhs (1 L = 1,00,000)
      const inLakhs = (absAmount / 100000).toFixed(2);
      return `${signPrefix}${inLakhs} L`;
    }
    if (absAmount >= 1000) {
      const inK = (absAmount / 1000).toFixed(1);
      return `${signPrefix}${inK} K`;
    }
  }

  // Standard Indian numbering system (e.g. 12,34,567)
  const parts = absAmount.toFixed(options?.hideDecimals ? 0 : 2).split('.');
  let lastThree = parts[0].substring(parts[0].length - 3);
  const otherNumbers = parts[0].substring(0, parts[0].length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  const decimals = !options?.hideDecimals && parts.length > 1 ? `.${parts[1]}` : '';

  return `${signPrefix}${formatted}${decimals}`;
}

export function formatPercent(value: number, options?: { showSign?: boolean; decimals?: number }): string {
  const decimals = options?.decimals ?? 1;
  const formatted = Math.abs(value).toFixed(decimals);
  if (options?.showSign) {
    return value > 0 ? `+${formatted}%` : value < 0 ? `-${formatted}%` : `${formatted}%`;
  }
  return `${value < 0 ? '-' : ''}${formatted}%`;
}
