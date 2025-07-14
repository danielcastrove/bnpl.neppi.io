"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUpload } from "@/components/ui/FileUpload"; // Importar el componente FileUpload
import { customerOnboardingSchema, CustomerOnboardingForm } from "@/lib/schemas/customer-onboarding";

export default function CustomerOnboardingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CustomerOnboardingForm>({
    companyName: "",
    rif: "",
    address: "",
    phone: "",
    rifDocument: undefined, // Cambiado a undefined para que Zod lo trate como opcional si no se sube
    constitutiveDocument: undefined,
    partnerIdDocument: undefined,
    ivaDeclarations: [],
  });
  const [errors, setErrors] = useState<Partial<CustomerOnboardingForm>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileUploadSuccess = (field: keyof CustomerOnboardingForm, url: string) => {
    if (field === "ivaDeclarations") {
      setFormData((prev) => ({
        ...prev,
        ivaDeclarations: [...(prev.ivaDeclarations || []), url],
      }));
    } else {
      setFormData({ ...formData, [field]: url });
    }
  };

  const handleNext = () => {
    // Validar el paso actual antes de avanzar
    const result = customerOnboardingSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<CustomerOnboardingForm> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as keyof CustomerOnboardingForm] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }
    setErrors({}); // Limpiar errores si la validación es exitosa
    setStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async () => {
    // Validar el formulario completo antes de enviar
    const result = customerOnboardingSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<CustomerOnboardingForm> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as keyof CustomerOnboardingForm] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }
    setErrors({}); // Limpiar errores si la validación es exitosa

    try {
      const response = await fetch("/api/v1/credit-applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Solicitud enviada con éxito: " + data.message);
        console.log("Respuesta de la API:", data);
        // Aquí podrías redirigir al usuario o mostrar un mensaje de éxito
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
          <CardTitle className="text-2xl font-bold text-purple-700">Solicitud de Línea de Crédito</CardTitle>
          <CardDescription>Paso {step} de 2</CardDescription>
        </CardHeader>
        <CardContent>
          {
            step === 1 && (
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
              </div>
            )
          }
          {
            step === 2 && (
              <div className="grid w-full items-center gap-4">
                <p className="text-lg font-semibold">Carga de Documentos</p>
                <FileUpload
                  label="Documento RIF"
                  bucket="kyb-documents"
                  onUploadSuccess={(url) => handleFileUploadSuccess("rifDocument", url)}
                  initialValue={formData.rifDocument}
                />
                {errors.rifDocument && <p className="text-red-500 text-sm">{errors.rifDocument}</p>}

                <FileUpload
                  label="Documento Constitutivo"
                  bucket="kyb-documents"
                  onUploadSuccess={(url) => handleFileUploadSuccess("constitutiveDocument", url)}
                  initialValue={formData.constitutiveDocument}
                />
                {errors.constitutiveDocument && <p className="text-red-500 text-sm">{errors.constitutiveDocument}</p>}

                <FileUpload
                  label="Cédula de Identidad del Socio"
                  bucket="kyb-documents"
                  onUploadSuccess={(url) => handleFileUploadSuccess("partnerIdDocument", url)}
                  initialValue={formData.partnerIdDocument}
                />
                {errors.partnerIdDocument && <p className="text-red-500 text-sm">{errors.partnerIdDocument}</p>}

                <p className="text-sm text-gray-600 mt-4">Sube cada declaración de IVA individualmente:</p>
                <FileUpload
                  label="Declaración de IVA (1)"
                  bucket="kyb-documents"
                  onUploadSuccess={(url) => handleFileUploadSuccess("ivaDeclarations", url)}
                />
                <FileUpload
                  label="Declaración de IVA (2)"
                  bucket="kyb-documents"
                  onUploadSuccess={(url) => handleFileUploadSuccess("ivaDeclarations", url)}
                />
                <FileUpload
                  label="Declaración de IVA (3)"
                  bucket="kyb-documents"
                  onUploadSuccess={(url) => handleFileUploadSuccess("ivaDeclarations", url)}
                />
                {errors.ivaDeclarations && <p className="text-red-500 text-sm">{errors.ivaDeclarations}</p>}
              </div>
            )
          }
        </CardContent>
        <CardFooter className="flex justify-between">
          {step > 1 && (
            <Button variant="outline" onClick={handleBack}>
              Atrás
            </Button>
          )}
          {step < 2 ? (
            <Button onClick={handleNext}>Siguiente</Button>
          ) : (
            <Button onClick={handleSubmit}>Enviar Solicitud</Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
