import { redirect } from "next/navigation";
import { Brand } from "@/components/layout/Brand";
import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { auth } from "@/features/auth/config";

export default async function LoginPage() {
  if ((await auth())?.user) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-600 p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center text-white">
          <Brand />
        </div>
        <Card>
          <h1 className="text-xl font-extrabold">Ingresa a tu cuenta</h1>
          <p className="mt-1 mb-5 text-sm text-ink-600">Seguimiento de ventas del equipo Comercial.</p>
          <LoginForm />
        </Card>
      </div>
    </main>
  );
}
