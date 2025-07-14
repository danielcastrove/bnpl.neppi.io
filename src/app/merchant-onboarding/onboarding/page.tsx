"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { merchantOnboardingSchema, MerchantOnboardingForm } from "@/lib/schemas/merchant-onboarding";

export default function MerchantOnboardingPage() {
  const [formData, setFormData] = useState<MerchantOnboardingForm>({
    companyName: "",
    rif: "",
    address: "",
    phone: "",
    bankAccountInfo: {
      bankName: "",
      accountNumber: "",
      accountType: "",
    },
  });
  const [errors, setErrors] = useState<Partial<MerchantOnboardingForm>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.id.startsWith("bankAccountInfo.")) {
      const field = e.target.id.split(".")[1];
      setFormData({
        ...formData,
        bankAccountInfo: {
          ...formData.bankAccountInfo,
          [field]: e.target.value,
        },
      });
    } else {
      setFormData({ ...formData, [e.target.id]: e.target.value });
    }
  };

  const handleSubmit = async () => {
    const result = merchantOnboardingSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<MerchantOnboardingForm> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as keyof MerchantOnboardingForm] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      const response = await fetch("/api/v1/merchants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Solicitud de afiliación enviada con éxito: " + data.message);
        console.log("Respuesta de la API:", data);
      } else {
        alert("Error al enviar la solicitud: " + (data.message || JSON.stringify(data.errors)));
        console.error("Error de la API:", data);
      }
    } catch (error) {
      console.error("Error al conectar con la API:", error);
      alert("Error al conectar con el servidor. Inténtalo de nuevo más tarde.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Card className="w-[500px]">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-purple-700">Afiliación de Comercio</CardTitle>
          <CardDescription>Registra tu empresa para empezar a vender con Neppi</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="companyName">Nombre de la Empresa</Label>
              <Input id="companyName" value={formData.companyName} onChange={handleChange} />
              {errors.companyName && <p className="text-red-500 text-sm">{errors.companyName}</p>}
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="rif">RIF</Label>
              <Input id="rif" value={formData.rif} onChange={handleChange} />
              {errors.rif && <p className="text-red-500 text-sm">{errors.rif}</p>}
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="address">Dirección</Label>
              <Input id="address" value={formData.address} onChange={handleChange} />
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" value={formData.phone} onChange={handleChange} />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
            </div>
            <p className="text-lg font-semibold mt-4">Información Bancaria</p>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="bankAccountInfo.bankName">Nombre del Banco</Label>
              <Input id="bankAccountInfo.bankName" value={formData.bankAccountInfo.bankName} onChange={handleChange} />
              {errors.bankAccountInfo?.bankName && <p className="text-red-500 text-sm">{errors.bankAccountInfo.bankName}</p>}
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="bankAccountInfo.accountNumber">Número de Cuenta</Label>
              <Input id="bankAccountInfo.accountNumber" value={formData.bankAccountInfo.accountNumber} onChange={handleChange} />
              {errors.bankAccountInfo?.accountNumber && <p className="text-red-500 text-sm">{errors.bankAccountInfo.accountNumber}</p>}
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="bankAccountInfo.accountType">Tipo de Cuenta</Label>
              <Input id="bankAccountInfo.accountType" value={formData.bankAccountInfo.accountType} onChange={handleChange} />
              {errors.bankAccountInfo?.accountType && <p className="text-red-500 text-sm">{errors.bankAccountInfo.accountType}</p>}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button onClick={handleSubmit}>Enviar Solicitud de Afiliación</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
