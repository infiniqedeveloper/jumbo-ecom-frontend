import { NextRequest, NextResponse } from "next/server";

import { ROUTES } from "@/constants/routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const authPaths = [ROUTES.AUTH.SEND_OTP, ROUTES.AUTH.VERIFY_OTP];
  const isAuthPath = authPaths.some((path) => pathname.startsWith(path));
  const token = request.cookies.get("accessToken")?.value ?? "";

  if (!token && !isAuthPath) {
    return NextResponse.redirect(new URL(ROUTES.AUTH.SEND_OTP, request.url));
  }

  if (token && isAuthPath) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next|favicon.ico|sitemap.xml|robots.txt|manifest.json|icon|.*\\..*).*)",
  ],
};
