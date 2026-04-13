import type { CategorizedTransaction } from './openrouter';

export interface MonthlyTrend {
  month: string;
  totalSpend: number;
  totalCredit: number;
}

export interface AnalysisResult {
  totalSpend: number;
  totalCredit: number;
  categoryBreakdown: Record<string, number>;
  topMerchants: { merchant: string; total: number }[];
  monthlyTrends: MonthlyTrend[];
  healthScore: number;
  anomalies: CategorizedTransaction[];
}

export function analyzeTransactions(transactions: CategorizedTransaction[]): AnalysisResult {
  const debits = transactions.filter((t) => t.type === 'debit');
  const credits = transactions.filter((t) => t.type === 'credit');

  const totalSpend = debits.reduce((sum, t) => sum + t.amount, 0);
  const totalCredit = credits.reduce((sum, t) => sum + t.amount, 0);

  // Category breakdown (debits only)
  const categoryBreakdown: Record<string, number> = {};
  for (const t of debits) {
    categoryBreakdown[t.category] = (categoryBreakdown[t.category] ?? 0) + t.amount;
  }

  // Top 5 merchants by spend
  const merchantMap: Record<string, number> = {};
  for (const t of debits) {
    merchantMap[t.merchant] = (merchantMap[t.merchant] ?? 0) + t.amount;
  }
  const topMerchants = Object.entries(merchantMap)
    .map(([merchant, total]) => ({ merchant, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  // Monthly trend
  const monthMap: Record<string, { spend: number; credit: number }> = {};
  for (const t of transactions) {
    const month = t.date.slice(0, 7); // YYYY-MM
    if (!monthMap[month]) monthMap[month] = { spend: 0, credit: 0 };
    if (t.type === 'debit') monthMap[month].spend += t.amount;
    else monthMap[month].credit += t.amount;
  }
  const monthlyTrends: MonthlyTrend[] = Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, { spend, credit }]) => ({
      month,
      totalSpend: Math.round(spend),
      totalCredit: Math.round(credit),
    }));

  // Health score (0-100)
  const healthScore = computeHealthScore(categoryBreakdown, totalSpend, transactions.length);

  // Anomaly detection
  const anomalies = detectAnomalies(debits);

  return {
    totalSpend: Math.round(totalSpend),
    totalCredit: Math.round(totalCredit),
    categoryBreakdown: Object.fromEntries(
      Object.entries(categoryBreakdown).map(([k, v]) => [k, Math.round(v)])
    ),
    topMerchants: topMerchants.map((m) => ({ ...m, total: Math.round(m.total) })),
    monthlyTrends,
    healthScore,
    anomalies,
  };
}

function computeHealthScore(
  categoryBreakdown: Record<string, number>,
  totalSpend: number,
  txCount: number
): number {
  if (totalSpend === 0 || txCount === 0) return 50;

  // Penalize high single-category concentration
  const shares = Object.values(categoryBreakdown).map((v) => v / totalSpend);
  const maxShare = Math.max(...shares, 0);

  // HHI-like concentration penalty (0 = perfectly diversified, 1 = all in one)
  const concentrationPenalty = maxShare * 40; // max 40 point penalty

  // Reward more transactions (data richness)
  const diversityBonus = Math.min(txCount / 30, 1) * 10; // max 10 point bonus

  const score = Math.round(100 - concentrationPenalty + diversityBonus);
  return Math.max(0, Math.min(100, score));
}

function detectAnomalies(debits: CategorizedTransaction[]): CategorizedTransaction[] {
  if (debits.length === 0) return [];

  const avg = debits.reduce((s, t) => s + t.amount, 0) / debits.length;
  const anomalySet = new Set<CategorizedTransaction>();

  // Flag transactions > 2× average
  for (const t of debits) {
    if (t.amount > avg * 2) anomalySet.add(t);
  }

  // Flag exact duplicate payments (same merchant + amount + date)
  const seen = new Map<string, CategorizedTransaction>();
  for (const t of debits) {
    const key = `${t.merchant}|${t.amount}|${t.date}`;
    if (seen.has(key)) {
      anomalySet.add(t);
      const prev = seen.get(key)!;
      anomalySet.add(prev);
    } else {
      seen.set(key, t);
    }
  }

  return Array.from(anomalySet);
}
