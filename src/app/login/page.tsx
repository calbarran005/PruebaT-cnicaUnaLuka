import { redirect } from "next/navigation";
import { Brand } from "@/components/layout/Brand";
import { Card } from "@/components/ui/Card";
import { GoogleButton } from "@/features/auth/components/GoogleButton";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { auth } from "@/features/auth/config";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if ((await auth())?.account) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-600 p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center text-white">
          <Brand />
        </div>
        <Card>
          <h1 className="text-xl font-extrabold">Ingresa a tu cuenta</h1>
          <p className="mt-1 mb-5 text-sm text-ink-600">Seguimiento de ventas del equipo Comercial.</p>
          {error && (
            <p role="alert" className="mb-4 rounded-lg bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700">
              {error === "AccessDenied"
                ? "Tu cuenta de Google no está autorizada. Pide acceso al administrador."
                : "No se pudo ingresar. Inténtalo de nuevo."}
            </p>
          )}
          <GoogleButton />
          <p className="my-4 text-center text-xs font-semibold text-ink-600">o ingresa con tu código</p>
          <LoginForm />
        </Card>
      </div>
    </main>
  );
}
