import type { NextRequest } from "next/server"
import { AuthGuard } from "@/lib/auth-guard"

const authGuard = new AuthGuard()

export async function middleware(request: NextRequest) {
  return await authGuard.guard(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
