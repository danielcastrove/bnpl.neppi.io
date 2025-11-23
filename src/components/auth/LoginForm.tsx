"use client";

import { useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { z } from "zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";

// Importaciones de React Hook Form y Shadcn Form
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

import { getDashboardRouteFor } from "@/lib/utils";

// El esquema de validación de Zod no cambia
const loginSchema = z.object({
  email: z.string().email({ message: "Por favor, ingresa un email válido." }),
  password: z.string().min(8, { message: "La contraseña debe tener al menos 8 caracteres." }),
});

// Inferimos el tipo de los datos del formulario desde el esquema de Zod
type LoginFormValues = z.infer<typeof loginSchema>;

/**
 * @component LoginForm
 * @description Formulario de inicio de sesión mejorado con React Hook Form, validación Zod, 
 * toggle de contraseña y mejor manejo de errores.
 * @returns {JSX.Element}
 */
const LoginForm: React.FC = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { isLoading, error, setIsLoading, setError, reset: resetAuthStore } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  // 1. Configuración de React Hook Form
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Redirigir si ya hay una sesión activa
  useEffect(() => {
    if (status === "authenticated" && session?.user?.tipouser) {
      const dashboardUrl = getDashboardRouteFor(session.user.tipouser);
      router.push(dashboardUrl);
    }
  }, [status, session, router]);

  // 2. Función de envío del formulario
  const onSubmit = async (values: LoginFormValues) => {
    resetAuthStore();
    setIsLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      email: values.email,
      password: values.password,
    });

    setIsLoading(false);

    if (result?.error) {
      // Usamos setError de react-hook-form para mostrar el error en el campo general
      form.setError("root.serverError", {
        type: "custom",
        message: "Email o contraseña incorrectos. Por favor, inténtalo de nuevo.",
      });
    } else if (result?.ok) {
      router.refresh();
    }
  };

  if (status === "loading" || status === "authenticated") {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-full p-4 sm:p-8">
      <Card className="w-full max-w-md shadow-2xl border-purple-100">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 bg-clip-text text-transparent">
            Bienvenido de Vuelta
          </CardTitle>
          <CardDescription className="text-base">
            Inicia sesión para acceder a tu cuenta
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Estructura del formulario usando componentes de Shadcn */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {/* Campo Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 font-medium">Correo electrónico</FormLabel>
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

              {/* Campo Contraseña con toggle */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 font-medium">Contraseña</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input 
                          type={showPassword ? "text" : "password"}
                          placeholder="Ingresa tu contraseña" 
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
              
              {/* Error del servidor */}
              {form.formState.errors.root?.serverError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-600 text-sm text-center">
                    {form.formState.errors.root.serverError.message}
                  </p>
                </div>
              )}

              {/* Link olvidé contraseña */}
              <div className="flex items-center justify-end">
                <Link 
                  href="/forgot-password" 
                  className="text-sm text-purple-600 hover:text-purple-700 hover:underline font-medium"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>

              {/* Botón submit mejorado */}
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-base font-semibold h-12 shadow-lg shadow-purple-500/30" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Iniciando sesión...</span>
                  </div>
                ) : (
                  "Iniciar Sesión"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 pt-6 border-t">
          <div className="text-center text-sm text-gray-600 font-medium">
            ¿No tienes una cuenta? <span className="text-purple-600">Regístrate</span>
          </div>
          <Button 
            asChild 
            variant="outline" 
            className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50 hover:text-purple-700 h-11 font-semibold" 
            disabled={isLoading}
          >
            <Link href="/merchant-onboarding/onboarding">Registrarse como Comercio</Link>
          </Button>
          <Button 
            asChild 
            variant="outline" 
            className="w-full border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 h-11 font-semibold" 
            disabled={isLoading}
          >
            <Link href="/customer-onboarding/onboarding">Solicitar línea de crédito (Comprador)</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginForm;