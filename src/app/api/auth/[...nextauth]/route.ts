import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";
import { z } from "zod";

// Esquema de validación con Zod para el backend
const loginSchema = z.object({
  email: z.string().email({ message: "El email proporcionado no es válido." }),
  password: z.string().min(1, { message: "La contraseña no puede estar vacía." }), // Solo validamos que no esté vacía en el backend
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
            console.log("Validation failed:", validationResult.error.errors[0].message);
            throw new Error(validationResult.error.errors[0].message);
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
            throw new Error("Tu cuenta está inactiva. Por favor, contacta al administrador.");
          }
          console.log("User found:", user.email, "Role:", user.role);

          // 3. Verificación de la contraseña
          const isPasswordValid = await bcrypt.compare(password, user.password);
          console.log("Password validation result:", isPasswordValid);

          if (!isPasswordValid) {
            throw new Error("La contraseña es incorrecta.");
          }

          // 4. Devolver el objeto de usuario si todo es correcto
          console.log("Authorization successful for user:", user.id);
          return {
            id: user.id,
            email: user.email,
            name: user.name, // Añadir el nombre del usuario
            role: user.role,
          };
        } catch (error: any) {
          console.error("Error during authorization:", error.message);
          throw new Error(error.message || "Error desconocido durante la autenticación.");
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // console.log("JWT Callback - Initial Token:", token);
      // console.log("JWT Callback - User:", user);
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.name = user.name; // Añadir el nombre al token
      }
      // console.log("JWT Callback - Final Token:", token);
      return token;
    },
    async session({ session, token }) {
      // console.log("Session Callback - Initial Session:", session);
      // console.log("Session Callback - Token:", token);
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.name = token.name as string; // Añadir el nombre a la sesión
      }
      // console.log("Session Callback - Final Session:", session);
      return session;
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

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };