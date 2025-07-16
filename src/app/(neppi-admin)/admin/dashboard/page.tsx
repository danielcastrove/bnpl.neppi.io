"use client";

import { useSession } from "next-auth/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import DashboardLayout from "@/components/layout/DashboardLayout";

/**
 * @component NeppiAdminDashboardPage
 * @description Página del dashboard para el rol NEPPI_ADMIN.
 * @returns {JSX.Element}
 */
export default function NeppiAdminDashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  if (status === "unauthenticated") {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-purple-700">Acceso Denegado</CardTitle>
            <CardDescription>Por favor, inicia sesión para ver tu dashboard.</CardDescription>
          </CardHeader>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-purple-700">Dashboard de Administrador</CardTitle>
          <CardDescription>Bienvenido, {session?.user?.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Aquí podrás gestionar usuarios, comercios, clientes y la configuración del sistema.</p>
          {/* Contenido específico del dashboard de administrador */}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
