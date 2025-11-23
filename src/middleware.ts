
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { getDashboardRoute } from './types';
import { TipoUser } from '@prisma/client';

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  const isAuthRoute = pathname.startsWith('/api/auth');
  const isPublicRoute = [
    '/', 
    '/forgot-password', 
    '/merchant-onboarding/onboarding', 
    '/customer-onboarding/onboarding'
  ].includes(pathname);

  // Si el usuario está autenticado
  if (token) {
    // Y trata de acceder a la página de login (o cualquier ruta pública), redirigir al dashboard
    if (isPublicRoute && token.tipouser) {
      const dashboardUrl = getDashboardRoute(token.tipouser as TipoUser);
      return NextResponse.redirect(new URL(dashboardUrl, req.url));
    }
  } 
  // Si el usuario no está autenticado
  else {
    // Y trata de acceder a una ruta protegida (que no sea pública ni de autenticación)
    if (!isPublicRoute && !isAuthRoute) {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  // En cualquier otro caso, permitir que la solicitud continúe
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Proteger todas las rutas excepto las explícitamente públicas y las de la API
    '/admin/:path*',
    '/customer-dashboard/:path*',
    '/merchant-dashboard/:path*',
    '/customer-onboarding/:path*',
    '/merchant-onboarding/:path*',
    // Rutas públicas que no requieren protección
    '/',
    '/forgot-password',
  ],
}; 
