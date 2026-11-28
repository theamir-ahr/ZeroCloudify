interface PagesContext {
  request: Request;
}

export async function onRequestGet(_context: PagesContext): Promise<Response> {
  return new Response(
    JSON.stringify({
      status: 'ok',
      engine: 'ZeroCloudify Cloudflare Edge Function',
      version: '2.5.0',
      isolatedHeaders: false,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    }
  );
}
