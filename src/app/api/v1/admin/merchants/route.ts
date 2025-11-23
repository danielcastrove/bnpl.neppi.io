/**
 * API Route: Admin Merchants Management
 * Endpoints para que NEPPI_ADMIN gestione comercios
 */

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { PrismaClient } from "@prisma/client";
import { isNeppiAdmin } from "@/types";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  // Verificar si el usuario está autenticado y es NEPPI_ADMIN
  if (!session || !session.user || !isNeppiAdmin(session.user.tipouser)) {
    return NextResponse.json({ message: "Acceso denegado" }, { status: 403 });
  }

  try {
    const merchants = await prisma.merchant.findMany({
      orderBy: { created_at: "desc" },
    });
    return NextResponse.json(merchants, { status: 200 });
  } catch (error) {
    console.error("Error al obtener comercios:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);

  // Verificar si el usuario está autenticado y es NEPPI_ADMIN
  if (!session || !session.user || !isNeppiAdmin(session.user.tipouser)) {
    return NextResponse.json({ message: "Acceso denegado" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ message: "ID y estado son requeridos" }, { status: 400 });
    }

    const updatedMerchant = await prisma.merchant.update({
      where: { id: id },
      data: { status: status },
    });

    return NextResponse.json(updatedMerchant, { status: 200 });
  } catch (error) {
    console.error("Error al actualizar comercio:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
