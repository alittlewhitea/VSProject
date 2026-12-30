import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, getLocaleFromPathname, withLocalePrefix } from "./i18n/routing";
import { canCacheMarketingRequest, PRIVATE_PAGE_CACHE_CONTROL } from "./lib/marketing-cache-policy";
import { isSearchCrawlerUserAgent, resolveRequestLocale } from "./i18n/locale-preference";
import { siteUrl } from "./lib/site-url";

const DEPLOYMENT_ID = process.env.NEXT_PUBLIC_DEPLOYMENT_ID || process.env.NEXT_DEPLOYMENT_ID || "local";
function withRuntimeHeaders(response: NextResponse, publicPage = false) {
  // Positive cache rules live in next.config: Next hides Flight headers from
  // middleware, so only that earlier layer can safely distinguish raw requests.
  if (!publicPage) {
    response.headers.set("Cache-Control", PRIVATE_PAGE_CACHE_CONTROL);
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
  }
  response.headers.set("X-DreamFace-Deploy", DEPLOYMENT_ID);
  return response;
}

function redirectFromOrigin(url: NextRequest["nextUrl"], headers: Headers, status: 301 | 307 = 307) {
  if (["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    const publicUrl = new URL(siteUrl());
    const publicHost = headers.get("host") === publicUrl.host || headers.get("x-forwarded-host") === publicUrl.host;
    if (publicHost || (process.env.NODE_ENV === "production" && url.protocol === "https:")) {
      publicUrl.pathname = url.pathname;
      publicUrl.search = url.search;
      return NextResponse.redirect(publicUrl, status);
    }
  }
  return NextResponse.redirect(url, status);
}

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const pathname = url.pathname;

  const requestHeaders = new Headers(request.headers);
  const locale = getLocaleFromPathname(pathname) || defaultLocale;
  requestHeaders.set("x-dreamface-locale", locale);
  requestHeaders.set("x-dreamface-pathname", pathname);

  const redirectTargets = new Set(["/", "/price", "/auth", "/billing"]);
  if (redirectTargets.has(pathname) && (request.method === "GET" || request.method === "HEAD")) {
    const redirectUrl = url.clone();
    const isCrawler = isSearchCrawlerUserAgent(request.headers.get("user-agent"));
    const canonicalBotTarget = isCrawler && (pathname === "/" || pathname === "/price");
    const targetLocale = canonicalBotTarget ? defaultLocale : resolveRequestLocale(request.headers);
    redirectUrl.pathname = withLocalePrefix(targetLocale, pathname);
    const response = withRuntimeHeaders(redirectFromOrigin(redirectUrl, request.headers, canonicalBotTarget ? 301 : 307));
    response.headers.set("Vary", "Accept-Language, Cookie, User-Agent");
    response.headers.set("X-DreamFace-Locale-Redirect", "origin");
    return response;
  }

  const mode = url.searchParams.get("mode");

  if ((mode === "image" || mode === "video") && !url.searchParams.has("workflow")) {
    url.searchParams.set("workflow", mode === "image" ? "text-to-image" : "text-to-video");
    return withRuntimeHeaders(redirectFromOrigin(url, request.headers));
  }

  return withRuntimeHeaders(
    NextResponse.next({
      request: {
        headers: requestHeaders
      }
    }),
    process.env.NODE_ENV === "production" && canCacheMarketingRequest(request)
  );
}

export const config = {
  matcher: [
    "/((?!api|studio|admin|gallery|creations|images|fonts|favicon.ico|_next|.*\\..*).*)"
  ]
};
