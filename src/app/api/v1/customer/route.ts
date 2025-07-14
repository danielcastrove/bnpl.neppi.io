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
    // Buscar el usuario en nuestra tabla de usuarios (que se mapea a auth.users de Supabase)
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
    }

    // Buscar el cliente asociado a este usuario
    const customerUser = await prisma.customerUser.findFirst({
      where: { user_id: user.id },
      include: {
        customer: true, // Incluir los datos del cliente
      },
    });

    if (!customerUser || !customerUser.customer) {
      return NextResponse.json({ message: "Cliente no asociado al usuario" }, { status: 404 });
    }

    return NextResponse.json(customerUser.customer, { status: 200 });
  } catch (error) {
    console.error("Error al obtener datos del cliente:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
