import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * @function getDashboardRouteFor
 * @description Devuelve la ruta del dashboard correspondiente al rol del usuario.
 * @param {string} role - El rol del usuario.
 * @returns {string} La URL del dashboard.
 */
export const getDashboardRouteFor = (role: string) => {
  switch (role) {
    case "NEPPI_ADMIN":
      return "/admin/dashboard";
    case "MERCHANT_ADMIN":
      return "/merchant-dashboard";
    case "CUSTOMER_ADMIN":
      return "/customer-dashboard";
    default:
      return "/";
  }
};
