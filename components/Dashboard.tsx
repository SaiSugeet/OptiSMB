'use client';

import Charts from './Charts';
import Insights from './Insights';
import Chat from './Chat';

interface Transaction {
  date: string;
  amount: number;
  merchant: string;
  type: 'credit' | 'debit';
  category: string;
}

interface DashboardData {
  transactions: Transaction[];
  totalSpend: number;
  totalCredit: number;
  categoryBreakdown: Record<string, number>;
  topMerchants: { merchant: string; total: number }[];
  monthlyTrends: { month: string; totalSpend: number; totalCredit: number }[];
  healthScore: number;
  anomalies: Transaction[];
  insights: {
    insights: string[];
    savingsSuggestions: string[];
    riskAlerts: string[];
  };
}

function scoreColor(score: number) {
  if (score >= 75) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-500';
  return 'text-red-500';
}

function scoreLabel(score: number) {
  if (score >= 75) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 45) return 'Fair';
  return 'Needs Attention';
}

function scoreBg(score: number) {
  if (score >= 75) return 'bg-emerald-50 border-emerald-200';
  if (score >= 50) return 'bg-amber-50 border-amber-200';
  return 'bg-red-50 border-red-200';
}

const CATEGORY_ICONS: Record<string, string> = {
  Rent: '🏠',
  Inventory: '📦',
  Utilities: '⚡',
  Food: '🍔',
  Personal: '👤',
  Misc: '🔧',
};

export default function Dashboard({ data }: { data: DashboardData }) {
  const chatContext = {
    totalSpend: data.totalSpend,
    totalCredit: data.totalCredit,
    categoryBreakdown: data.categoryBreakdown,
    topMerchants: data.topMerchants,
    healthScore: data.healthScore,
    anomaliesCount: data.anomalies.length,
    monthlyTrends: data.monthlyTrends,
    transactionCount: data.transactions.length,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-lg font-bold">O</div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">OptiSMB</h1>
              <p className="text-xs text-slate-400">{data.transactions.length} transactions analyzed</p>
            </div>
          </div>
          <a
            href="/"
            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
          >
            ← New Analysis
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Total Spending</p>
            <p className="text-2xl font-bold text-red-500">
              ₹{data.totalSpend.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-400 mt-1">debits this period</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Total Income</p>
            <p className="text-2xl font-bold text-emerald-500">
              ₹{data.totalCredit.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-400 mt-1">credits this period</p>
          </div>

          <div className={`rounded-2xl shadow-sm border p-5 ${scoreBg(data.healthScore)}`}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Health Score</p>
            <p className={`text-2xl font-bold ${scoreColor(data.healthScore)}`}>
              {data.healthScore}
              <span className="text-base font-normal">/100</span>
            </p>
            <p className={`text-xs mt-1 font-medium ${scoreColor(data.healthScore)}`}>
              {scoreLabel(data.healthScore)}
            </p>
          </div>

          <div className={`rounded-2xl shadow-sm border p-5 ${data.anomalies.length > 0 ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-100'}`}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Active Alerts</p>
            <p className={`text-2xl font-bold ${data.anomalies.length > 0 ? 'text-amber-600' : 'text-slate-600'}`}>
              {data.anomalies.length}
            </p>
            <p className={`text-xs mt-1 ${data.anomalies.length > 0 ? 'text-amber-600' : 'text-slate-400'}`}>
              {data.anomalies.length > 0 ? 'anomalies detected' : 'all clear'}
            </p>
          </div>
        </div>

        {/* Charts */}
        <Charts
          categoryBreakdown={data.categoryBreakdown}
          monthlyTrends={data.monthlyTrends}
        />

        {/* Insights */}
        <Insights insights={data.insights} anomalies={data.anomalies} />

        {/* Top Merchants */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Top Merchants by Spend</h3>
          <div className="space-y-3">
            {data.topMerchants.map((m, i) => {
              const pct = Math.round((m.total / data.totalSpend) * 100);
              return (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-sm font-bold text-slate-400 w-4">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{m.merchant}</span>
                      <span className="text-sm font-bold text-slate-800">
                        ₹{m.total.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 w-10 text-right">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-800">Transaction History</h3>
            <p className="text-sm text-slate-400 mt-1">All {data.transactions.length} transactions</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wide">Date</th>
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wide">Merchant</th>
                  <th className="text-left py-3 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wide">Category</th>
                  <th className="text-right py-3 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
                  <th className="text-center py-3 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wide">Type</th>
                </tr>
              </thead>
              <tbody>
                {data.transactions.map((tx, i) => (
                  <tr
                    key={i}
                    className={`border-b border-slate-50 hover:bg-slate-50/50 transition-colors ${
                      data.anomalies.some(
                        (a) => a.merchant === tx.merchant && a.amount === tx.amount && a.date === tx.date
                      )
                        ? 'bg-amber-50/50'
                        : ''
                    }`}
                  >
                    <td className="py-3 px-6 text-sm text-slate-500">{tx.date}</td>
                    <td className="py-3 px-6 text-sm font-medium text-slate-700">
                      {tx.merchant}
                      {data.anomalies.some(
                        (a) => a.merchant === tx.merchant && a.amount === tx.amount && a.date === tx.date
                      ) && (
                        <span className="ml-2 text-amber-500 text-xs">⚠ unusual</span>
                      )}
                    </td>
                    <td className="py-3 px-6 text-sm text-slate-500">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 rounded-md">
                        <span>{CATEGORY_ICONS[tx.category] ?? '•'}</span>
                        {tx.category}
                      </span>
                    </td>
                    <td className={`py-3 px-6 text-sm font-bold text-right ${tx.type === 'credit' ? 'text-emerald-600' : 'text-red-500'}`}>
                      {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-6 text-center">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          tx.type === 'credit'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-600'
                        }`}
                      >
                        {tx.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chat */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-4">Ask Your Financial Assistant</h3>
          <Chat context={chatContext} />
        </div>
      </main>
    </div>
  );
}
