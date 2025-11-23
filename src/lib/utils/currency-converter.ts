/**
 * Currency Converter - Conversión entre USD y Bs
 * Utiliza la tasa BCV almacenada en la tabla parametros
 */

import { PrismaClient } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

const prisma = new PrismaClient();

/**
 * Obtiene la tasa BCV actual desde la base de datos
 * @returns Tasa BCV como Decimal
 */
export async function getTasaBCV(): Promise<Decimal> {
  try {
    const parametros = await prisma.parametros.findFirst({
      where: { id: 1 },
      select: { tasa_bcv: true },
    });

    if (!parametros) {
      throw new Error('Parámetros del sistema no encontrados. Ejecute el seed inicial.');
    }

    return parametros.tasa_bcv;
  } catch (error) {
    console.error('Error al obtener tasa BCV:', error);
    throw error;
  }
}

/**
 * Convierte de USD a Bs usando la tasa BCV actual
 * @param amountUSD - Monto en USD
 * @returns Monto en Bs como Decimal
 */
export async function convertUSDtoBS(amountUSD: number | Decimal): Promise<Decimal> {
  const tasaBCV = await getTasaBCV();
  const usdDecimal = typeof amountUSD === 'number' ? new Decimal(amountUSD) : amountUSD;
  
  return usdDecimal.mul(tasaBCV);
}

/**
 * Convierte de Bs a USD usando la tasa BCV actual
 * @param amountBS - Monto en Bs
 * @returns Monto en USD como Decimal
 */
export async function convertBStoUSD(amountBS: number | Decimal): Promise<Decimal> {
  const tasaBCV = await getTasaBCV();
  const bsDecimal = typeof amountBS === 'number' ? new Decimal(amountBS) : amountBS;
  
  return bsDecimal.div(tasaBCV);
}

/**
 * Convierte de USD a Bs usando una tasa específica
 * @param amountUSD - Monto en USD
 * @param tasaBCV - Tasa BCV a utilizar
 * @returns Monto en Bs como Decimal
 */
export function convertUSDtoBSWithRate(
  amountUSD: number | Decimal,
  tasaBCV: number | Decimal
): Decimal {
  const usdDecimal = typeof amountUSD === 'number' ? new Decimal(amountUSD) : amountUSD;
  const tasa = typeof tasaBCV === 'number' ? new Decimal(tasaBCV) : tasaBCV;
  
  return usdDecimal.mul(tasa);
}

/**
 * Convierte de Bs a USD usando una tasa específica
 * @param amountBS - Monto en Bs
 * @param tasaBCV - Tasa BCV a utilizar
 * @returns Monto en USD como Decimal
 */
export function convertBStoUSDWithRate(
  amountBS: number | Decimal,
  tasaBCV: number | Decimal
): Decimal {
  const bsDecimal = typeof amountBS === 'number' ? new Decimal(amountBS) : amountBS;
  const tasa = typeof tasaBCV === 'number' ? new Decimal(tasaBCV) : tasaBCV;
  
  return bsDecimal.div(tasa);
}

/**
 * Formatea un monto en USD para visualización
 * @param amount - Monto a formatear
 * @returns String formateado (ej: "$1,234.56")
 */
export function formatUSD(amount: number | Decimal): string {
  const value = typeof amount === 'number' ? amount : amount.toNumber();
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Formatea un monto en Bs para visualización
 * @param amount - Monto a formatear
 * @returns String formateado (ej: "Bs 12.345,67")
 */
export function formatBS(amount: number | Decimal): string {
  const value = typeof amount === 'number' ? amount : amount.toNumber();
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency: 'VES',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value).replace('VES', 'Bs');
}

/**
 * Calcula el porcentaje de un monto
 * @param amount - Monto base
 * @param percentage - Porcentaje (ej: 0.50 para 50%)
 * @returns Resultado como Decimal
 */
export function calculatePercentage(
  amount: number | Decimal,
  percentage: number | Decimal
): Decimal {
  const amountDecimal = typeof amount === 'number' ? new Decimal(amount) : amount;
  const percentDecimal = typeof percentage === 'number' ? new Decimal(percentage) : percentage;
  
  return amountDecimal.mul(percentDecimal);
}

/**
 * Calcula la comisión de un monto
 * @param amount - Monto base
 * @param commissionRate - Tasa de comisión (ej: 0.0500 para 5%)
 * @returns Comisión como Decimal
 */
export function calculateCommission(
  amount: number | Decimal,
  commissionRate: number | Decimal
): Decimal {
  return calculatePercentage(amount, commissionRate);
}

/**
 * Redondea un Decimal a 2 decimales
 * @param value - Valor a redondear
 * @returns Decimal redondeado
 */
export function roundToTwoDecimals(value: Decimal): Decimal {
  return value.toDecimalPlaces(2);
}

/**
 * Redondea un Decimal a 4 decimales (para tasas)
 * @param value - Valor a redondear
 * @returns Decimal redondeado
 */
export function roundToFourDecimals(value: Decimal): Decimal {
  return value.toDecimalPlaces(4);
}
