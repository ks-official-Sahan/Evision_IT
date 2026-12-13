import { NextRequest, NextResponse } from "next/server";
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/lib/config";
import { markdownFor, markdownResponse } from "@/lib/agent";
import { HOME_LINK_HEADER } from "@/lib/link-header.mjs";

const isHome = (path: string) =>
  path === "/" || SUPPORTED_LOCALES.some((locale) => path === `/${locale}`);

// Home responses advertise the agent resources (RFC 8288) and vary on Accept,
// because the same URL also answers with markdown.
function withAgentHeaders<T extends Response>(res: T, path: string): T {
  if (isHome(path)) {
    res.headers.set("link", HOME_LINK_HEADER);
    res.headers.append("vary", "Accept");
  }
  return res;
}

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Markdown for agents: same URL, chosen by "Accept: text/markdown". Browsers never send it.
  if (request.headers.get("accept")?.includes("text/markdown")) {
    const md = markdownFor(pathname);
    if (md) return withAgentHeaders(markdownResponse(md), pathname);
  }

  // Check if locale is in pathname
  const localeInPathname = SUPPORTED_LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (localeInPathname) {
    return withAgentHeaders(NextResponse.next(), pathname);
  }

  // If no locale, try to detect from Accept-Language header
  const acceptLanguage = request.headers.get("accept-language") || "";
  let preferredLocale = DEFAULT_LOCALE;

  for (const locale of SUPPORTED_LOCALES) {
    // /developer is English only, so it always goes to the default-locale (canonical) URL.
    if (pathname !== "/developer" && acceptLanguage.includes(locale)) {
      preferredLocale = locale;
      break;
    }
  }

  // Redirect to locale-prefixed URL
  if (pathname === "/" || pathname === "") {
    return withAgentHeaders(
      NextResponse.redirect(new URL(`/${preferredLocale}`, request.url)),
      pathname,
    );
  }

  // Redirect other paths to locale-prefixed versions
  return NextResponse.redirect(
    new URL(`/${preferredLocale}${pathname}`, request.url),
  );
}

export const config = {
  matcher: [
    // Match all paths except static assets, api routes, public files, etc.
    "/((?!api|developer/og|_next/static|_next/image|favicon.ico|favicon|robots.txt|llms.txt|\\.well-known|google[0-9a-f]+\\.html|sitemap|logo|images|fonts|android-chrome|apple-icon|site.webmanifest|icon.svg|placeholder.svg|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$|.*\\.ico$|.*\\.webp$).*)",
  ],
};
