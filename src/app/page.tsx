"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = await signIn("credentials", {
      redirect: false, // Evita la redirección automática
      email,
      password,
    });

    if (result?.error) {
      setError(result.error);
    } else if (result?.ok) {
      // Redirigir al usuario a su dashboard o a una página por defecto
      // Lógica de redirección basada en el rol del usuario
      // Por ahora, redirigimos al dashboard del comprador como ejemplo
      router.push("/customer-dashboard/dashboard"); 
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Card className="w-[350px]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-purple-700">Bienvenido a Neppi</CardTitle>
          <CardDescription>Inicia sesión para acceder a tu cuenta</CardDescription>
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
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 mt-6">Iniciar Sesión</Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <Link href="/forgot-password" className="text-purple-600 hover:underline">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <div className="mt-4 text-center text-sm">
            ¿No tienes cuenta?
          </div>
          <Button variant="outline" className="w-full mt-2">
            <Link href="/merchant-onboarding/onboarding" className="w-full">Registrarse como Comercio</Link>
          </Button>
          <Button variant="outline" className="w-full mt-2">
            <Link href="/customer-onboarding/onboarding" className="w-full">Solicitar línea de crédito (Comprador)</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
