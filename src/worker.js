const origin = 'https://pingdongyeshi.com';
const travelMapRoutes = new Set(['/travel-map/', '/en/travel-map/']);
const routes = new Set([
  '/',
  '/en/',
  ...travelMapRoutes,
  // 主題總頁
  '/food/',
  '/transport/',
  '/hours/',
  '/en/food/',
  '/en/transport/',
  '/en/hours/',
  // 美食子頁
  '/food/pingtung-meatballs/',
  '/food/chicken-rice/',
  '/food/shantou-hotpot/',
  '/food/mushroom-pork-soup/',
  '/food/aiyu-and-desserts/',
  '/food/late-night-food/',
  '/food/pingtung-night-markets/',
  '/food/wandan-night-market/',
  '/food/vegetarian-and-dietary/',
  '/food/eating-on-a-budget/',
  '/food/first-visit-order/',
  '/en/food/pingtung-meatballs/',
  '/en/food/chicken-rice/',
  '/en/food/shantou-hotpot/',
  '/en/food/mushroom-pork-soup/',
  '/en/food/aiyu-and-desserts/',
  '/en/food/late-night-food/',
  '/en/food/pingtung-night-markets/',
  '/en/food/wandan-night-market/',
  '/en/food/vegetarian-and-dietary/',
  '/en/food/eating-on-a-budget/',
  '/en/food/first-visit-order/',
  // 交通與時段子頁
  '/transport/pingtung-station-walk/',
  '/transport/parking-guide/',
  '/transport/from-kaohsiung/',
  '/transport/thsr-zuoying-transfer/',
  '/transport/pingtung-city-bus/',
  '/transport/pingtung-transfer-station/',
  '/transport/from-kaohsiung-airport/',
  '/transport/scooter-and-bike/',
  '/transport/drop-off-and-pickup/',
  '/visit/best-time-to-visit/',
  '/visit/how-long-to-stay/',
  '/visit/rainy-day-plan/',
  '/visit/accessibility-and-needs/',
  '/en/transport/pingtung-station-walk/',
  '/en/transport/parking-guide/',
  '/en/transport/from-kaohsiung/',
  '/en/transport/thsr-zuoying-transfer/',
  '/en/transport/pingtung-city-bus/',
  '/en/transport/pingtung-transfer-station/',
  '/en/transport/from-kaohsiung-airport/',
  '/en/transport/scooter-and-bike/',
  '/en/transport/drop-off-and-pickup/',
  '/en/visit/best-time-to-visit/',
  '/en/visit/how-long-to-stay/',
  '/en/visit/rainy-day-plan/',
  '/en/visit/accessibility-and-needs/',
  // 周邊景點子頁
  '/nearby/shengli-star-village/',
  '/nearby/pingtung-1936/',
  '/nearby/pingtung-park/',
  '/nearby/pingtung-west-market/',
  '/nearby/pingtung-art-museum/',
  '/nearby/pingtung-main-library/',
  '/nearby/pingtung-county-park/',
  '/nearby/ci-feng-temple/',
  '/nearby/wanjin-basilica/',
  '/nearby/chaozhou-town/',
  '/nearby/dapeng-bay/',
  '/en/nearby/shengli-star-village/',
  '/en/nearby/pingtung-1936/',
  '/en/nearby/pingtung-park/',
  '/en/nearby/pingtung-west-market/',
  '/en/nearby/pingtung-art-museum/',
  '/en/nearby/pingtung-main-library/',
  '/en/nearby/pingtung-county-park/',
  '/en/nearby/ci-feng-temple/',
  '/en/nearby/wanjin-basilica/',
  '/en/nearby/chaozhou-town/',
  '/en/nearby/dapeng-bay/',
  // 行程子頁
  '/itineraries/pingtung-half-day/',
  '/itineraries/pingtung-one-day/',
  '/itineraries/pingtung-two-day/',
  '/itineraries/kaohsiung-day-trip/',
  '/itineraries/family-with-kids/',
  '/en/itineraries/pingtung-half-day/',
  '/en/itineraries/pingtung-one-day/',
  '/en/itineraries/pingtung-two-day/',
  '/en/itineraries/kaohsiung-day-trip/',
  '/en/itineraries/family-with-kids/'
]);
export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.hostname === 'www.pingdongyeshi.com' || (u.hostname === 'pingdongyeshi.com' && u.protocol === 'http:')) {
      return new Response(null, { status: 308, headers: { Location: origin + u.pathname + u.search } });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
    const clean = u.pathname.replace(/index\.html$/, '').replace(/\/+$/, '') + '/';
    if (routes.has(clean) && clean !== u.pathname) return new Response(null, { status: 308, headers: { Location: clean + u.search } });
    const response = await env.ASSETS.fetch(request);
    const errorAlias = /^\/(?:en\/)?404(?:\.html|\/)?$/.test(u.pathname);
    if (response.status !== 404 && !errorAlias) {
      const body = request.method === 'HEAD' ? null : response.body;
      if (travelMapRoutes.has(u.pathname) && response.ok) {
        // Keep Cloudflare from automatically injecting a Web Analytics beacon on these pages.
        const headers = new Headers(response.headers);
        const cacheControl = headers.get('Cache-Control');
        headers.set('Cache-Control', cacheControl ? `${cacheControl}, no-transform` : 'public, no-transform');
        return new Response(body, { status: response.status, statusText: response.statusText, headers });
      }
      return request.method === 'HEAD' ? new Response(null, response) : response;
    }
    // Fetch the canonical asset path, not /404.html: ASSETS can redirect file aliases.
    const error = await env.ASSETS.fetch(new Request(new URL('/404', u), { method: 'GET' }));
    const raw = error.status >= 300 && error.status < 400 ? '' : await error.text();
    const body = raw || '<!doctype html><html lang="en"><head><meta name="robots" content="noindex,follow"><title>Page not found · Pingtung Night Market</title></head><body><h1>404 · Page not found</h1><a href="/">中文</a> · <a href="/en/">English</a></body></html>';
    const headers = new Headers({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, follow' });
    return new Response(request.method === 'HEAD' ? null : body, { status: 404, headers });
  }
};
