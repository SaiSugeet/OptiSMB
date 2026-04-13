'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Dashboard from '@/components/Dashboard';

interface FinancialData {
  transactions: unknown[];
  totalSpend: number;
  totalCredit: number;
  categoryBreakdown: Record<string, number>;
  topMerchants: { merchant: string; total: number }[];
  monthlyTrends: { month: string; totalSpend: number; totalCredit: number }[];
  healthScore: number;
  anomalies: unknown[];
  insights: {
    insights: string[];
    savingsSuggestions: string[];
    riskAlerts: string[];
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<FinancialData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('financialData');
      if (!stored) {
        router.replace('/');
        return;
      }
      const parsed = JSON.parse(stored);
      setData(parsed);
    } catch {
      setError('Failed to load financial data. Please try again.');
    }
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-red-500 font-medium">{error}</p>
          <a href="/" className="mt-4 inline-block text-indigo-600 hover:underline">
            Go back home
          </a>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <p className="text-slate-500">Loading your financial data...</p>
        </div>
      </div>
    );
  }

  return <Dashboard data={data as Parameters<typeof Dashboard>[0]['data']} />;
}
