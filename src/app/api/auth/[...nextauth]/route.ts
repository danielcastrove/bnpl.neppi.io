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
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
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