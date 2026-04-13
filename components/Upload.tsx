'use client';

import { useRef, useState } from 'react';

interface UploadProps {
  onAnalysisComplete: (data: unknown) => void;
}

export default function Upload({ onAnalysisComplete }: UploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDemo, setSelectedDemo] = useState<number | null>(null);

  const demoOptions = [
    { index: 0, label: 'Sample 1 — Retail Business (Mumbai)' },
    { index: 1, label: 'Sample 2 — Freelancer (Bengaluru)' },
    { index: 2, label: 'Sample 3 — Restaurant Owner (Delhi)' },
  ];

  async function handleFileUpload(file: File) {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const parseRes = await fetch('/api/parse', { method: 'POST', body: formData });
      const parseData = await parseRes.json();
      if (!parseRes.ok) throw new Error(parseData.error ?? 'PDF parsing failed');

      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText: parseData.rawText }),
      });
      const analyzeData = await analyzeRes.json();
      if (!analyzeRes.ok) throw new Error(analyzeData.error ?? 'Analysis failed');

      onAnalysisComplete(analyzeData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLoad(demoIndex: number) {
    setLoading(true);
    setError(null);
    setSelectedDemo(demoIndex);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ useDemoData: true, demoIndex }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Demo load failed');
      onAnalysisComplete(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setSelectedDemo(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* PDF Upload Card */}
      <div
        className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all"
        onClick={() => !loading && fileInputRef.current?.click()}
      >
        <div className="text-5xl mb-4">📄</div>
        <p className="text-xl font-semibold text-slate-700">Upload Bank Statement PDF</p>
        <p className="text-slate-400 mt-2 text-sm">Click to select a PDF or drag and drop</p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileUpload(file);
          }}
        />
        <button
          className="mt-6 px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
          disabled={loading}
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
        >
          {loading ? 'Processing...' : 'Upload PDF'}
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-slate-200" />
        <span className="text-slate-400 text-sm font-medium">or try a demo</span>
        <div className="flex-1 h-px bg-slate-200" />
      </div>

      {/* Demo Options */}
      <div className="grid gap-3">
        {demoOptions.map((demo) => (
          <button
            key={demo.index}
            onClick={() => handleDemoLoad(demo.index)}
            disabled={loading}
            className={`flex items-center justify-between px-6 py-4 rounded-xl border-2 font-medium transition-all disabled:opacity-50 ${
              selectedDemo === demo.index && loading
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700'
            }`}
          >
            <span>{demo.label}</span>
            {selectedDemo === demo.index && loading ? (
              <span className="text-indigo-500 text-sm animate-pulse">Analyzing...</span>
            ) : (
              <span className="text-slate-400">→</span>
            )}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Global Loading Overlay */}
      {loading && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl text-blue-700 text-sm text-center">
          <div className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            AI is analyzing your financial data — this may take 15–30 seconds...
          </div>
        </div>
      )}
    </div>
  );
}
