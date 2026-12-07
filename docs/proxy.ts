export { proxy } from "nextra/locales";

export const config = {
  // Skip Next internals and static files. Note `api/` (with slash) so `/apis/*` docs pages still get a locale.
  matcher: [
    "/((?!api/|_next/static|_next/image|favicon.ico|images/|robots.txt|sitemap.*\\.xml|_pagefind/).*)",
  ],
};
