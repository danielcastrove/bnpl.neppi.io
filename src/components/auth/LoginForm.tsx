"use client";

import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { z } from "zod";

// Esquema de validación con Zod
const loginSchema = z.object({
  email: z.string()
    .min(1, { message: "El email es requerido." })
    .email({ message: "Por favor, ingresa un email válido." }),
  password: z.string()
    .min(1, { message: "La contraseña es requerida." })
    .min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),
});

import { getDashboardRouteFor } from "@/lib/utils"; // Importar la función centralizada

/**
 * @component LoginForm
 * @description Formulario de inicio de sesión con manejo de estado, validación y redirección por rol.
 * @returns {JSX.Element}
 */
const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState<{ email?: string; password?: string; general?: string } | null>(null);
  const router = useRouter();
  const { data: session, status } = useSession();
  const { isLoading, error, setIsLoading, setError, reset } = useAuthStore();

  // Redirigir si ya hay una sesión activa
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role) {
      const dashboardUrl = getDashboardRouteFor(session.user.role);
      router.push(dashboardUrl);
    }
  }, [status, session, router]);

  const handleInputChange = (setter: (value: string) => void, field: 'email' | 'password') => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value);
    if (formErrors && formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
    if (formErrors && formErrors.general) {
      setFormErrors(prev => ({ ...prev, general: undefined }));
    }
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    reset();
    setFormErrors(null); // Reset form errors on new submission

    // 1. Validación del lado del cliente con Zod
    const validationResult = loginSchema.safeParse({ email, password });
    if (!validationResult.success) {
      const errors: { email?: string; password?: string; general?: string } = {};
      if (validationResult.error && Array.isArray(validationResult.error.errors)) {
        validationResult.error.errors.forEach(err => {
          if (err.path[0] === 'email') errors.email = err.message;
          if (err.path[0] === 'password') errors.password = err.message;
        });
      }

      // Si no se establecieron errores específicos de campo, pero la validación falló, proporciona un mensaje general.
      if (!errors.email && !errors.password) {
        errors.general = "Por favor, revisa los campos del formulario.";
      }
      setFormErrors(errors);
      return;
    }

    // 2. Iniciar el proceso de login
    setIsLoading(true);
    const result = await signIn("credentials", {
      redirect: false, // Manejamos la redirección manualmente
      email,
      password,
    });
    setIsLoading(false);

    // 3. Manejo del resultado
    if (result?.error) {
      if (result.error === "No se encontró un usuario con ese email.") {
        setFormErrors(prev => ({ ...prev, email: result.error }));
      } else if (result.error === "La contraseña es incorrecta.") {
        setFormErrors(prev => ({ ...prev, password: result.error }));
      } else if (result.error === "CredentialsSignin") {
        // Este es el error genérico de NextAuth.js para credenciales incorrectas
        setFormErrors(prev => ({ ...prev, general: "Email o contraseña incorrectos. Por favor, inténtalo de nuevo." }));
      } else {
        setFormErrors(prev => ({ ...prev, general: result.error }));
      }
    } else if (result?.ok) {
      // El `useEffect` de `useSession` se encargará de la redirección.
      // Forzamos un refresh para que la sesión se actualice inmediatamente.
      router.refresh();
    }
  };

  if (status === "loading" || status === "authenticated") {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        <div className="loader"></div> {/* Un spinner simple */} 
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
          <form onSubmit={handleSubmit}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={handleInputChange(setEmail, 'email')}
                  disabled={isLoading}
                />
                {formErrors?.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={handleInputChange(setPassword, 'password')}
                  disabled={isLoading}
                />
                {formErrors?.password && <p className="text-red-500 text-sm mt-1">{formErrors.password}</p>}
              </div>
            </div>
            {formErrors?.general && <p className="text-red-500 text-sm mt-4 text-center">{formErrors.general}</p>}
            <div className="flex items-center justify-end mt-4">
                <Link href="/forgot-password" className="text-sm text-purple-600 hover:underline">
                ¿Olvidaste tu contraseña?
                </Link>
            </div>
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 mt-6 text-lg py-6" disabled={isLoading}>
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="loader-sm mr-2"></div> Iniciar Sesión
                </div>
              ) : (
                "Iniciar Sesión"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 pt-6">
            <div className="text-center text-sm text-gray-600">
                ¿No tienes una cuenta? Regístrate.
            </div>
          <Button variant="outline" className="w-full border-purple-600 text-purple-600 hover:bg-purple-50 hover:text-purple-700" disabled={isLoading}>
            <Link href="/merchant-onboarding/onboarding" className="w-full">Registrarse como Comercio</Link>
          </Button>
          <Button variant="outline" className="w-full border-purple-600 text-purple-600 hover:bg-purple-50 hover:text-purple-700" disabled={isLoading}>
            <Link href="/customer-onboarding/onboarding" className="w-full">Solicitar línea de crédito (Comprador)</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginForm;
