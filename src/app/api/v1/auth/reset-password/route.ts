/**
 * @api POST /api/v1/auth/reset-password
 * @description Endpoint para restablecer contraseña con token
 * 
 * Flujo:
 * 1. Valida token y nueva contraseña con Zod
 * 2. Busca token en la base de datos
 * 3. Verifica que el token no haya expirado
 * 4. Hashea la nueva contraseña con bcrypt
 * 5. Actualiza la contraseña del usuario
 * 6. Elimina el token usado
 * 7. Responde con éxito o error
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// Schema de validación
const resetPasswordSchema = z.object({
  token: z.string().uuid({ message: "Token inválido" }),
  newPassword: z
    .string()
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" })
    .regex(/[A-Z]/, {
      message: "La contraseña debe contener al menos una letra mayúscula",
    })
    .regex(/[a-z]/, {
      message: "La contraseña debe contener al menos una letra minúscula",
    })
    .regex(/[0-9]/, { message: "La contraseña debe contener al menos un número" }),
});

/**
 * POST /api/v1/auth/reset-password
 * Restablece la contraseña del usuario usando el token
 */
export async function POST(req: NextRequest) {
  try {
    // 1. Parsear y validar body
    const body = await req.json();
    const validation = resetPasswordSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Datos inválidos",
          details: validation.error.errors,
        },
        { status: 400 }
      );
    }

    const { token, newPassword } = validation.data;

    // 2. Buscar token en la base de datos
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { token },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            is_active: true,
            status: true,
          },
        },
      },
    });

    // 3. Verificar que el token existe
    if (!resetToken) {
      return NextResponse.json(
        {
          success: false,
          error: "Token inválido o expirado",
        },
        { status: 400 }
      );
    }

    // 4. Verificar que el token no haya expirado
    if (new Date() > resetToken.expires_at) {
      // Eliminar token expirado
      await prisma.passwordResetToken.delete({
        where: { id: resetToken.id },
      });

      return NextResponse.json(
        {
          success: false,
          error: "El token ha expirado. Por favor, solicita uno nuevo.",
        },
        { status: 400 }
      );
    }

    // 5. Verificar que el usuario esté activo
    if (!resetToken.user.is_active || resetToken.user.status !== "ACTIVE") {
      return NextResponse.json(
        {
          success: false,
          error: "Usuario inactivo. Contacta con soporte.",
        },
        { status: 403 }
      );
    }

    // 6. Hashear la nueva contraseña
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // 7. Actualizar la contraseña del usuario
    await prisma.user.update({
      where: { id: resetToken.user.id },
      data: {
        password: hashedPassword,
        updated_at: new Date(),
      },
    });

    // 8. Eliminar el token usado
    await prisma.passwordResetToken.delete({
      where: { id: resetToken.id },
    });

    console.log(`✅ Contraseña actualizada para usuario: ${resetToken.user.email}`);

    // 9. Responder con éxito
    return NextResponse.json(
      {
        success: true,
        message: "Contraseña actualizada correctamente. Ya puedes iniciar sesión.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en /api/v1/auth/reset-password:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al procesar la solicitud",
      },
      { status: 500 }
    );
  }
}
