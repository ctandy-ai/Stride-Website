import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host") || "";

  // A1 — non-www → www (permanent 301)
  // Covers both HTTP and HTTPS; Vercel enforces HTTPS separately.
  if (
    host === "stridephysiohealth.com.au" ||
    host === "stridephysiohealth.com.au:443"
  ) {
    url.host = "www.stridephysiohealth.com.au";
    return NextResponse.redirect(url, { status: 301 });
  }

  // A2 — strip index-trap query strings (?v=, ?page=, ?id=) while PRESERVING
  // UTM / gclid (needed for ads attribution on first load).
  // We 301 only when the ONLY params are non-tracking ones.
  const params = url.searchParams;
  const trackingKeys = new Set([
    "utm_source","utm_medium","utm_campaign","utm_term","utm_content",
    "gclid","fbclid","msclkid","ttclid","ref",
  ]);
  const hasTracking = [...params.keys()].some(k => trackingKeys.has(k));
  const hasNonTracking = [...params.keys()].some(k => !trackingKeys.has(k));

  if (hasNonTracking && !hasTracking) {
    // Only non-tracking params (e.g. ?v=1, ?page=2) — strip them
    const stripped = new URL(url);
    [...stripped.searchParams.keys()].forEach(k => {
      if (!trackingKeys.has(k)) stripped.searchParams.delete(k);
    });
    return NextResponse.redirect(stripped, { status: 301 });
  }

  // Legacy: /services/* → homepage
  if (url.pathname.startsWith("/services")) {
    return NextResponse.redirect(new URL("/", url), { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|api/).*)",
  ],
};
