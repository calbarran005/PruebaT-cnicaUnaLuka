import { Button } from "@/components/ui/Button";
import { logout } from "@/features/auth/actions";
import type { User } from "@/lib/db/users";
import { Brand } from "./Brand";

const ROLE_LABELS = { admin: "Administrador", viewer: "Solo lectura" };

export function Header({ user }: { user: User }) {
  return (
    <header className="sticky top-0 z-40 bg-brand-600 text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Brand />
        <div className="flex items-center gap-3">
          <div className="text-right text-xs leading-tight">
            <p className="font-bold">{user.name}</p>
            <p className="opacity-80">
              {user.username} · {ROLE_LABELS[user.role]}
            </p>
          </div>
          <form action={logout}>
            <Button type="submit" variant="accent">
              Salir
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
