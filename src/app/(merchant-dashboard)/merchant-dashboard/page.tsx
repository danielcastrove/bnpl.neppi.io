"use client";

import { useSession } from "next-auth/react";
import useSWR from "swr";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import DashboardLayout from "@/components/layout/DashboardLayout"; // Importar el layout

// Fetcher function for SWR
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function MerchantDashboardPage() {
  const { data: session, status } = useSession();

  // Fetch merchant data using SWR
  const { data: merchant, error } = useSWR(
    status === "authenticated" ? "/api/v1/merchant" : null,
    fetcher
  );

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

  if (error) {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-700">Error</CardTitle>
            <CardDescription>No se pudieron cargar los datos del comercio.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-red-500">{error.message || "Ha ocurrido un error desconocido."}</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  if (!merchant) {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-purple-700">Cargando...</CardTitle>
            <CardDescription>Obteniendo datos del comercio.</CardDescription>
          </CardHeader>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-purple-700">Dashboard del Comercio</CardTitle>
          <CardDescription>Bienvenido, {session?.user?.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-lg font-semibold">Empresa:</p>
            <p>{merchant.name}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">RIF:</p>
            <p>{merchant.rif}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Estado de Afiliación:</p>
            <p className={`font-bold ${merchant.status === "PENDING" ? "text-yellow-600" : merchant.status === "APPROVED" ? "text-green-600" : "text-red-600"}`}>{merchant.status}</p>
          </div>
          {/* Aquí se pueden añadir más detalles del comercio, como información bancaria */}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}