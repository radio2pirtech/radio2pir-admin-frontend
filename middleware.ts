import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // If user is not authenticated and trying to access admin routes
    if (!token && pathname.startsWith("/admin")) {
      // Allow access to login and register pages
      if (pathname === "/admin/login" || pathname === "/admin/register") {
        return NextResponse.next();
      }
      // Redirect to login for other admin routes
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    // If user is authenticated and trying to access login/register, redirect to dashboard
    if (token && (pathname === "/admin/login" || pathname === "/admin/register")) {
      return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Allow access to public routes
        if (!pathname.startsWith("/admin")) {
          return true;
        }

        // Allow access to login and register pages without authentication
        if (pathname === "/admin/login" || pathname === "/admin/register") {
          return true;
        }

        // Require authentication for other admin routes
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*"],
};
