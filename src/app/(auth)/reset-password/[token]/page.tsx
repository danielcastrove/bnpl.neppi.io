"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Lock, Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";

// Schema de validación con Zod
const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, { message: "La contraseña debe tener al menos 8 caracteres" })
      .regex(/[A-Z]/, {
        message: "Debe contener al menos una letra mayúscula",
      })
      .regex(/[a-z]/, {
        message: "Debe contener al menos una letra minúscula",
      })
      .regex(/[0-9]/, { message: "Debe contener al menos un número" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

/**
 * @component ResetPasswordPage
 * @description Página para restablecer contraseña usando token
 * Diseño FinTech 2025 con validación robusta
 */
export default function ResetPasswordPage() {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;

  const [isLoading, setIsLoading] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [tokenIsValid, setTokenIsValid] = useState(false);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Configurar React Hook Form con Zod
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Validar token al cargar la página
  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        setTokenError("Token no válido");
        setIsValidating(false);
        return;
      }

      try {
        // Validar formato UUID
        const uuidRegex =
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!uuidRegex.test(token)) {
          setTokenError("El enlace no es válido");
          setIsValidating(false);
          return;
        }

        // Token válido (formato correcto)
        setTokenIsValid(true);
        setIsValidating(false);
      } catch (error) {
        console.error("Error al validar token:", error);
        setTokenError("Error al validar el enlace");
        setIsValidating(false);
      }
    };

    validateToken();
  }, [token]);

  // Handler de submit
  const onSubmit = async (values: ResetPasswordFormValues) => {
    setIsLoading(true);
    setSuccessMessage(null);
    setServerError(null);

    try {
      // Llamada a la API real
      const response = await fetch("/api/v1/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          newPassword: values.newPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage(data.message);
        form.reset();
        
        // Redirigir al login después de 3 segundos
        setTimeout(() => {
          router.push("/");
        }, 3000);
      } else {
        setServerError(data.error || "Error al restablecer la contraseña");
      }
    } catch (error) {
      console.error("Error al restablecer contraseña:", error);
      setServerError("Error de conexión. Por favor, inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  // Estado de validación del token
  if (isValidating) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <Card className="w-full max-w-md shadow-2xl border-purple-100">
          <CardContent className="py-16">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-12 w-12 animate-spin text-purple-600" />
              <p className="text-gray-600">Validando enlace...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Token inválido
  if (tokenError || !tokenIsValid) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-4">
        <Card className="w-full max-w-md shadow-2xl border-red-100">
          <CardHeader className="text-center space-y-3">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-red-700">
              Enlace no válido
            </CardTitle>
            <CardDescription className="text-base text-gray-600">
              {tokenError || "El enlace de recuperación no es válido o ha expirado."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button
                asChild
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 h-11"
              >
                <Link href="/forgot-password">Solicitar nuevo enlace</Link>
              </Button>
              <Button asChild variant="outline" className="w-full h-11">
                <Link href="/">Volver al inicio de sesión</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Formulario de reseteo (token válido)
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-4">
      <Card className="w-full max-w-md shadow-2xl border-purple-100">
        <CardHeader className="text-center space-y-3">
          {/* Icono decorativo */}
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
            <Lock className="w-8 h-8 text-white" />
          </div>

          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">
            Nueva contraseña
          </CardTitle>
          <CardDescription className="text-base text-gray-600">
            Crea una contraseña segura para tu cuenta Neppi
          </CardDescription>
        </CardHeader>

        <CardContent>
          {/* Mostrar mensaje de éxito */}
          {successMessage ? (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-1">¡Contraseña actualizada!</h3>
                  <p className="text-sm text-green-700">{successMessage}</p>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-700">
                  Redirigiendo al inicio de sesión...
                </p>
                <Loader2 className="h-5 w-5 animate-spin text-purple-600 mx-auto mt-2" />
              </div>
            </div>
          ) : (
            // Formulario
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Campo Nueva Contraseña */}
                <FormField
                  control={form.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">Nueva contraseña</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="Mínimo 8 caracteres"
                            className="h-11 pr-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                            {...field}
                            disabled={isLoading}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            disabled={isLoading}
                            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                {/* Campo Confirmar Contraseña */}
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 font-medium">
                        Confirmar contraseña
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Repite tu contraseña"
                            className="h-11 pr-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                            {...field}
                            disabled={isLoading}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            disabled={isLoading}
                            aria-label={
                              showConfirmPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                            }
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                {/* Requisitos de contraseña */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <p className="text-xs text-gray-700 font-medium mb-2">
                    Tu contraseña debe contener:
                  </p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>✓ Al menos 8 caracteres</li>
                    <li>✓ Una letra mayúscula (A-Z)</li>
                    <li>✓ Una letra minúscula (a-z)</li>
                    <li>✓ Un número (0-9)</li>
                  </ul>
                </div>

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
                      <span>Actualizando contraseña...</span>
                    </div>
                  ) : (
                    "Actualizar contraseña"
                  )}
                </Button>

                {/* Link volver a login */}
                <div className="pt-2 text-center">
                  <Link
                    href="/"
                    className="text-sm text-purple-600 hover:text-purple-700 hover:underline font-medium"
                  >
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
