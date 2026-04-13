import path from 'path';
import fs from 'fs';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { parseTransactions, categorizeTransactions, generateInsights } = await import('@/lib/openrouter');
    const { analyzeTransactions } = await import('@/lib/analyzer');

    let transactions;

    if (body.useDemoData) {
      const demoIndex = body.demoIndex ?? 0;
      const demoFiles = ['demo1.json', 'demo2.json', 'demo3.json'];
      const filePath = path.join(process.cwd(), 'sample-data', demoFiles[demoIndex] ?? 'demo1.json');
      const raw = fs.readFileSync(filePath, 'utf-8');
      const demoData = JSON.parse(raw);
      transactions = demoData.transactions;
    } else if (body.rawText) {
      const rawTransactions = await parseTransactions(body.rawText);
      transactions = await categorizeTransactions(rawTransactions);
    } else {
      return Response.json({ error: 'Provide rawText or useDemoData' }, { status: 400 });
    }

    const analysis = analyzeTransactions(transactions);

    const insights = await generateInsights({
      transactions,
      totalSpend: analysis.totalSpend,
      categoryBreakdown: analysis.categoryBreakdown,
      topMerchants: analysis.topMerchants,
      healthScore: analysis.healthScore,
      anomalies: analysis.anomalies,
    });

    return Response.json({
      transactions,
      ...analysis,
      insights,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Analysis failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
