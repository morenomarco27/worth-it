/**
 * Cloudflare Worker quote proxy example.
 * Store MARKET_API_KEY as a Worker secret. Do not commit it.
 * This example uses Alpha Vantage GLOBAL_QUOTE; replace provider logic as needed.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const symbol = (url.searchParams.get("symbol") || "").toUpperCase().replace(/[^A-Z0-9.-]/g, "");
    if (!symbol) return json({ error: "Missing symbol" }, 400);
    if (!env.MARKET_API_KEY) return json({ error: "Server key is not configured" }, 500);
    const api = new URL("https://www.alphavantage.co/query");
    api.searchParams.set("function", "GLOBAL_QUOTE"); api.searchParams.set("symbol", symbol); api.searchParams.set("apikey", env.MARKET_API_KEY);
    const response = await fetch(api.toString(), { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!response.ok) return json({ error: "Market provider failed" }, 502);
    const data = await response.json();
    const price = Number(data?.["Global Quote"]?.["05. price"]);
    if (!(price > 0)) return json({ error: "No quote available", providerResponse: data?.Note || data?.Information || null }, 404);
    return json({ symbol, price, timestamp: new Date().toISOString() }, 200, { "Cache-Control": "public, max-age=300" });
  }
};
function json(body, status=200, extra={}) { return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "access-control-allow-origin": "*", ...extra } }); }
