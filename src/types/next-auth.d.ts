/**
 * Module augmentation para NextAuth
 * Extiende los tipos de sesión, usuario y JWT con campos personalizados
 */

import { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";
import { TipoUser } from "@prisma/client";

declare module "next-auth" {
  /**
   * Sesión extendida con información del usuario autenticado
   */
  interface Session {
    user: {
      id: string;
      tipouser: TipoUser; // Tipo de usuario según el nuevo schema
      merchant_id?: string | null; // ID del merchant si es usuario de comercio
      customer_id?: string | null; // ID del customer si es usuario comprador
    } & DefaultSession["user"];
  }

  /**
   * Usuario extendido con información adicional
   */
  interface User extends DefaultUser {
    tipouser: TipoUser;
    merchant_id?: string | null;
    customer_id?: string | null;
  }
}

declare module "next-auth/jwt" {
  /**
   * JWT Token extendido con información del usuario
   */
  interface JWT extends DefaultJWT {
    id: string;
    tipouser: TipoUser;
    merchant_id?: string | null;
    customer_id?: string | null;
  }
}
