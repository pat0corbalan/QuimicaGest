import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import type { NextAuthOptions } from "next-auth"

// Usuarios de prueba (en producción esto vendría de una base de datos)
const users = [
  {
    id: "1",
    email: "admin@admin.com",
    password: "admin123",
    name: "Administrador",
    role: "admin",
    permissions: ["all"],
  },
  {
    id: "2",
    email: "vendedor@quimicagest.com",
    password: "vendedor123",
    name: "Juan Pérez",
    role: "vendedor",
    permissions: ["facturacion", "stock", "contactos"],
  },
  {
    id: "3",
    email: "operador@quimicagest.com",
    password: "operador123",
    name: "María González",
    role: "operador",
    permissions: ["stock", "produccion"],
  },
]

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = users.find((user) => user.email === credentials.email && user.password === credentials.password)

        if (user) {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            permissions: user.permissions,
          }
        }

        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.permissions = user.permissions
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as string
        session.user.permissions = token.permissions as string[]
      }
      return session
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt",
  },
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
