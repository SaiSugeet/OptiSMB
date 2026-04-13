const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

function stripMarkdownFences(text: string): string {
  return text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/, '')
    .trim();
}

async function callOpenRouter(systemPrompt: string, userContent: string): Promise<string> {
  const response = await fetch(OPENROUTER_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'AI Financial Co-Pilot',
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || 'deepseek/deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent },
      ],
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter API error ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? '';
}

export interface RawTransaction {
  date: string;
  amount: number;
  merchant: string;
  type: 'credit' | 'debit';
}

export interface CategorizedTransaction extends RawTransaction {
  category: string;
}

export interface FinancialInsights {
  insights: string[];
  savingsSuggestions: string[];
  riskAlerts: string[];
}

export async function parseTransactions(text: string): Promise<RawTransaction[]> {
  const system = `You are a financial data extraction assistant. Extract all transactions from the provided bank statement text and return them as a JSON array. Each transaction must have: date (YYYY-MM-DD), amount (number, always positive), merchant (string), type ("credit" or "debit"). Return ONLY a valid JSON array, no markdown, no explanation.`;

  const result = await callOpenRouter(system, `Extract all transactions from this bank statement:\n\n${text}`);
  const cleaned = stripMarkdownFences(result);
  const parsed = JSON.parse(cleaned);
  return Array.isArray(parsed) ? parsed : [];
}

export async function categorizeTransactions(
  transactions: RawTransaction[]
): Promise<CategorizedTransaction[]> {
  const categories = ['Rent', 'Inventory', 'Utilities', 'Food', 'Personal', 'Misc'];
  const system = `You are a financial categorization assistant. For each transaction, assign exactly one category from this list: ${categories.join(', ')}. Return the original array with a "category" field added to each object. Return ONLY valid JSON array, no markdown, no explanation.`;

  const result = await callOpenRouter(
    system,
    `Categorize these transactions:\n\n${JSON.stringify(transactions, null, 2)}`
  );
  const cleaned = stripMarkdownFences(result);
  const parsed = JSON.parse(cleaned);
  return Array.isArray(parsed) ? parsed : [];
}

export async function generateInsights(data: {
  transactions: CategorizedTransaction[];
  totalSpend: number;
  categoryBreakdown: Record<string, number>;
  topMerchants: { merchant: string; total: number }[];
  healthScore: number;
  anomalies: CategorizedTransaction[];
}): Promise<FinancialInsights> {
  const system = `You are an expert financial advisor. Analyze the provided financial data and return a JSON object with exactly three keys: "insights" (array of 3-5 bullet point strings), "savingsSuggestions" (array of 3-4 actionable saving tip strings), "riskAlerts" (array of 1-3 risk warning strings). Be specific and reference actual numbers from the data. Return ONLY valid JSON, no markdown, no explanation.`;

  const result = await callOpenRouter(
    system,
    `Analyze this financial data and provide insights:\n\n${JSON.stringify(data, null, 2)}`
  );
  const cleaned = stripMarkdownFences(result);
  const parsed = JSON.parse(cleaned);
  return {
    insights: parsed.insights ?? [],
    savingsSuggestions: parsed.savingsSuggestions ?? [],
    riskAlerts: parsed.riskAlerts ?? [],
  };
}

export async function chatResponse(
  userQuery: string,
  context: object
): Promise<string> {
  const system = `You are an AI financial advisor assistant. Answer the user's question based on the provided financial data context. Be specific, helpful, and reference actual numbers from the context. Keep responses concise and actionable.`;

  const result = await callOpenRouter(
    system,
    `Financial data context:\n${JSON.stringify(context, null, 2)}\n\nUser question: ${userQuery}`
  );
  return result;
}
