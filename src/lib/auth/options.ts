import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";
import { z } from "zod";

// Esquema de validación con Zod para el backend
const loginSchema = z.object({
  email: z
    .string()
    .email({ message: "El email proporcionado no es válido." }),
  password: z
    .string()
    .min(1, { message: "La contraseña no puede estar vacía." }), // Solo validamos que no esté vacía en el backend
});

const prisma = new PrismaClient();

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          console.log("Authorize function started.");
          // 1. Validación de la entrada con Zod
          const validationResult = loginSchema.safeParse(credentials);
          if (!validationResult.success) {
            const firstIssue = validationResult.error.issues[0];
            const message = firstIssue?.message ?? "Datos inválidos";
            console.log("Validation failed:", message);
            throw new Error(message);
          }

          const { email, password } = validationResult.data;
          console.log("Attempting to find user with email:", email);

          // 2. Búsqueda del usuario en la base de datos
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if (!user) {
            console.log("User not found for email:", email);
            throw new Error("No se encontró un usuario con ese email.");
          }
          // Verificar si el usuario está activo
          if (!user.is_active) {
            console.log("User is not active:", email);
            throw new Error(
              "Tu cuenta está inactiva. Por favor, contacta al administrador.",
            );
          }
          console.log("User found:", user.email, "TipoUser:", user.tipouser);

          // 3. Verificación de la contraseña
          const isPasswordValid = await bcrypt.compare(
            password,
            user.password,
          );
          console.log("Password validation result:", isPasswordValid);

          if (!isPasswordValid) {
            throw new Error("La contraseña es incorrecta.");
          }

          // 4. Devolver el objeto de usuario si todo es correcto
          console.log("Authorization successful for user:", user.id);
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            tipouser: user.tipouser,
            merchant_id: user.merchant_id,
            customer_id: user.customer_id,
          };
        } catch (error: any) {
          console.error("Error during authorization:", error.message);
          throw new Error(
            error.message || "Error desconocido durante la autenticación.",
          );
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      const nextToken = token as Record<string, unknown>;
      if (user) {
        nextToken.id = (user as any).id;
        nextToken.tipouser = (user as any).tipouser;
        nextToken.merchant_id = (user as any).merchant_id;
        nextToken.customer_id = (user as any).customer_id;
        nextToken.name = (user as any).name;
      }
      return nextToken as any;
    },
    async session({ session, token }) {
      const nextSession = session as any;
      if (token && nextSession.user) {
        nextSession.user.id = (token as any).id as string;
        nextSession.user.tipouser = (token as any).tipouser;
        nextSession.user.merchant_id = (token as any).merchant_id;
        nextSession.user.customer_id = (token as any).customer_id;
        nextSession.user.name = (token as any).name as string;
      }
      return nextSession;
    },
  },
  pages: {
    signIn: "/",
    error: "/",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export const authHandler = NextAuth(authOptions);
