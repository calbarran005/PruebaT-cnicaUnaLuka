"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "./config";

export interface LoginState {
  error?: string;
  username?: string;
}

export async function login(_previous: LoginState, form: FormData): Promise<LoginState> {
  const username = String(form.get("username") ?? "");
  try {
    await signIn("credentials", { username, password: String(form.get("password") ?? ""), redirectTo: "/" });
  } catch (error) {
    if (error instanceof AuthError) return { error: "Código o contraseña incorrectos.", username };
    throw error; // la redirección de Next.js se propaga como excepción
  }
  return {};
}

export async function loginWithGoogle() {
  await signIn("google", { redirectTo: "/" });
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}
