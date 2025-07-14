import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  const session = await getServerSession();

  if (!session || !session.user || !session.user.email) {
    return NextResponse.json({ message: "No autenticado" }, { status: 401 });
  }

  try {
    // Buscar el usuario en nuestra tabla de usuarios
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
    }

    // Buscar el comercio asociado a este usuario
    const merchantUser = await prisma.merchantUser.findFirst({
      where: { user_id: user.id },
      include: {
        merchant: true, // Incluir los datos del comercio
      },
    });

    if (!merchantUser || !merchantUser.merchant) {
      return NextResponse.json({ message: "Comercio no asociado al usuario" }, { status: 404 });
    }

    return NextResponse.json(merchantUser.merchant, { status: 200 });
  } catch (error) {
    console.error("Error al obtener datos del comercio:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
