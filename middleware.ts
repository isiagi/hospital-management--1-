import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Define public paths that don't require authentication
  const isPublicPath = path === "/login" || path === "/register" || path === "/forgot-password"

  // Check if the user is authenticated
  const isAuthenticated = request.cookies.has("auth_token")
  const userRole = request.cookies.get("user_role")?.value

  // If the user is not authenticated and trying to access a protected route, redirect to login
  if (!isAuthenticated && !isPublicPath) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // If the user is authenticated and trying to access a public path, redirect based on role
  if (isAuthenticated && isPublicPath) {
    switch (userRole) {
      case "admin":
        return NextResponse.redirect(new URL("/", request.url))
      case "receptionist":
        return NextResponse.redirect(new URL("/appointments", request.url))
      case "doctor":
        return NextResponse.redirect(new URL("/doctor-dashboard", request.url))
      case "lab":
        return NextResponse.redirect(new URL("/lab", request.url))
      case "pharmacy":
        return NextResponse.redirect(new URL("/pharmacy", request.url))
      default:
        return NextResponse.redirect(new URL("/", request.url))
    }
  }

  // Role-based access control for specific routes
  if (isAuthenticated && userRole) {
    // Doctor dashboard is only for doctors
    if (path === "/doctor-dashboard" && userRole !== "doctor") {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // Staff management is only for admin
    if (path === "/staff" && userRole !== "admin") {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // Financial pages are only for admin and receptionist
    if (
      (path === "/billing" || path === "/invoicing" || path === "/accounts") &&
      !["admin", "receptionist"].includes(userRole)
    ) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // Reports are only for admin
    if (path === "/reports" && userRole !== "admin") {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // Lab is accessible by admin, lab, and doctor
    if (path === "/lab" && !["admin", "lab", "doctor"].includes(userRole)) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // Pharmacy is accessible by admin and pharmacy
    if (path === "/pharmacy" && !["admin", "pharmacy"].includes(userRole)) {
      return NextResponse.redirect(new URL("/", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
