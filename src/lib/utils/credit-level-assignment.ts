/**
 * Asignación de nivel de crédito basado en el límite aprobado
 * Los niveles están en la tabla `level` con límites dinámicos
 */

import { PrismaClient } from '@prisma/client';
import { CreditLevelName, CreditLevelAssignment } from '@/types';

const prisma = new PrismaClient();

/**
 * Asigna un nivel de crédito basado en el límite de crédito aprobado
 * @param creditLimit - Límite de crédito en USD
 * @returns Nivel de crédito asignado con sus datos
 */
export async function assignCreditLevel(
  creditLimit: number
): Promise<CreditLevelAssignment> {
  try {
    // Obtener todos los niveles activos ordenados por límite ascendente
    const levels = await prisma.level.findMany({
      where: { status: 'ACTIVE' },
      orderBy: { credit_limit: 'asc' },
    });

    if (levels.length === 0) {
      throw new Error('No hay niveles de crédito configurados en el sistema');
    }

    // Encontrar el nivel apropiado según el límite de crédito
    // Se asigna el nivel cuyo credit_limit sea >= al creditLimit aprobado
    let selectedLevel = levels[levels.length - 1]; // Por defecto el más alto

    for (const level of levels) {
      if (creditLimit <= level.credit_limit.toNumber()) {
        selectedLevel = level;
        break;
      }
    }

    return {
      levelId: selectedLevel.id,
      levelName: selectedLevel.name as CreditLevelName,
      creditLimit: selectedLevel.credit_limit.toNumber(),
      initialPercentage: selectedLevel.credit_inicial.toNumber(),
      numberOfInstallments: selectedLevel.nro_cuotas_fijas,
    };
  } catch (error) {
    console.error('Error al asignar nivel de crédito:', error);
    throw error;
  }
}

/**
 * Obtiene el nombre del nivel de crédito basado en el límite
 * Esta es una versión simplificada que no requiere consultar la BD
 * @param creditLimit - Límite de crédito en USD
 * @returns Nombre del nivel
 * @deprecated Usar assignCreditLevel en su lugar para datos completos
 */
export function getCreditLevelName(creditLimit: number): CreditLevelName {
  if (creditLimit <= 300) {
    return 'Bronce';
  } else if (creditLimit <= 750) {
    return 'Plata';
  } else if (creditLimit <= 1500) {
    return 'Oro';
  } else {
    return 'Platino';
  }
}
