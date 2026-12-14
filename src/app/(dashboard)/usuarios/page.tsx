import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { requireAdmin } from "@/features/auth/session";
import { NewUserForm } from "@/features/users/components/NewUserForm";
import { UserList } from "@/features/users/components/UserList";
import { listUsers } from "@/lib/db/users";

export default async function UsersPage() {
  const admin = await requireAdmin();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="bg-blue-600 mb-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-bold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span aria-hidden>←</span> Regresar
        </Link>
        <h1 className="text-2xl font-extrabold">Usuarios y permisos</h1>
        <p className="text-sm text-ink-600">
          <strong>Administrador:</strong> consulta las ventas y gestiona usuarios. <strong>Solo lectura:</strong> solo consulta. Los cambios se aplican
          en la siguiente página que abra la persona.
        </p>
      </div>
      <Card>
        <h2 className="mb-4 font-bold">Dar acceso</h2>
        <NewUserForm />
      </Card>
      <UserList users={listUsers()} currentUserId={admin.id} />
    </div>
  );
}
