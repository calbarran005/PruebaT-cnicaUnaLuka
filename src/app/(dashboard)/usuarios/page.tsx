import { Card } from "@/components/ui/Card";
import { requireAdmin } from "@/features/auth/session";
import { NewUserForm } from "@/features/users/components/NewUserForm";
import { UserRow } from "@/features/users/components/UserRow";
import { listUsers } from "@/lib/db/users";

export default async function UsersPage() {
  const admin = await requireAdmin();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Usuarios y permisos</h1>
      <Card>
        <h2 className="mb-4 font-bold">Dar acceso</h2>
        <NewUserForm />
      </Card>
      <Card>
        <ul className="divide-y divide-line">
          {listUsers().map((user) => (
            <UserRow key={user.id} user={user} isSelf={user.id === admin.id} />
          ))}
        </ul>
      </Card>
    </div>
  );
}
