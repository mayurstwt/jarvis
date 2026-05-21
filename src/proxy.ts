import { NextResponse, NextRequest } from 'next/server'
import { verifyTokenEdge } from '@/lib/auth-edge'

export async function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  console.log(`Middleware: ${pathname}, Token: ${token ? 'Present' : 'Missing'}`)

  // Allow auth routes
  if (pathname.startsWith('/api/auth') || pathname === '/login' || pathname === '/signup') {
    return NextResponse.next()
  }

  // Check token for protected routes
  if (!token) {
    console.log('No token, redirecting to login')
    if (pathname.startsWith('/api')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const payload = await verifyTokenEdge(token)
  if (!payload) {
    console.log('Invalid token, redirecting to login')
    if (pathname.startsWith('/api')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    return NextResponse.redirect(new URL('/login', request.url))
  }

  console.log('Token valid, proceeding')
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
