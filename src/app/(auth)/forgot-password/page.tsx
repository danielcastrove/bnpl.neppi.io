"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    // Aquí iría la lógica para enviar la solicitud de recuperación al backend
    // Por ahora, simularemos una respuesta.
    try {
      // Simular llamada a API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (email === "test@example.com") {
        setMessage("Si tu email está registrado, recibirás un enlace de recuperación.");
      } else {
        setMessage("Si tu email está registrado, recibirás un enlace de recuperación.");
      }
    } catch (err) {
      setError("Error al procesar la solicitud. Inténtalo de nuevo.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Card className="w-[350px]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-purple-700">¿Olvidaste tu Contraseña?</CardTitle>
          <CardDescription>Ingresa tu email para recuperar el acceso a tu cuenta.</CardDescription>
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
                  required
                />
              </div>
            </div>
            {message && <p className="text-green-600 text-sm mt-4">{message}</p>}
            {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 mt-6">Enviar Enlace de Recuperación</Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <Link href="/" className="text-purple-600 hover:underline">
              Volver al inicio de sesión
            </Link>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          {/* Espacio para futuros enlaces de registro si es necesario */}
        </CardFooter>
      </Card>
    </div>
  );
}
