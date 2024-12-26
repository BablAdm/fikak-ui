// middleware.js
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers' // Use cookies API for Next.js 13 App Router

export function middleware(request) {
  const cookieStore = cookies()
  let sessionId = null

  if (process.env.NEXT_PUBLIC_IS_DEV === '1') {
    sessionId = cookieStore.get('fikak_session')?.value
  } else {
    sessionId = cookieStore.get('sid')?.value
  }

  // Log the frappe_session_id to the console
  // return NextResponse.redirect(new URL('/login', request.url));

  if (!sessionId || sessionId == undefined) {
    // Redirect to login if session does not exist
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // If session exists, continue to the requested page
  return NextResponse.next()
}

// Apply the middleware to protected routes
export const config = {
  matcher: [
    '/:lang(en|fr|ar)/dashboards/main',
    '/:lang(en|fr|ar)/dashboards/crm',
    '/:lang(en|fr|ar)/kyc',
    '/:lang(en|fr|ar)/eligibility-check'
  ]
}
