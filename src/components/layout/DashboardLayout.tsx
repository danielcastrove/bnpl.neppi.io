"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; // Added Card imports
import { MenuIcon, UserCircleIcon } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const getNavLinks = () => {
    if (session?.user?.role === "NEPPI_ADMIN") {
      return [
        { href: "/admin/merchants", label: "Gestión de Comercios" },
        // Agrega más enlaces para NEPPI_ADMIN
      ];
    } else if (session?.user?.role === "MERCHANT_ADMIN") {
      return [
        { href: "/merchant-dashboard", label: "Mi Comercio" },
        // Agrega más enlaces para MERCHANT_ADMIN
      ];
    } else if (session?.user?.role === "CUSTOMER_ADMIN" || session?.user?.role === "CUSTOMER_FINANCE" || session?.user?.role === "CUSTOMER_BUYER") {
      return [
        { href: "/customer-dashboard", label: "Mi Línea de Crédito" },
        // Agrega más enlaces para CUSTOMER_USER
      ];
    }
    return [];
  };

  const navLinks = getNavLinks();

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      {/* Sidebar para desktop */}
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 py-4">
          <Link href="#" className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base">
            <span className="sr-only">Neppi</span>
          </Link>
          <Separator className="my-2" />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${pathname === link.href ? "bg-muted text-primary" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:bg-transparent sm:px-6">
          {/* Mobile sidebar toggle */}
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <MenuIcon className="h-5 w-5" />
                <span className="sr-only">Toggle Navigation Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <nav className="grid gap-6 text-lg font-medium">
                <Link href="#" className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base">
                  <span className="sr-only">Neppi</span>
                </Link>
                <Separator className="my-2" />
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${pathname === link.href ? "bg-muted text-primary" : ""}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* User dropdown */}
          <div className="relative ml-auto flex-1 md:grow-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="rounded-full" size="icon">
                  <UserCircleIcon className="h-5 w-5" />
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{session?.user?.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/' })}>Cerrar Sesión</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main content area */}
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
          <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
            {children}
          </div>
          {/* Panel derecho para indicadores */}
          <div className="hidden lg:block">
            <Card>
              <CardHeader>
                <CardTitle>Indicadores Clave</CardTitle>
                <CardDescription>Resumen rápido de tu actividad.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Aquí irán los indicadores específicos del rol.</p>
                {/* Ejemplo de indicador */}
                {/* <div className="flex justify-between items-center">
                  <span>Ventas del Mes:</span>
                  <span className="font-bold text-2xl">$12,345</span>
                </div> */}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
