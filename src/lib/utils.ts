import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { TipoUser } from "@prisma/client";
import { getDashboardRoute } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * @function getDashboardRouteFor
 * @description Devuelve la ruta del dashboard correspondiente al tipo de usuario.
 * @param {TipoUser} tipouser - El tipo de usuario según el nuevo schema.
 * @returns {string} La URL del dashboard.
 * @deprecated Usar getDashboardRoute de @/types en su lugar
 */
export const getDashboardRouteFor = (tipouser: TipoUser): string => {
  return getDashboardRoute(tipouser);
};
