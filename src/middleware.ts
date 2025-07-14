import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Función para obtener la URL del dashboard según el rol del usuario
const getDashboardUrl = (role: string): string => {
  if (role.startsWith('CUSTOMER')) {
    return '/customer-dashboard/dashboard';
  }
  if (role.startsWith('MERCHANT')) {
    return '/merchant-dashboard/dashboard';
  }
  if (role === 'NEPPI_ADMIN') {
    return '/neppi-admin/admin';
  }
  return '/'; // Fallback a la página de inicio
};

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1. Definir rutas públicas que no requieren autenticación
  const publicPaths = [
    '/', // La página de login es la raíz
    '/forgot-password',
    '/customer-onboarding/onboarding',
    '/merchant-onboarding/onboarding',
  ];

  // Permitir siempre las llamadas a la API, archivos estáticos y de imágenes
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next/') ||
    pathname.includes('.') // Asume que las rutas con punto son para archivos (e.g., favicon.ico)
  ) {
    return NextResponse.next();
  }

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isPublicPath = publicPaths.includes(pathname);

  // 2. Lógica de redirección
  if (token) {
    // Si el usuario está logueado y visita una ruta pública como el login,
    // redirigirlo a su dashboard correspondiente.
    if (isPublicPath) {
      // @ts-ignore
      const dashboardUrl = getDashboardUrl(token.role as string);
      return NextResponse.redirect(new URL(dashboardUrl, req.url));
    }
  } else {
    // Si el usuario no está logueado y intenta acceder a una ruta protegida,
    // redirigirlo a la página de login.
    if (!isPublicPath) {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  // Si ninguna de las condiciones anteriores se cumple, permitir el acceso.
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Esto se maneja ahora dentro del propio middleware para mayor claridad.
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};