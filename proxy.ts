import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicRoutes = [
  { path: "/", whenAuthenticated: "redirect" },
  { path: "/member/login", whenAuthenticated: "redirect" },
] as const;
const REDIRECT_WHEN_NOT_AUTHENTICATED = "/";

export const proxy = (request: NextRequest) => {
  const path = request.nextUrl.pathname;
  const publicRoute = publicRoutes.find((route) => route.path === path);
  const authToken = request.cookies.get("token");
  if (!authToken && publicRoute) return NextResponse.next();
  if (!authToken && !publicRoute) {
    const redirectURL = request.nextUrl.clone();
    redirectURL.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED;
    return NextResponse.redirect(redirectURL);
  }
  if (
    authToken &&
    publicRoute &&
    publicRoute.whenAuthenticated === "redirect"
  ) {
    const redirectURL = request.nextUrl.clone();
    redirectURL.pathname = "/admin";
    return NextResponse.redirect(redirectURL);
  }
  if (authToken && !publicRoute) {
    return NextResponse.next();
  }
  return NextResponse.next();
};

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
