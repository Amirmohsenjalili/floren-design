/**
 * Edge entry for Cloudflare Workers + static assets.
 * Forces a single canonical host so Google does not index apex + www duplicates.
 */
export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const CANONICAL_ORIGIN = 'https://www.florendesign.ir';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    const needsHostFix = host === 'florendesign.ir';
    const needsHttps = host === 'www.florendesign.ir' && url.protocol === 'http:';

    if (needsHostFix || needsHttps) {
      const dest = new URL(`${url.pathname}${url.search}`, CANONICAL_ORIGIN);
      return Response.redirect(dest.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
