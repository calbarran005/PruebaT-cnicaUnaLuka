import { timingSafeEqual } from "node:crypto";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findActiveUser, type Role } from "@/lib/db/users";

declare module "next-auth" {
  interface Session {
    user: { username: string; name: string; role: Role };
  }
}

function matchesDemoPassword(input: string): boolean {
  const expected = Buffer.from(process.env.DEMO_PASSWORD ?? "");
  const received = Buffer.from(input);
  return expected.length > 0 && expected.length === received.length && timingSafeEqual(expected, received);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  pages: { signIn: "/login" },
  providers: [
    // Acceso temporal con datos del vendedor. Google se agregará como otro proveedor.
    Credentials({
      credentials: { username: {}, password: {} },
      authorize({ username, password }) {
        if (typeof username !== "string" || typeof password !== "string") return null;
        if (!matchesDemoPassword(password)) return null;
        const user = findActiveUser(username);
        return user ? { id: user.username, name: user.name } : null;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.username = user.id;
      return token;
    },
    // El rol se lee de la base en cada petición: desactivar un usuario tiene efecto inmediato.
    session({ session, token }) {
      const user = findActiveUser(String(token.username ?? ""));
      return { expires: session.expires, user: user as never };
    },
  },
});
