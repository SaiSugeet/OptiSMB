'use client';

interface InsightsData {
  insights: string[];
  savingsSuggestions: string[];
  riskAlerts: string[];
}

interface AnomalyTransaction {
  date: string;
  amount: number;
  merchant: string;
  type: string;
  category: string;
}

interface InsightsProps {
  insights: InsightsData;
  anomalies: AnomalyTransaction[];
}

export default function Insights({ insights, anomalies }: InsightsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Key Insights */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">💡</span>
          <h3 className="text-lg font-bold text-slate-800">AI Insights</h3>
        </div>
        <ul className="space-y-3">
          {insights.insights.map((insight, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600">
              <span className="text-indigo-500 font-bold shrink-0">•</span>
              <span>{insight}</span>
            </li>
          ))}
          {insights.insights.length === 0 && (
            <li className="text-slate-400 text-sm">No insights available.</li>
          )}
        </ul>
      </div>

      {/* Savings Suggestions */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">💰</span>
          <h3 className="text-lg font-bold text-slate-800">Savings Tips</h3>
        </div>
        <ul className="space-y-3">
          {insights.savingsSuggestions.map((tip, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600">
              <span className="text-emerald-500 font-bold shrink-0">→</span>
              <span>{tip}</span>
            </li>
          ))}
          {insights.savingsSuggestions.length === 0 && (
            <li className="text-slate-400 text-sm">No suggestions available.</li>
          )}
        </ul>
      </div>

      {/* Risk Alerts + Anomalies */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">⚠️</span>
          <h3 className="text-lg font-bold text-slate-800">Risk Alerts</h3>
        </div>
        <ul className="space-y-3">
          {insights.riskAlerts.map((alert, i) => (
            <li key={i} className="flex gap-2 text-sm text-red-600">
              <span className="font-bold shrink-0">!</span>
              <span>{alert}</span>
            </li>
          ))}
          {insights.riskAlerts.length === 0 && (
            <li className="text-slate-400 text-sm">No risk alerts.</li>
          )}
        </ul>

        {anomalies.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
              Anomalous Transactions
            </p>
            <ul className="space-y-2">
              {anomalies.slice(0, 4).map((tx, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 p-2 bg-amber-50 border border-amber-200 rounded-lg text-xs"
                >
                  <span className="text-amber-500 shrink-0 mt-0.5">⚠</span>
                  <div>
                    <p className="font-semibold text-slate-700">{tx.merchant}</p>
                    <p className="text-slate-500">
                      ₹{tx.amount.toLocaleString('en-IN')} on {tx.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
