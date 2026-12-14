import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { logout } from "@/features/auth/actions";
import { ROLE_LABELS, type User } from "@/lib/roles";
import { Brand } from "./Brand";

export function Header({ user }: { user: User }) {
  return (
    <header className="sticky top-0 z-40 bg-brand-600 text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-5">
          <Link href="/">
            <Brand />
          </Link>
          {user.role === "admin" && (
            <Link href="/usuarios" className="text-sm font-bold hover:underline">
              Usuarios
            </Link>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right text-xs leading-tight">
            <p className="font-bold">{user.name}</p>
            <p className="opacity-80">
              {user.username ?? user.email} · {ROLE_LABELS[user.role]}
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
