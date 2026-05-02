import { NextResponse, type NextRequest } from "next/server";
import { decodeSession, sessionCookieName } from "@/lib/auth/session";

export function middleware(request: NextRequest) {
  const session = decodeSession(request.cookies.get(sessionCookieName)?.value);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/app") && !session) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (pathname.startsWith("/admin") && session?.role !== "admin") {
    return NextResponse.redirect(new URL("/app/dashboard", request.url));
  }

  if (pathname === "/sign-in" && session) {
    return NextResponse.redirect(new URL("/app/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/admin/:path*", "/sign-in"],
};
