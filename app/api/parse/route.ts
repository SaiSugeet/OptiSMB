export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return Response.json({ error: 'No PDF file provided' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { extractTextFromPDF } = await import('@/lib/parser');
    const rawText = await extractTextFromPDF(buffer);

    return Response.json({ rawText });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to parse PDF';
    return Response.json({ error: message }, { status: 500 });
  }
}
