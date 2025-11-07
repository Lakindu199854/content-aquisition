import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

// Protected routes that require authentication
const PROTECTED_ROUTES = ['/dashboard', '/projects', '/settings', '/profile'];

// Auth routes where logged-in users shouldn't go
const AUTH_ROUTES = ['/auth/login', '/auth/register', '/auth/callback'];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl; // Get current path
  
  // Check for NextAuth session token (both secure and non-secure variants)
  const sessionToken = req.cookies.get('next-auth.session-token')?.value || 
                      req.cookies.get('__Secure-next-auth.session-token')?.value;
  
  // Also check for custom app_token as fallback
  const appToken = req.cookies.get('app_token')?.value;
  
  const isAuthenticated = !!(sessionToken || appToken);

  const isProtected = PROTECTED_ROUTES.some((route) => pathname.startsWith(route)); // Check if path is protected
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route)); // Check if path is auth-related

  if (isProtected && !isAuthenticated) { // No token and trying to access protected page
    const loginUrl = new URL('/auth/login', req.url); // Redirect to login
    loginUrl.searchParams.set('redirect', pathname); // Save original path
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && isAuthenticated) { // Already logged in and visiting login/register
    const dashboardUrl = new URL('/dashboard', req.url); // Redirect to dashboard
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next(); // Allow request to continue
}

// Apply middleware to all routes except API, static files, and favicon
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
