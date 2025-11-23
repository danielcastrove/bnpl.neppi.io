/**
 * @api POST /api/v1/auth/forgot-password
 * @description Endpoint para solicitar recuperación de contraseña
 * 
 * Flujo:
 * 1. Valida email con Zod
 * 2. Busca usuario en la base de datos
 * 3. Genera token único (UUID) con expiración de 1 hora
 * 4. Guarda token en tabla password_reset_tokens
 * 5. Envía email con link de reseteo
 * 6. Responde con mensaje genérico (por seguridad)
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendResetPasswordEmail } from "@/lib/email/sendResetPasswordEmail";
import { randomUUID } from "crypto";

// Schema de validación
const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
});

/**
 * POST /api/v1/auth/forgot-password
 * Solicita recuperación de contraseña
 */
export async function POST(req: NextRequest) {
  try {
    // 1. Parsear y validar body
    const body = await req.json();
    const validation = forgotPasswordSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Email inválido",
          details: validation.error.errors,
        },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    // 2. Buscar usuario por email
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: {
        id: true,
        email: true,
        name: true,
        is_active: true,
        status: true,
      },
    });

    // Por seguridad, siempre respondemos con el mismo mensaje
    // (no revelar si el email existe o no)
    const genericMessage =
      "Si el email está registrado, recibirás un enlace para restablecer tu contraseña.";

    // Si el usuario no existe o está inactivo, responder con mensaje genérico
    if (!user || !user.is_active || user.status !== "ACTIVE") {
      return NextResponse.json(
        {
          success: true,
          message: genericMessage,
        },
        { status: 200 }
      );
    }

    // 3. Eliminar tokens previos del usuario (limpieza)
    await prisma.passwordResetToken.deleteMany({
      where: { user_id: user.id },
    });

    // 4. Generar nuevo token único
    const resetToken = randomUUID();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hora desde ahora

    // 5. Guardar token en la base de datos
    await prisma.passwordResetToken.create({
      data: {
        user_id: user.id,
        token: resetToken,
        expires_at: expiresAt,
      },
    });

    // 6. Enviar email con link de reseteo
    const emailSent = await sendResetPasswordEmail({
      email: user.email,
      resetToken: resetToken,
      userName: user.name,
    });

    if (!emailSent) {
      console.error("Error al enviar email de recuperación a:", user.email);
      // No revelar el error al cliente por seguridad
    }

    // 7. Responder con mensaje genérico
    return NextResponse.json(
      {
        success: true,
        message: genericMessage,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en /api/v1/auth/forgot-password:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al procesar la solicitud",
      },
      { status: 500 }
    );
  }
}
