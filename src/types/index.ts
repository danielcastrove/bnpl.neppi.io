/**
 * Tipos personalizados del dominio de negocio Neppi
 * Complementan los tipos generados por Prisma
 */

import {
  TipoUser,
  UserStatus,
  MerchantStatus,
  CustomerStatus,
  ApplicationStatus,
  PurchaseStatus,
  InstallmentStatus,
  PaymentStatus,
  NroCuotasFijas,
  Divisa,
  PayMethod,
  LevelStatus,
} from '@prisma/client';

// =====================================================
// TIPOS DE NIVELES DE CRÉDITO
// =====================================================

/**
 * Nombres de niveles de crédito
 * Los niveles están en la tabla `level` y son dinámicos
 */
export type CreditLevelName = 'Bronce' | 'Plata' | 'Oro' | 'Platino';

/**
 * Estructura de un nivel de crédito
 */
export interface CreditLevelData {
  id: string;
  name: CreditLevelName;
  description: string;
  credit_inicial: number; // Porcentaje decimal (ej: 0.50 = 50%)
  credit_limit: number; // Límite en USD
  nro_cuotas_fijas: NroCuotasFijas;
  status: LevelStatus;
}

/**
 * Resultado de asignación de nivel de crédito
 */
export interface CreditLevelAssignment {
  levelId: string;
  levelName: CreditLevelName;
  creditLimit: number;
  initialPercentage: number;
  numberOfInstallments: NroCuotasFijas;
}

// =====================================================
// TIPOS DE USUARIO Y ROLES
// =====================================================

/**
 * Helper para verificar si un usuario es administrador de Neppi
 */
export function isNeppiAdmin(tipouser: TipoUser): boolean {
  return tipouser === 'NEPPI_ADMIN';
}

/**
 * Helper para verificar si un usuario es de tipo Merchant
 */
export function isMerchantUser(tipouser: TipoUser): boolean {
  return tipouser === 'MERCHANT_ADMIN' || tipouser === 'MERCHANT_EXTRA';
}

/**
 * Helper para verificar si un usuario es de tipo Customer
 */
export function isCustomerUser(tipouser: TipoUser): boolean {
  return tipouser === 'CUSTOMER_ADMIN' || tipouser === 'CUSTOMER_EXTRA';
}

/**
 * Obtiene la ruta del dashboard según el tipo de usuario
 */
export function getDashboardRoute(tipouser: TipoUser): string {
  switch (tipouser) {
    case 'NEPPI_ADMIN':
    case 'NEPPI_EXTRA':
      return '/neppi';
    case 'MERCHANT_ADMIN':
    case 'MERCHANT_EXTRA':
      return '/merchant';
    case 'CUSTOMER_ADMIN':
    case 'CUSTOMER_EXTRA':
      return '/customer';
    default:
      return '/';
  }
}

// =====================================================
// TIPOS DE SOLICITUDES Y APLICACIONES
// =====================================================

/**
 * Datos de solicitud de línea de crédito (Customer Onboarding)
 */
export interface CreditApplicationData {
  customer_id: string;
  documents: string | null; // JSON stringified
  status: ApplicationStatus;
  scoring_response?: string | null; // Respuesta del motor de scoring
  approved_credit_limit?: number | null;
  level_id?: string | null;
}

/**
 * Respuesta del motor de scoring externo
 */
export interface ScoringApiResponse {
  success: boolean;
  creditLimit: number;
  scoringNumber?: string;
  riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
  message?: string;
}

// =====================================================
// TIPOS DE COMPRAS Y PAGOS
// =====================================================

/**
 * Estructura de una compra/venta
 */
export interface PurchaseData {
  id: string;
  customer_id: string;
  merchant_id: string;
  total_amount_usd: number;
  total_amount_bs: number;
  initial_payment_usd: number;
  initial_payment_bs: number;
  remaining_amount_usd: number;
  remaining_amount_bs: number;
  nro_cuotas: number;
  status: PurchaseStatus;
  created_at: Date;
}

/**
 * Estructura de una cuota de pago
 */
export interface InstallmentData {
  id: string;
  purchase_id: string;
  installment_number: number;
  amount_usd: number;
  amount_bs: number;
  due_date: Date;
  status: InstallmentStatus;
  paid_at?: Date | null;
}

/**
 * Estructura de un pago conciliado
 */
export interface PaymentData {
  id: string;
  installment_id: string;
  amount_usd: number;
  amount_bs: number;
  divisa: Divisa;
  pay_method: PayMethod;
  status: PaymentStatus;
  payment_date: Date;
  reference_number?: string | null;
}

// =====================================================
// TIPOS DE FORMULARIOS (para Zod schemas)
// =====================================================

/**
 * Tipo base para respuestas de API
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

/**
 * Tipo para errores de validación
 */
export interface ValidationErrors {
  [field: string]: string[];
}

// =====================================================
// RE-EXPORTS DE ENUMS DE PRISMA
// =====================================================

export {
  TipoUser,
  UserStatus,
  MerchantStatus,
  CustomerStatus,
  ApplicationStatus,
  PurchaseStatus,
  InstallmentStatus,
  PaymentStatus,
  NroCuotasFijas,
  Divisa,
  PayMethod,
  LevelStatus,
};
