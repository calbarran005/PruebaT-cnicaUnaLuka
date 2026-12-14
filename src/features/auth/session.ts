import { redirect } from "next/navigation";
import { auth } from "./config";

/** Usuario de la sesión actual; redirige a /login si no hay uno válido. */
export async function requireUser() {
  const session = await auth();
  if (!session?.account) redirect("/login");
  return session.account;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/");
  return user;
}
