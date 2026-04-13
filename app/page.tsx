'use client';

import { useRouter } from 'next/navigation';
import Upload from '@/components/Upload';

const features = [
  '📊 Expense Categorization',
  '🔍 Anomaly Detection',
  '💡 Insights',
  '📈 Spending Trends',
  '💬 Chat Assistant',
  '🏆 Health Score',
];

export default function Home() {
  const router = useRouter();

  function handleAnalysisComplete(data: unknown) {
    sessionStorage.setItem('financialData', JSON.stringify(data));
    router.push('/dashboard');
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="w-full border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow">
              O
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">OptiSMB</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 ml-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Powered by AI
            </span>
          </div>

          {/* Feature Pills in header */}
          <div className="flex flex-wrap justify-center sm:justify-end gap-2">
            {features.map((feat) => (
              <span
                key={feat}
                className="px-3 py-1 bg-white/10 text-white/70 text-xs rounded-full border border-white/15 whitespace-nowrap"
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Hero + Upload */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-tight tracking-tight">
            Smart Finances for
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Small Business
            </span>
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto leading-relaxed">
            Upload your bank statement PDF and get instant AI-powered insights, spending analysis,
            anomaly detection, and a personalized financial health score.
          </p>
        </div>

        {/* Upload Card */}
        <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-8">
          <Upload onAnalysisComplete={handleAnalysisComplete} />
        </div>
      </div>
    </main>
  );
}
