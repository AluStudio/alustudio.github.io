/**
 * Alu Studio site Worker.
 *
 * Runs BEFORE static assets (assets.run_worker_first: true in wrangler.jsonc),
 * so every request hits this handler first. Responsibilities, in order:
 *
 *   1. Canonical origin -> https://alu-studio.com, 301, path + query
 *      preserved (upgrades http, and folds www into the apex host).
 *   2. / -> /home/, 301 (root landing redirect), and retired page URLs ->
 *      their replacement page, 301 (MOVED_PATHS).
 *   3. Everything else -> served from the ASSETS binding (the `_site/` build);
 *      its 307 that adds a missing trailing slash becomes a 301.
 *   4. Asset 404 -> real 404.html body, real 404 status (no client-side
 *      redirect script — replaces the old GitHub Pages 404.html SPA-fallback
 *      hack, which is no longer needed now that every route has a real
 *      index.html file).
 *   5. Cache / security headers applied to every response.
 *
 * See docs/specs/hosting.md §Worker 規則 for the reviewed design.
 * Locked by critic review: no `_redirects`/`_headers` files — Cloudflare
 * static assets does not support host-level (www -> apex) redirects there,
 * so all redirect and header logic lives here instead.
 */

const APEX_HOST = "alu-studio.com";
const WWW_HOST = "www.alu-studio.com";

// Vite emits content-hashed filenames for build assets (e.g. index-B3f9x1kQ.js).
// Anything matching this is safe to cache forever.
const HASHED_ASSET_RE = /-[A-Za-z0-9_-]{8,}\.(js|css|woff2?|png|jpe?g|svg|webp|avif|ico)$/i;

// Retired page URLs that search engines already indexed, mapped to the page
// that now answers the same question. Keys are canonical trailing-slash paths.
// The DingPOS language prefixes live when the FAQ articles below were retired. Frozen: a later language never had those URLs.
const RETIRED_FAQ_PREFIXES = ["", "zh-hant/", "zh-hans/", "ja/", "th/", "ko/", "vi/", "id/", "es/", "fr/", "de/", "pt-br/", "it/", "nl/", "ms/", "tr/",
  "sv/", "da/", "nb/", "fi/", "et/", "el/", "hu/", "bg/", "sq/", "ka/", "mn/", "uz/", "km/", "lo/", "hi/", "bn/"];

const MOVED_PATHS = new Map([
  // DingPOS 2.0 shipped these roadmap items; the FAQ now documents the feature.
  ["/dingpos/support/roadmap-purchase-orders/", "/dingpos/support/purchase-orders/"],
  ["/dingpos/support/roadmap-returns-exchanges/", "/dingpos/support/returns-exchanges/"],
  // German guides withdrawn (owner, 2026-10-26): the de site has no guides section.
  ["/dingpos/de/guides/", "/dingpos/de/"],
  ["/dingpos/de/guides/payment-processing-fees-germany/", "/dingpos/de/"],
  // DingPOS 3.4 removed Data Import.
  ...RETIRED_FAQ_PREFIXES.map((prefix) => [`/dingpos/${prefix}support/import-csv/`, `/dingpos/${prefix}support/`]),
  // "Advanced reports" stopped being a separate idea once every plan got all of Stats; its Compare half became compare-periods.
  ...RETIRED_FAQ_PREFIXES.map((prefix) => [`/dingpos/${prefix}support/advanced-reports/`, `/dingpos/${prefix}support/compare-periods/`]),
]);

export default {
  async fetch(request, env, _ctx) {
    const url = new URL(request.url);

    // 1. Canonical origin: force https AND the apex host in ONE redirect.
    //    Combining them matters: the GitHub Pages 301 from the old domain
    //    lands on http://alu-studio.com/... (GitHub cannot emit an https
    //    Location for a domain whose DNS it does not control), so without
    //    the http upgrade visitors would terminate on plaintext while every
    //    canonical/og:url on the page declares https — a self-contradicting
    //    signal. Handling both here also keeps http://www... to a single
    //    hop instead of two.
    if (url.protocol === "http:" || url.hostname === WWW_HOST) {
      url.protocol = "https:";
      url.hostname = APEX_HOST;
      return Response.redirect(url.toString(), 301);
    }

    // 2. root -> /home/
    if (url.pathname === "/") {
      url.pathname = "/home/";
      return Response.redirect(url.toString(), 301);
    }

    const movedTo = MOVED_PATHS.get(url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`);
    if (movedTo) {
      url.pathname = movedTo;
      return Response.redirect(url.toString(), 301);
    }

    // 3. static assets
    const assetResponse = await env.ASSETS.fetch(request);

    // The binding adds a missing trailing slash with a 307, and Google keeps
    // the slashless source URL in its index behind a temporary redirect.
    if (assetResponse.status === 307) {
      const location = new URL(assetResponse.headers.get("location"), url);
      if (location.pathname === `${url.pathname}/`) {
        url.pathname = location.pathname;
        return Response.redirect(url.toString(), 301);
      }
    }

    // 4. true 404 (assets binding returns 404 with no useful body for
    //    unmatched paths; not_found_handling is intentionally left unset
    //    ("none") in wrangler.jsonc so we can own the 404 response here)
    if (assetResponse.status === 404) {
      const notFoundAsset = await env.ASSETS.fetch(new URL("/404.html", request.url));
      const body = notFoundAsset.ok ? notFoundAsset.body : "Not Found";
      return applyHeaders(
        new Response(body, { status: 404, headers: notFoundAsset.headers }),
        url,
      );
    }

    // 5. headers
    return applyHeaders(assetResponse, url);
  },
};

function applyHeaders(response, url) {
  const headers = new Headers(response.headers);

  if (HASHED_ASSET_RE.test(url.pathname)) {
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
  } else if (url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    headers.set("Cache-Control", "no-cache");
  }

  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "DENY");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
