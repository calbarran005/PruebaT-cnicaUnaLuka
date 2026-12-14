import { timingSafeEqual } from "node:crypto";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { ensureAdmin, findActiveUser } from "@/lib/db/users";
import type { User } from "@/lib/roles";

declare module "next-auth" {
  interface Session {
    account: User;
  }
}

function matchesDemoPassword(input: string): boolean {
  const expected = Buffer.from(process.env.DEMO_PASSWORD ?? "");
  const received = Buffer.from(input);
  return expected.length > 0 && expected.length === received.length && timingSafeEqual(expected, received);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  pages: { signIn: "/login", error: "/login" },
  providers: [
    Google,
    // Acceso temporal con datos del vendedor.
    Credentials({
      credentials: { username: {}, password: {} },
      authorize({ username, password }) {
        if (typeof username !== "string" || typeof password !== "string") return null;
        if (!matchesDemoPassword(password)) return null;
        const user = findActiveUser("username", username.trim().toUpperCase());
        return user ? { id: String(user.id), name: user.name } : null;
      },
    }),
  ],
  callbacks: {
    // Con Google solo entran los correos registrados y activos.
    signIn({ account, profile }) {
      if (account?.provider !== "google") return true;
      const email = profile?.email?.toLowerCase();
      if (!email || profile?.email_verified !== true) return false;
      if (email === process.env.ADMIN_EMAIL?.trim().toLowerCase()) ensureAdmin(email, profile.name ?? undefined);
      return Boolean(findActiveUser("email", email));
    },
    jwt({ token, user, account, profile }) {
      if (account?.provider === "google") {
        token.uid = findActiveUser("email", String(profile?.email).toLowerCase())?.id;
      } else if (user) {
        token.uid = Number(user.id);
      }
      return token;
    },
    // El rol se lee de la base en cada petición: desactivar un usuario tiene efecto inmediato.
    session({ session, token }) {
      session.account = findActiveUser("id", Number(token.uid ?? 0)) as User;
      return session;
    },
  },
});
