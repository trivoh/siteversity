import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Allow access to auth pages
    if (req.nextUrl.pathname.startsWith("/auth")) {
      return NextResponse.next()
    }

    // Admin routes protection
    if (req.nextUrl.pathname.startsWith("/admin")) {
      if (!req.nextauth.token) {
        return NextResponse.redirect(new URL("/auth/signin", req.url))
      }

      if (req.nextauth.token.role !== "admin") {
        return NextResponse.redirect(new URL("/", req.url))
      }
    }

    // User-specific routes protection
    if (
      req.nextUrl.pathname.startsWith("/profile") ||
      req.nextUrl.pathname.startsWith("/favorites") ||
      req.nextUrl.pathname.startsWith("/reading-list") ||
      req.nextUrl.pathname.startsWith("/settings")
    ) {
      if (!req.nextauth.token) {
        return NextResponse.redirect(new URL("/auth/signin", req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow access to auth pages without token
        if (req.nextUrl.pathname.startsWith("/auth")) {
          return true
        }

        // Admin routes require admin role
        if (req.nextUrl.pathname.startsWith("/admin")) {
          return !!token && token.role === "admin"
        }

        // User routes require any authenticated user
        if (
          req.nextUrl.pathname.startsWith("/profile") ||
          req.nextUrl.pathname.startsWith("/favorites") ||
          req.nextUrl.pathname.startsWith("/reading-list") ||
          req.nextUrl.pathname.startsWith("/settings")
        ) {
          return !!token
        }

        return true
      },
    },
  },
)

export const config = {
  matcher: [
    "/admin/:path*",
    "/profile/:path*",
    "/favorites/:path*",
    "/reading-list/:path*",
    "/settings/:path*",
    "/auth/:path*",
  ],
}
