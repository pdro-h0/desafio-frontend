import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicRoutes = [
  { path: "/", whenAuthenticated: "next", isAdmin: false },
  { path: "/member/login", whenAuthenticated: "redirect", isAdmin: false },
  { path: "/admin/login", whenAuthenticated: "redirect", isAdmin: true },
] as const;
const REDIRECT_WHEN_NOT_AUTHENTICATED = "/";

export const proxy = (request: NextRequest) => {
  const path = request.nextUrl.pathname;
  const publicRoute = publicRoutes.find((route) => route.path === path);
  const authToken = request.cookies.get("token");
  const paramsToken = request.nextUrl.searchParams.get("token");
  if (!authToken && !paramsToken && publicRoute) return NextResponse.next();
  if (!authToken && !paramsToken && !publicRoute) {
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
    redirectURL.pathname = publicRoute.isAdmin ? "/admin" : "/member";
    return NextResponse.redirect(redirectURL);
  }
  if (!authToken && !paramsToken && !publicRoute) {
    return NextResponse.next();
  }
  return NextResponse.next();
};

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
