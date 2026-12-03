import { NextRequest, NextResponse } from "next/server";

const RESERVED_SUBDOMAINS = new Set([
  "www",
  "api",
  "club",
  "event",
  "console",
  "media",
  "admin",
  "app",
  "mail",
  "hub",
  "status",
  "docs",
  "blog",
  "help",
]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const baseDomain = (process.env.NEXT_PUBLIC_BASE_DOMAIN || "clickcore.id").toLowerCase();

  let tenantSlug = "";
  if (host.endsWith(`.${baseDomain}`)) {
    const sub = host.slice(0, -(`.${baseDomain}`).length);
    if (sub && !RESERVED_SUBDOMAINS.has(sub)) {
      tenantSlug = sub;
    }
  } else if (host !== "localhost" && host !== "127.0.0.1" && host !== baseDomain) {
    // Custom domain (e.g. www.mascswim.id) — resolved by BE via tenant_domains
    tenantSlug = host;
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-tenant-host", host);
  if (tenantSlug) {
    requestHeaders.set("x-tenant-slug", tenantSlug);
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/health).*)"],
};
