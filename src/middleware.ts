// middleware.js
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';  // Use cookies API for Next.js 13 App Router

export function middleware(request) {
  const cookieStore = cookies();
  const sessionId = cookieStore.get('fikak_session')?.value;
  // Log the frappe_session_id to the console
  console.log('Frappe Session ID:', sessionId);
 // return NextResponse.redirect(new URL('/login', request.url));
  if (!sessionId) {
    // Redirect to login if session does not exist
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If session exists, continue to the requested page
  return NextResponse.next();
}

// Apply the middleware to protected routes
export const config = {
  matcher: [
    '/:lang(en|fr|es)/dashboards/crm', 
    '/:lang(en|fr|es)/register', 
  ]
};
