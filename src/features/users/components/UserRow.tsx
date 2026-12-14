import { Button } from "@/components/ui/Button";
import { ROLE_LABELS, type User } from "@/lib/roles";
import { saveUser } from "../actions";
import { RoleSelect } from "./RoleSelect";

export function UserRow({ user, isSelf }: { user: User; isSelf: boolean }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div>
        <p className="font-bold">{user.name}</p>
        <p className="text-sm text-ink-600">{user.email ?? `Código ${user.username}`}</p>
      </div>
      {isSelf ? (
        <p className="text-sm text-ink-600">{ROLE_LABELS[user.role]} (tú)</p>
      ) : (
        // La clave reinicia los controles cuando cambian los datos guardados.
        <form action={saveUser} key={`${user.role}-${user.active}`} className="flex items-center gap-2">
          <input type="hidden" name="id" value={user.id} />
          <RoleSelect defaultValue={user.role} />
          <select name="active" aria-label="Estado" defaultValue={user.active} className="min-h-11 rounded-full border border-line bg-surface px-3 text-sm">
            <option value={1}>Activo</option>
            <option value={0}>Inactivo</option>
          </select>
          <Button type="submit" variant="accent">
            Guardar
          </Button>
        </form>
      )}
    </li>
  );
}
