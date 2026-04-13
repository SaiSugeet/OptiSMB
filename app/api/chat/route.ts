export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { query, context } = body;

    if (!query) {
      return Response.json({ error: 'Query is required' }, { status: 400 });
    }

    const { chatResponse } = await import('@/lib/openrouter');
    const reply = await chatResponse(query, context ?? {});

    return Response.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Chat failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
