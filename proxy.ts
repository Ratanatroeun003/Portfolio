
import { NextResponse } from "next/server";
import { auth } from "./auth";
export const proxy = auth((req) => {
  const isLoggedIn = !!req.auth;
  const isAdmin =
    isLoggedIn && req.auth?.user?.email === process.env.ADMIN_EMAIL;
  const { pathname } = req.nextUrl;
  const isAdminPath =
    pathname === "/admin" || pathname.startsWith("/admin/");
  const isDashboardPath =
    pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  if (isAdminPath || isDashboardPath) {
    if (!isLoggedIn) {
      const signInUrl = new URL("/sign-in", req.url);
      return NextResponse.redirect(signInUrl);
    }
    if (isAdminPath && !isAdmin) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
  }
  if (pathname === '/sign-in') {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }
  return NextResponse.next();
});
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};