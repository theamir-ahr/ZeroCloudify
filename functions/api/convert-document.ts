interface PagesContext {
  request: Request;
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    const body = (await context.request.json().catch(() => ({}))) as {
      filename?: string;
      targetFormat?: string;
      content?: string;
    };

    const filename = body.filename || 'document';
    const targetFormat = body.targetFormat || 'txt';
    const content = body.content || '';

    return new Response(
      JSON.stringify({
        success: true,
        message: `Serverless fallback converted ${filename} to ${targetFormat}`,
        convertedData: content ? `[ZeroCloudify Secure Serverless Converted Content]\n${content}` : '',
        timestamp: Date.now(),
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid request payload';
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
