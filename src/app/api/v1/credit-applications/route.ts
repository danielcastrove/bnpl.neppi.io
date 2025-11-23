/**
 * API Route: Credit Line Applications
 * Maneja solicitudes de líneas de crédito para compradores (Customer Onboarding)
 */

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
    // Nota: El customer se crea como placeholder sin nivel asignado aún
    const newApplication = await prisma.creditLineApplication.create({
      data: {
        customer: {
          connectOrCreate: {
            where: { rif: data.rif },
            create: {
              user_id: '', // TODO: Debe venir del usuario autenticado en el flujo completo
              name: data.companyName,
              tipo_doc_identidad: 'J', // Asumimos que es empresa (J)
              rif: data.rif,
              status: 'PENDING', // Pendiente de aprobación
              credit_limit: 0, // Se actualizará después del scoring
              available_credit: 0, // Se actualizará después del scoring
            },
          },
        },
        documents: data.rifDocument || data.constitutiveDocument || data.partnerIdDocument || (data.ivaDeclarations && data.ivaDeclarations.length > 0) ? {
          rifDocument: data.rifDocument,
          constitutiveDocument: data.constitutiveDocument,
          partnerIdDocument: data.partnerIdDocument,
          ivaDeclarations: data.ivaDeclarations,
        } : undefined,
        status: 'IN_REVIEW', // Estado inicial según el nuevo schema
      },
    });

    // 2. Llamar al servicio de scoring externo (simulado)
    const { creditLimit } = await getCreditScore(data);

    // 3. Asignar el nivel de crédito según el límite aprobado
    const assignedLevel = await assignCreditLevel(creditLimit);

    // 4. Actualizar el customer con el nivel y límite aprobados
    const updatedCustomer = await prisma.customer.update({
      where: { rif: data.rif },
      data: {
        credit_limit: assignedLevel.creditLimit,
        available_credit: assignedLevel.creditLimit, // Inicialmente igual al límite
        level_id: assignedLevel.levelId,
        status: 'APPROVED', // Aprobado automáticamente (Wizard of Oz)
      },
    });

    // 5. Actualizar el estado de la aplicación a APROBADO
    await prisma.creditLineApplication.update({
      where: { id: newApplication.id },
      data: {
        status: 'APPROVED',
        level_id: assignedLevel.levelId,
        processed_at: new Date(),
      },
    });

    // 6. Notificar al cliente (pendiente de implementación real con email/SMS)

    return NextResponse.json(
      { 
        message: "Solicitud de crédito procesada y cliente actualizado con éxito", 
        creditLimit: assignedLevel.creditLimit,
        creditLevel: assignedLevel.levelName,
        initialPercentage: assignedLevel.initialPercentage,
      },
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
