"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Mail, CheckCircle, ArrowLeft } from "lucide-react";

// Schema de validación con Zod
const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Por favor, ingresa un email válido" }),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

/**
 * @component ForgotPasswordPage
 * @description Página de recuperación de contraseña con diseño FinTech 2025
 * Conecta con API real en /api/v1/auth/forgot-password
 */
export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  // Configurar React Hook Form con Zod
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  // Handler de submit
  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setIsLoading(true);
    setSuccessMessage(null);
    setServerError(null);

    try {
      // Llamada a la API real
      const response = await fetch("/api/v1/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: values.email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage(data.message);
        form.reset();
      } else {
        setServerError(data.error || "Error al procesar la solicitud");
      }
    } catch (error) {
      console.error("Error al solicitar recuperación de contraseña:", error);
      setServerError("Error de conexión. Por favor, inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-4">
      <Card className="w-full max-w-md shadow-2xl border-purple-100">
        <CardHeader className="text-center space-y-3">
          {/* Icono decorativo */}
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-white" />
          </div>
          
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">
            ¿Olvidaste tu contraseña?
          </CardTitle>
          <CardDescription className="text-base text-gray-600">
            Ingresa tu correo electrónico y te enviaremos un enlace para recuperar el acceso a tu cuenta.
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {/* Mostrar mensaje de éxito */}
          {successMessage ? (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-1">¡Listo!</h3>
                  <p className="text-sm text-green-700">{successMessage}</p>
                </div>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-2">
                  <strong>Revisa tu bandeja de entrada</strong> (y la carpeta de spam si no lo ves).
                </p>
                <p className="text-xs text-gray-600">
                  El enlace expirará en <strong>1 hora</strong>.
                </p>
              </div>
              
              <Button
                asChild
                variant="outline"
                className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50 h-11 font-semibold"
              >
                <Link href="/" className="flex items-center justify-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Volver al inicio de sesión
                </Link>
              </Button>
            </div>
          ) : (
            // Formulario
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Campo Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">
                        Correo electrónico
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="tu@empresa.com"
                          className="h-11 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                
                {/* Error del servidor */}
                {serverError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-600 text-sm text-center">{serverError}</p>
                  </div>
                )}
                
                {/* Botón submit */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-base font-semibold h-12 shadow-lg shadow-purple-500/30"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Enviando...</span>
                    </div>
                  ) : (
                    "Enviar enlace de recuperación"
                  )}
                </Button>
                
                {/* Link volver a login */}
                <div className="pt-2 text-center">
                  <Link
                    href="/"
                    className="text-sm text-purple-600 hover:text-purple-700 hover:underline font-medium inline-flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al inicio de sesión
                  </Link>
                </div>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
