/**
 * D4RKRYZ — Cloudflare Workers Edge Entry
 * Serves static assets with strict production security headers and ephemeral telemetry.
 */

function withSecurityHeaders(response, extra = {}) {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=()');
  for (const [k, v] of Object.entries(extra)) {
    headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return withSecurityHeaders(Response.json({ error: 'Method Not Allowed' }, { status: 405 }), {
          Allow: 'GET, HEAD',
          'Cache-Control': 'no-store'
        });
      }
      const resp = Response.json({
        studio: 'D4RKRYZ',
        version: '6.0',
        theme: 'japanese-cybertech-minimal',
        status: 'nominal',
        runtime: 'cloudflare-workers'
      });
      return withSecurityHeaders(
        request.method === 'HEAD'
          ? new Response(null, { status: resp.status, headers: resp.headers })
          : resp,
        { 'Cache-Control': 'no-store' }
      );
    }

    const assetResp = await env.ASSETS.fetch(request);
    return withSecurityHeaders(assetResp);
  }
};
