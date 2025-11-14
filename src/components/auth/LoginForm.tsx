"use client";

import { useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { z } from "zod";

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
 * @description Formulario de inicio de sesión refactorizado con React Hook Form para una mejor UX de validación.
 * @returns {JSX.Element}
 */
const LoginForm: React.FC = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { isLoading, error, setIsLoading, setError, reset: resetAuthStore } = useAuthStore();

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
    if (status === "authenticated" && session?.user?.role) {
      const dashboardUrl = getDashboardRouteFor(session.user.role);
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
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-700">Bienvenido de Vuelta</CardTitle>
          <CardDescription>Inicia sesión para continuar</CardDescription>
        </CardHeader>
        <CardContent>
          {/* 3. Estructura del formulario usando componentes de Shadcn */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="tu@email.com" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contraseña</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="********" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {form.formState.errors.root?.serverError && (
                <p className="text-red-500 text-sm text-center">{form.formState.errors.root.serverError.message}</p>
              )}

              <div className="flex items-center justify-end">
                <Link href="/forgot-password" className="text-sm text-purple-600 hover:underline">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>

              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-6" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="loader-sm mr-2"></div> Iniciar Sesión
                  </div>
                ) : (
                  "Iniciar Sesión"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 pt-6">
          <div className="text-center text-sm text-gray-600">
            ¿No tienes una cuenta? Regístrate.
          </div>
          <Button asChild variant="outline" className="w-full border-purple-600 text-purple-600 hover:bg-purple-50 hover:text-purple-700" disabled={isLoading}>
            <Link href="/merchant-onboarding/onboarding">Registrarse como Comercio</Link>
          </Button>
          <Button asChild variant="outline" className="w-full border-purple-600 text-purple-600 hover:bg-purple-50 hover:text-purple-700" disabled={isLoading}>
            <Link href="/customer-onboarding/onboarding">Solicitar línea de crédito (Comprador)</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginForm;