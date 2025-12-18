import { NextResponse, type NextRequest } from "next/server"
import { updateSession } from "./lib/supabase/proxy"

export async function proxy(request: NextRequest) {
  const response = NextResponse.next()

 const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.jotfor.ms https://www.jotform.com https://va.vercel-scripts.com;
    style-src 'self' 'unsafe-inline' https://cdn.jotfor.ms;
    img-src 'self' blob: data: https://www.jotform.com https://cdn.jotfor.ms;
    font-src 'self' https://cdn.jotfor.ms;
    connect-src 'self' https://www.jotform.com https://cdn.jotfor.ms;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-src 'self' https://form.jotform.com https://www.jotform.com https://cdn.jotfor.ms;
    frame-ancestors 'none';
    upgrade-insecure-requests;
  `

  response.headers.set('Content-Security-Policy', cspHeader.replace(/\n/g, ''))
  await updateSession(request, response)

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - .*\.(?:svg|png|jpg|jpeg|gif|webp)$ (image files)
     * - /api/auth (auth routes)
     *
     * This is a temporary fix for the issue with the Supabase proxy.
     * @see https://github.com/vercel/next.js/issues/51492
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\.(?:svg|png|jpg|jpeg|gif|webp)$|api/auth).*)"
  ],
}