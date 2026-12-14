import { redirect } from "next/navigation";
import { auth } from "./config";

/** Usuario de la sesión actual; redirige a /login si no hay uno válido. */
export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session.user;
}
