import { NextResponse } from "next/server";
import { merchantOnboardingSchema } from "@/lib/schemas/merchant-onboarding";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validar el cuerpo de la solicitud con Zod
    const validationResult = merchantOnboardingSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { errors: validationResult.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Guardar el nuevo comercio en la base de datos
    const newMerchant = await prisma.merchant.create({
      data: {
        name: data.companyName,
        rif: data.rif,
        // address: data.address, // No tenemos campo address en el modelo Merchant
        // phone: data.phone, // No tenemos campo phone en el modelo Merchant
        bank_account_info: data.bankAccountInfo,
        status: "PENDING", // Por defecto, el estado es PENDING
      },
    });

    console.log("Nuevo comercio registrado:", newMerchant);

    return NextResponse.json(
      { message: "Solicitud de afiliación recibida con éxito", merchant: newMerchant },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en la API de registro de comercio:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
