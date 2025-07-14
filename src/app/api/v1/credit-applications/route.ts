import { NextResponse } from "next/server";
import { customerOnboardingSchema } from "@/lib/schemas/customer-onboarding";
import { getCreditScore } from "@/lib/scoring-api-service";
import { assignCreditLevel } from "@/lib/utils/credit-level-assignment";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validationResult = customerOnboardingSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { errors: validationResult.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // 1. Guardar la solicitud en la base de datos (tabla credit_line_applications)
    const newApplication = await prisma.creditLineApplication.create({
      data: {
        customer: {
          connectOrCreate: {
            where: { rif: data.rif },
            create: {
              name: data.companyName,
              rif: data.rif,
              credit_level: "BRONZE", // Placeholder, se actualizará después del scoring
              credit_limit: 0, // Placeholder, se actualizará después del scoring
              available_credit: 0, // Placeholder, se actualizará después del scoring
            },
          },
        },
        documents: data.rifDocument || data.constitutiveDocument || data.partnerIdDocument || (data.ivaDeclarations && data.ivaDeclarations.length > 0) ? JSON.stringify({
          rifDocument: data.rifDocument,
          constitutiveDocument: data.constitutiveDocument,
          partnerIdDocument: data.partnerIdDocument,
          ivaDeclarations: data.ivaDeclarations,
        }) : null,
        status: "PENDING",
      },
    });

    // 2. Llamar al servicio de scoring externo (simulado)
    const { creditLimit } = await getCreditScore(data);

    // 3. Asignar el nivel de crédito y límite al cliente
    const assignedCreditLevel = assignCreditLevel(creditLimit);

    const updatedCustomer = await prisma.customer.update({
      where: { rif: data.rif },
      data: {
        credit_limit: creditLimit,
        available_credit: creditLimit, // Inicialmente, el crédito disponible es igual al límite
        credit_level: assignedCreditLevel,
      },
    });

    // Actualizar el estado de la aplicación a APROBADO
    await prisma.creditLineApplication.update({
      where: { id: newApplication.id },
      data: {
        status: "APPROVED",
        approved_credit_limit: creditLimit,
        processed_at: new Date(),
      },
    });

    // 4. Notificar al cliente (pendiente de implementación real)

    return NextResponse.json(
      { message: "Solicitud de crédito procesada y cliente actualizado con éxito", creditLimit, creditLevel: assignedCreditLevel },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en la API de solicitud de crédito:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
