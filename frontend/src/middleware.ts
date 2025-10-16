import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_ROUTES = ['/', '/login', '/register'];

export function middleware(req: NextRequest) {
    const token = req.cookies.get('access_token')?.value;
    let pathname = req.nextUrl.pathname;

    // Normalize path to remove trailing slash
    pathname = pathname.replace(/\/$/, '') || '/';

    const isPublic = PUBLIC_ROUTES.includes(pathname);

    // Redirect authenticated users away from login/register
    if ((pathname === '/login' || pathname === '/register') && token) {
        return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Redirect unauthenticated users from private routes
    if (!isPublic && !token) {
        return NextResponse.redirect(new URL('/login', req.url));
    }

    return NextResponse.next();
}

// Apply middleware to all routes except static files
export const config = {
    matcher: [
        '/((?!_next/static|favicon.ico).*)', // match everything except Next.js static files
    ],
};
