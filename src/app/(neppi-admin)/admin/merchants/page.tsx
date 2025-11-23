"use client";

import { useSession } from "next-auth/react";
import useSWR from "swr";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MerchantStatus } from "@prisma/client";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { isNeppiAdmin } from "@/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function AdminMerchantsPage() {
  const { data: session, status } = useSession();
  const { data: merchants, error, mutate } = useSWR(
    session?.user?.tipouser && isNeppiAdmin(session.user.tipouser) ? "/api/v1/admin/merchants" : null,
    fetcher
  );

  const handleStatusChange = async (id: string, newStatus: MerchantStatus) => {
    try {
      const response = await fetch("/api/v1/admin/merchants", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (response.ok) {
        mutate(); // Revalidar los datos para actualizar la lista
        alert(`Comercio ${newStatus === "APPROVED" ? "aprobado" : "rechazado"} con éxito.`);
      } else {
        const data = await response.json();
        alert(`Error: ${data.message}`);
      }
    } catch (err) {
      console.error("Error al cambiar el estado del comercio:", err);
      alert("Error al conectar con el servidor.");
    }
  };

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

  if (status === "unauthenticated" || !session?.user?.tipouser || !isNeppiAdmin(session.user.tipouser)) {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-700">Acceso Denegado</CardTitle>
            <CardDescription>Solo los administradores de Neppi pueden acceder a esta página.</CardDescription>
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
            <CardDescription>No se pudieron cargar los comercios.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-red-500">{error.message || "Ha ocurrido un error desconocido."}</p>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  if (!merchants) {
    return (
      <DashboardLayout>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-purple-700">Cargando...</CardTitle>
            <CardDescription>Obteniendo lista de comercios.</CardDescription>
          </CardHeader>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-purple-700">Gestión de Comercios</CardTitle>
          <CardDescription>Revisa y aprueba las solicitudes de afiliación de comercios.</CardDescription>
        </CardHeader>
        <CardContent>
          {merchants.length === 0 ? (
            <p>No hay solicitudes de comercios pendientes.</p>
          ) : (
            <div className="space-y-4">
              {(Array.isArray(merchants) ? merchants : []).map((merchant: any) => (
                <Card key={merchant.id} className="p-4">
                  <h3 className="text-lg font-semibold">{merchant.name} ({merchant.rif})</h3>
                  <p>Estado: <span className={`font-bold ${merchant.status === "PENDING" ? "text-yellow-600" : merchant.status === "APPROVED" ? "text-green-600" : "text-red-600"}`}>{merchant.status}</span></p>
                  <p>Información Bancaria: {JSON.stringify(merchant.bank_account_info)}</p>
                  <div className="mt-2 space-x-2">
                    {merchant.status === "PENDING" && (
                      <>
                        <Button onClick={() => handleStatusChange(merchant.id, "APPROVED")}>Aprobar</Button>
                        <Button variant="destructive" onClick={() => handleStatusChange(merchant.id, "REJECTED")}>Rechazar</Button>
                      </>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}