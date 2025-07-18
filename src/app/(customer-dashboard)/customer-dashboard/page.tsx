"use client";

import { useSession } from "next-auth/react";
import useSWR from "swr";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import DashboardLayout from "@/components/layout/DashboardLayout"; // Importar el layout

// Fetcher function for SWR
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function CustomerDashboardPage() {
  const { data: session, status } = useSession();

  // Fetch customer data using SWR
  const { data: customer, error } = useSWR(
    status === "authenticated" ? "/api/v1/customer" : null,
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
            <CardTitle className="text-2xl font-bold text-red-700">Acceso Denegado</CardTitle>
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
            <CardDescription>No se pudieron cargar los datos del cliente.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-red-500">{error.message || "Ha ocurrido un error desconocido."}</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  if (!customer) {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-purple-700">Cargando...</CardTitle>
            <CardDescription>Obteniendo datos del cliente.</CardDescription>
          </CardHeader>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-purple-700">Dashboard del Comprador</CardTitle>
          <CardDescription>Bienvenido, {session?.user?.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-lg font-semibold">Empresa:</p>
            <p>{customer.name}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">RIF:</p>
            <p>{customer.rif}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Nivel de Crédito:</p>
            <p>{customer.credit_level}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Límite de Crédito:</p>
            <p>${parseFloat(customer.credit_limit)?.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Crédito Disponible:</p>
            <p>${parseFloat(customer.available_credit)?.toFixed(2)}</p>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}