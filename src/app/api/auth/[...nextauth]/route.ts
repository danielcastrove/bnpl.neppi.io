import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        // Aquí es donde conectarías con tu base de datos para verificar las credenciales.
        // Por ahora, simularemos una verificación.
        if (credentials?.email === "test@example.com" && credentials?.password === "password") {
          // En un entorno real, buscarías el usuario en tu DB y devolverías un objeto de usuario.
          // Para la simulación, asignamos un rol fijo.
          return { id: "1", name: "Test User", email: "test@example.com", role: "NEPPI_ADMIN" };
        } else {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role; // Añadir el rol al token JWT
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role; // Añadir el rol a la sesión
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Lógica de redirección personalizada basada en el rol del usuario
      // Esto se puede refinar para redirigir a dashboards específicos
      if (url.startsWith(baseUrl)) {
        return url; // Permite redirecciones a URLs dentro de la misma base URL
      }
      // Por defecto, redirigimos al dashboard del comprador
      return `${baseUrl}/customer-dashboard/dashboard`;
    },
  },
  pages: {
    signIn: "/", // Redirigir a la página de inicio para el login
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };